import { MobilePushService } from './mobile-push.service';
import { MobilePushController } from './mobile-push.controller';
import { BadRequestException, ForbiddenException } from '@nestjs/common';

jest.mock('firebase-admin/app', () => ({
  applicationDefault: jest.fn(),
  getApps: () => [{ name: 'antam-push' }],
  initializeApp: jest.fn(),
}));
const send = jest.fn();
jest.mock('firebase-admin/messaging', () => ({
  getMessaging: () => ({ send }),
}));

describe('mobile push ownership and delivery', () => {
  const account = '11111111-1111-4111-8111-111111111111';
  const installation = '22222222-2222-4222-8222-222222222222';
  const binding = '33333333-3333-4333-8333-333333333333';
  const token = 'synthetic-test-token-not-a-real-device';
  const notification = {
    id: '44444444-4444-4444-8444-444444444444',
    recipientAccountId: account,
    resourceType: 'appointment',
    resourceId: '55555555-5555-4555-8555-555555555555',
  };
  const tx = {
    $queryRaw: jest.fn(),
    mobilePushDevice: {
      findUnique: jest.fn(),
      deleteMany: jest.fn(),
      upsert: jest.fn(),
      updateMany: jest.fn(),
    },
    mobilePushJob: { findUniqueOrThrow: jest.fn(), update: jest.fn() },
  };
  const db = {
    $transaction: jest.fn(async (fn: any) => fn(tx)),
    mobilePushDevice: { updateMany: jest.fn() },
  };
  const config = {
    get: (key: string) =>
      key === 'NOTIFICATION_PUSH_ENABLED' ? 'true' : undefined,
  };
  const service = new MobilePushService(db as any, config as any);
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('uses a generic visible notification with safe resource IDs and no medical content', () => {
    const message = service.message(notification, {
      token,
      bindingId: binding,
    });
    expect(message.notification).toEqual({
      title: 'An Tâm Medical',
      body: expect.any(String),
    });
    expect(message.data).toEqual({
      notificationId: notification.id,
      recipientAccountId: account,
      resourceType: 'appointment',
      resourceId: notification.resourceId,
      bindingId: binding,
    });
    expect(message.android?.notification?.tag).toBe(notification.id);
    expect(message.apns?.headers?.['apns-push-type']).toBe('alert');
  });
  it('keeps the same binding for an idempotent registration', async () => {
    tx.mobilePushDevice.findUnique.mockResolvedValue({
      token,
      recipientAccountId: account,
      active: true,
      bindingId: binding,
    });
    expect(
      await service.register(account, installation, token, 'android'),
    ).toEqual({ installationId: installation, bindingId: binding });
    expect(tx.mobilePushDevice.upsert).toHaveBeenCalledWith(
      expect.objectContaining({
        update: expect.objectContaining({
          recipientAccountId: account,
          bindingId: binding,
        }),
      }),
    );
  });
  it('changes binding on account switch and removes duplicate token ownership', async () => {
    tx.mobilePushDevice.findUnique.mockResolvedValue({
      token,
      recipientAccountId: 'another-account',
      active: true,
      bindingId: binding,
    });
    const result = await service.register(account, installation, token, 'ios');
    expect(result.bindingId).not.toBe(binding);
    expect(tx.mobilePushDevice.deleteMany).toHaveBeenCalledWith({
      where: { token, installationId: { not: installation } },
    });
  });
  it('logout deactivates only the authenticated account installation', async () => {
    await service.remove(account, installation);
    expect(db.mobilePushDevice.updateMany).toHaveBeenCalledWith({
      where: { installationId: installation, recipientAccountId: account },
      data: { active: false },
    });
  });
  it('does not send pending notifications to a reassigned binding', async () => {
    tx.$queryRaw
      .mockResolvedValueOnce([{ id: 'job' }])
      .mockResolvedValueOnce([])
      .mockResolvedValueOnce([]);
    tx.mobilePushJob.findUniqueOrThrow.mockResolvedValue({
      id: 'job',
      installationId: installation,
      bindingId: binding,
      notification,
      createdAt: new Date(),
      attempts: 0,
    });
    tx.mobilePushDevice.findUnique.mockResolvedValue({
      active: true,
      bindingId: 'new-binding',
      recipientAccountId: account,
    });
    await service.flush();
    expect(send).not.toHaveBeenCalled();
    expect(tx.mobilePushJob.update).toHaveBeenCalledWith({
      where: { id: 'job' },
      data: { status: 'SUPPRESSED' },
    });
  });
  it('sends once from a locked job and records provider acceptance as SENT', async () => {
    tx.$queryRaw
      .mockResolvedValueOnce([{ id: 'job' }])
      .mockResolvedValueOnce([])
      .mockResolvedValueOnce([]);
    tx.mobilePushJob.findUniqueOrThrow.mockResolvedValue({
      id: 'job',
      installationId: installation,
      bindingId: binding,
      notification,
      createdAt: new Date(),
      attempts: 0,
    });
    tx.mobilePushDevice.findUnique.mockResolvedValue({
      token,
      active: true,
      bindingId: binding,
      recipientAccountId: account,
    });
    send.mockResolvedValue('projects/test/messages/provider-id');
    await service.flush();
    expect(send).toHaveBeenCalledTimes(1);
    expect(tx.mobilePushJob.update).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ status: 'SENT' }),
      }),
    );
  });
  it('rejects registration roles/fields that could set another user', async () => {
    const controller = new MobilePushController(service);
    expect(() =>
      controller.register(
        { role: 'ADMIN', userId: account } as any,
        installation,
        { token, platform: 'ios' },
      ),
    ).toThrow(ForbiddenException);
    expect(() =>
      controller.register(
        { role: 'PATIENT', userId: account } as any,
        installation,
        { token, platform: 'ios', recipientAccountId: 'other' },
      ),
    ).toThrow(BadRequestException);
  });
});
