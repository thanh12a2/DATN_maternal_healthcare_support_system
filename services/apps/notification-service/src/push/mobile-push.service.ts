import {
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { randomUUID } from 'node:crypto';
import { applicationDefault, getApps, initializeApp } from 'firebase-admin/app';
import { getMessaging, type Message } from 'firebase-admin/messaging';
import { AppPrismaService } from '../database/prisma.service';

/** Registration is available without credentials; delivery is explicitly opt-in. */
@Injectable()
export class MobilePushService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(MobilePushService.name);
  private timer?: ReturnType<typeof setInterval>;
  private running = false;
  constructor(
    private readonly db: AppPrismaService,
    private readonly config: ConfigService,
  ) {}
  onModuleInit() {
    if (this.config.get('NOTIFICATION_PUSH_ENABLED') !== 'true') {
      this.logger.log(
        'FCM delivery disabled; configure NOTIFICATION_PUSH_ENABLED and server ADC to enable.',
      );
      return;
    }
    this.timer = setInterval(() => void this.flush(), 5000);
    this.timer.unref();
  }
  onModuleDestroy() {
    if (this.timer) clearInterval(this.timer);
  }

  async register(
    accountId: string,
    installationId: string,
    token: string,
    platform: string,
  ) {
    // A rotated token receives a new binding. Pending jobs for the old binding are suppressed.
    return this.db.$transaction(async (tx) => {
      // Return an integer column: Prisma cannot deserialize PostgreSQL's void type.
      await tx.$queryRaw`SELECT 1 AS locked FROM pg_advisory_xact_lock(hashtext(${token}))`;
      const existing = await tx.mobilePushDevice.findUnique({
        where: { installationId },
      });
      const same =
        existing?.recipientAccountId === accountId &&
        existing?.token === token &&
        existing.active;
      const bindingId = same ? existing.bindingId : randomUUID();
      // Rebind the same provider token to only one installation/account at a time.
      await tx.mobilePushDevice.deleteMany({
        where: { token, installationId: { not: installationId } },
      });
      await tx.mobilePushDevice.upsert({
        where: { installationId },
        create: {
          installationId,
          recipientAccountId: accountId,
          token,
          platform,
          bindingId,
        },
        update: {
          recipientAccountId: accountId,
          token,
          platform,
          bindingId,
          active: true,
        },
      });
      return { installationId, bindingId };
    });
  }
  async remove(accountId: string, installationId: string) {
    await this.db.mobilePushDevice.updateMany({
      where: { installationId, recipientAccountId: accountId },
      data: { active: false },
    });
  }

  message(
    notification: {
      id: string;
      recipientAccountId: string;
      resourceType: string | null;
      resourceId: string | null;
    },
    device: { token: string; bindingId: string },
  ): Message {
    // Keep clinical/business details off the lock screen and out of FCM payloads.
    return {
      token: device.token,
      notification: {
        title: 'An Tâm Medical',
        body: 'Bạn có cập nhật mới từ phòng khám. Mở ứng dụng để xem.',
      },
      data: {
        notificationId: notification.id,
        recipientAccountId: notification.recipientAccountId,
        bindingId: device.bindingId,
        resourceType: notification.resourceType ?? '',
        resourceId: notification.resourceId ?? '',
      },
      android: {
        priority: 'high',
        ttl: 300000,
        collapseKey: notification.id,
        notification: {
          channelId: 'antam_updates',
          icon: 'ic_notification',
          sound: 'default',
          tag: notification.id,
        },
      },
      apns: {
        headers: {
          'apns-push-type': 'alert',
          'apns-priority': '10',
          'apns-expiration': String(Math.floor(Date.now() / 1000) + 300),
          'apns-collapse-id': notification.id,
        },
        payload: { aps: { sound: 'default' } },
      },
    };
  }

  async flush() {
    if (this.running || this.config.get('NOTIFICATION_PUSH_ENABLED') !== 'true')
      return;
    this.running = true;
    try {
      const app =
        getApps().find((item) => item.name === 'antam-push') ??
        initializeApp(
          {
            credential: applicationDefault(),
            projectId: this.config.get<string>('FIREBASE_PROJECT_ID'),
          },
          'antam-push',
        );
      for (let index = 0; index < 20; index++) {
        const processed = await this.db.$transaction(
          async (tx) => {
            const rows = await tx.$queryRaw<
              { id: string }[]
            >`SELECT id FROM mobile_push_jobs WHERE status = 'PENDING' AND next_attempt_at <= now() ORDER BY created_at, id LIMIT 1 FOR UPDATE SKIP LOCKED`;
            if (!rows[0]) return false;
            const job = await tx.mobilePushJob.findUniqueOrThrow({
              where: { id: rows[0].id },
              include: { notification: true },
            });
            // Lock the device binding until send finishes, serializing registration/logout with dispatch.
            await tx.$queryRaw`SELECT installation_id FROM mobile_push_devices WHERE installation_id = ${job.installationId}::uuid FOR UPDATE`;
            const device = await tx.mobilePushDevice.findUnique({
              where: { installationId: job.installationId },
            });
            if (
              !device?.active ||
              device.bindingId !== job.bindingId ||
              device.recipientAccountId !==
                job.notification.recipientAccountId ||
              Date.now() - job.createdAt.getTime() > 300000
            ) {
              await tx.mobilePushJob.update({
                where: { id: job.id },
                data: { status: 'SUPPRESSED' },
              });
              return true;
            }
            try {
              const providerId = await getMessaging(app).send(
                this.message(job.notification, device),
              );
              await tx.mobilePushJob.update({
                where: { id: job.id },
                data: {
                  status: 'SENT',
                  providerId,
                  attempts: { increment: 1 },
                },
              });
            } catch (error) {
              const candidate = (error as { code?: unknown })?.code;
              const code =
                typeof candidate === 'string' &&
                /^[a-z/-]{1,100}$/.test(candidate)
                  ? candidate
                  : 'PUSH_PROVIDER_ERROR';
              const invalid = [
                'messaging/registration-token-not-registered',
                'messaging/invalid-registration-token',
              ].includes(code);
              if (invalid)
                await tx.mobilePushDevice.updateMany({
                  where: {
                    installationId: device.installationId,
                    bindingId: device.bindingId,
                  },
                  data: { active: false },
                });
              await tx.mobilePushJob.update({
                where: { id: job.id },
                data: {
                  status: invalid || job.attempts >= 4 ? 'FAILED' : 'PENDING',
                  attempts: { increment: 1 },
                  lastError: code,
                  nextAttemptAt: new Date(
                    Date.now() + Math.min(120000, 10000 * 2 ** job.attempts),
                  ),
                },
              });
              this.logger.warn(
                `FCM dispatch failed (${code}); retry state persisted.`,
              );
            }
            return true;
          },
          { maxWait: 5000, timeout: 20000 },
        );
        if (!processed) break;
      }
    } catch (error) {
      this.logger.warn(
        `FCM worker unavailable (${error instanceof Error ? error.name : 'unknown'}).`,
      );
    } finally {
      this.running = false;
    }
  }
}
