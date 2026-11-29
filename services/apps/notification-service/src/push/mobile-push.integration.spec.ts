import { randomUUID } from 'node:crypto';
import { ConfigService } from '@nestjs/config';
import { PrismaClient } from '../../../../generated/notification-client';
import { MobilePushService } from './mobile-push.service';

jest.mock('firebase-admin/app', () => ({
  applicationDefault: jest.fn(),
  getApps: () => [{ name: 'antam-push' }],
  initializeApp: jest.fn(),
}));
const send = jest.fn();
jest.mock('firebase-admin/messaging', () => ({
  getMessaging: () => ({ send }),
}));

const enabled = process.env.MOBILE_PUSH_INTEGRATION === '1';
(enabled ? describe : describe.skip)(
  'mobile push with isolated PostgreSQL',
  () => {
    let db: PrismaClient;
    let service: MobilePushService;
    const installations = new Set<string>();
    const notifications = new Set<string>();
    const config = new ConfigService({ NOTIFICATION_PUSH_ENABLED: 'true' });

    beforeAll(async () => {
      const url = new URL(process.env.NOTIFICATION_DATABASE_URL ?? '');
      if (
        !['127.0.0.1', 'localhost'].includes(url.hostname) ||
        url.pathname !== '/codex_mobile_push_test'
      ) {
        throw new Error('Isolated push test database required');
      }
      db = new PrismaClient();
      await db.$connect();
      service = new MobilePushService(db as any, config);
    });
    beforeEach(() => {
      send.mockReset();
      send.mockResolvedValue('projects/test/messages/accepted');
    });
    afterEach(async () => {
      await db.notification.deleteMany({
        where: { id: { in: [...notifications] } },
      });
      await db.mobilePushDevice.deleteMany({
        where: { installationId: { in: [...installations] } },
      });
      notifications.clear();
      installations.clear();
    });
    afterAll(async () => {
      await db?.$disconnect();
    });

    async function device() {
      const installation = randomUUID();
      installations.add(installation);
      const account = randomUUID();
      const token = `synthetic-device-${randomUUID()}`;
      const result = await service.register(
        account,
        installation,
        token,
        'android',
      );
      return { account, installation, token, ...result };
    }
    async function job(current: Awaited<ReturnType<typeof device>>) {
      const notification = await db.notification.create({
        data: {
          sourceEventId: randomUUID(),
          eventType: 'appointment.booked.v1',
          recipientAccountId: current.account,
          templateCode: 'push_test',
          category: 'BOOKING',
          title: 'Test',
          body: 'Synthetic test notification',
        },
      });
      notifications.add(notification.id);
      return db.mobilePushJob.create({
        data: {
          notificationId: notification.id,
          installationId: current.installation,
          bindingId: current.bindingId,
        },
      });
    }

    it('serializes concurrent registrations and enforces owner removal on real SQL', async () => {
      const current = await device();
      const results = await Promise.all(
        Array.from({ length: 3 }, () =>
          service.register(
            current.account,
            current.installation,
            current.token,
            'android',
          ),
        ),
      );
      expect(
        results.every((result) => result.bindingId === current.bindingId),
      ).toBe(true);
      await service.remove(randomUUID(), current.installation);
      expect(
        (
          await db.mobilePushDevice.findUniqueOrThrow({
            where: { installationId: current.installation },
          })
        ).active,
      ).toBe(true);
      await service.remove(current.account, current.installation);
      expect(
        (
          await db.mobilePushDevice.findUniqueOrThrow({
            where: { installationId: current.installation },
          })
        ).active,
      ).toBe(false);
      const switched = await service.register(
        randomUUID(),
        current.installation,
        current.token,
        'ios',
      );
      expect(switched.bindingId).not.toBe(current.bindingId);
    });

    it('keeps a provider token on only one installation', async () => {
      const current = await device();
      const next = randomUUID();
      installations.add(next);
      await service.register(randomUUID(), next, current.token, 'android');
      expect(
        await db.mobilePushDevice.count({ where: { token: current.token } }),
      ).toBe(1);
      expect(
        await db.mobilePushDevice.findUnique({
          where: { installationId: current.installation },
        }),
      ).toBeNull();
    });

    it('suppresses a queued job after account rebind', async () => {
      const current = await device();
      const pending = await job(current);
      await service.register(
        randomUUID(),
        current.installation,
        current.token,
        'android',
      );
      await service.flush();
      expect(send).not.toHaveBeenCalled();
      expect(
        (
          await db.mobilePushJob.findUniqueOrThrow({
            where: { id: pending.id },
          })
        ).status,
      ).toBe('SUPPRESSED');
    });

    it('locks pending jobs so two worker instances do not send the same job concurrently', async () => {
      const current = await device();
      const pending = await job(current);
      let started!: () => void;
      let release!: () => void;
      const sending = new Promise<void>((resolve) => {
        started = resolve;
      });
      const accepted = new Promise<void>((resolve) => {
        release = resolve;
      });
      send.mockImplementation(async () => {
        started();
        await accepted;
        return 'projects/test/messages/accepted';
      });
      const first = service.flush();
      try {
        await sending;
        await new MobilePushService(db as any, config).flush();
      } finally {
        release();
        await first;
      }
      expect(send).toHaveBeenCalledTimes(1);
      expect(
        (
          await db.mobilePushJob.findUniqueOrThrow({
            where: { id: pending.id },
          })
        ).status,
      ).toBe('SENT');
    });

    it('deactivates invalid provider tokens and persists failed attempts', async () => {
      const current = await device();
      const pending = await job(current);
      send.mockRejectedValue({
        code: 'messaging/registration-token-not-registered',
      });
      await service.flush();
      expect(
        (
          await db.mobilePushDevice.findUniqueOrThrow({
            where: { installationId: current.installation },
          })
        ).active,
      ).toBe(false);
      expect(
        await db.mobilePushJob.findUniqueOrThrow({ where: { id: pending.id } }),
      ).toMatchObject({
        status: 'FAILED',
        attempts: 1,
        lastError: 'messaging/registration-token-not-registered',
      });
    });

    it('persists retry time for a temporary provider failure', async () => {
      const current = await device();
      const pending = await job(current);
      send.mockRejectedValue({ code: 'messaging/server-unavailable' });
      await service.flush();
      const stored = await db.mobilePushJob.findUniqueOrThrow({
        where: { id: pending.id },
      });
      expect(stored).toMatchObject({ status: 'PENDING', attempts: 1 });
      expect(stored.nextAttemptAt.getTime()).toBeGreaterThan(Date.now());
    });
  },
);
