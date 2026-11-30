import { BadRequestException, ConflictException, ForbiddenException, NotFoundException } from '@nestjs/common';
import { PatientMedicationScheduleService, dailyMedicationCount } from './patient-medication-schedule.service';
import { PatientMedicationScheduleController } from './patient-medication-schedule.controller';

describe('patient medication schedule ownership and prescription rules', () => {
  let tx: any, db: any, service: PatientMedicationScheduleService;
  const input = { startDate: '2026-11-30', times: ['20:00', '08:00'], expectedVersion: 0 };
  beforeEach(() => {
    tx = {
      prescriptionItem: { findFirst: jest.fn().mockResolvedValue({ id: 'item', prescriptionId: 'rx', frequency: '2 lần/ngày', durationDays: 7, prescription: { issuedAt: new Date('2026-11-29T10:00:00Z') } }) },
      prescription: { findFirst: jest.fn().mockResolvedValue(null) },
      patientMedicationSchedule: { findUnique: jest.fn().mockResolvedValue(null), create: jest.fn().mockImplementation(async ({ data }) => ({ ...data, id: 'schedule', version: 1 })), updateMany: jest.fn().mockResolvedValue({ count: 0 }) },
    };
    db = { $transaction: (callback: any) => callback(tx), prescription: { findMany: jest.fn().mockResolvedValue([{ supersedesPrescriptionId: 'replaced' }]) }, patientMedicationSchedule: { findMany: jest.fn().mockResolvedValue([]), deleteMany: jest.fn().mockResolvedValue({ count: 0 }) } };
    service = new PatientMedicationScheduleService(db);
  });

  it('uses the authenticated patient, sorts personal times and retains the prescribed duration', async () => {
    const result = await service.save('patient', 'item', { ...input, patientId: 'another-patient', endDate: '2030-01-01', dose: '100 viên' });
    expect(tx.prescriptionItem.findFirst.mock.calls[0][0].where).toEqual({ id: 'item', prescription: { patientId: 'patient', status: 'ISSUED' } });
    expect(result.data).toMatchObject({ startDate: '2026-11-30', endDate: '2026-12-06', times: ['08:00', '20:00'], timezone: 'Asia/Ho_Chi_Minh' });
    expect(tx.patientMedicationSchedule.create.mock.calls[0][0].data).not.toHaveProperty('dose');
    expect(tx.patientMedicationSchedule.create.mock.calls[0][0].data.patientId).toBe('patient');
  });

  it('refuses a foreign, draft or cancelled prescription item', async () => {
    tx.prescriptionItem.findFirst.mockResolvedValue(null);
    await expect(service.save('patient', 'foreign-item', input)).rejects.toBeInstanceOf(NotFoundException);
    expect(tx.patientMedicationSchedule.create).not.toHaveBeenCalled();
  });
  it('refuses an issued prescription that has been replaced', async () => {
    tx.prescription.findFirst.mockResolvedValue({ id: 'new-prescription' });
    await expect(service.save('patient', 'item', input)).rejects.toBeInstanceOf(ConflictException);
    expect(tx.patientMedicationSchedule.create).not.toHaveBeenCalled();
  });
  it.each([
    { times: ['25:00'] }, { times: ['08:00', '08:00'] }, { times: [] }, { times: ['08:00'] },
    { startDate: '2026-02-30' }, { startDate: '2026-11-28' }, { expectedVersion: -1 },
  ])('rejects invalid timing, dates or a frequency mismatch: %j', async change => {
    await expect(service.save('patient', 'item', { ...input, ...change })).rejects.toBeInstanceOf(BadRequestException);
    expect(tx.patientMedicationSchedule.create).not.toHaveBeenCalled();
  });
  it('requires an explicit end date when the prescription has no duration', async () => {
    tx.prescriptionItem.findFirst.mockResolvedValue({ prescriptionId: 'rx', frequency: '2 lần/ngày', durationDays: null, prescription: { issuedAt: new Date('2026-11-29T10:00:00Z') } });
    await expect(service.save('patient', 'item', input)).rejects.toBeInstanceOf(BadRequestException);
    expect((await service.save('patient', 'item', { ...input, endDate: '2026-12-31' })).data.endDate).toBe('2026-12-31');
  });
  it('prevents a concurrent edit from overwriting a newer schedule', async () => {
    tx.patientMedicationSchedule.findUnique.mockResolvedValue({ id: 'schedule', version: 2 });
    await expect(service.save('patient', 'item', { ...input, expectedVersion: 1 })).rejects.toBeInstanceOf(ConflictException);
    expect(tx.patientMedicationSchedule.updateMany).not.toHaveBeenCalled();
    await expect(service.save('patient', 'item', { ...input, expectedVersion: 2 })).rejects.toBeInstanceOf(ConflictException);
  });
  it('lists only owned schedules whose prescriptions remain issued and are not replaced', async () => {
    await service.list('patient');
    expect(db.patientMedicationSchedule.findMany.mock.calls[0][0].where).toEqual({ patientId: 'patient', prescriptionItem: { prescription: { patientId: 'patient', status: 'ISSUED', id: { notIn: ['replaced'] } } } });
  });
  it('scopes removal to the owner and expected version', async () => {
    await expect(service.remove('patient', 'item', '1')).rejects.toBeInstanceOf(ConflictException);
    expect(db.patientMedicationSchedule.deleteMany).toHaveBeenCalledWith({ where: { patientId: 'patient', prescriptionItemId: 'item', version: 1 } });
  });
  it('recognizes explicit daily frequency without guessing other instructions', () => {
    expect(dailyMedicationCount('1 lần mỗi ngày')).toBe(1);
    expect(dailyMedicationCount('2 lần/ngày')).toBe(2);
    expect(dailyMedicationCount('1 lần/ngày vào buổi tối')).toBe(1);
    expect(dailyMedicationCount('Khi cần')).toBeNull();
    expect(dailyMedicationCount('Mỗi 8 giờ')).toBeNull();
  });
  it('does not call schedule storage before patient authorization succeeds', async () => {
    const storage = { list: jest.fn(), save: jest.fn(), remove: jest.fn() };
    const access = { assertPatient: jest.fn().mockRejectedValue(new ForbiddenException('PATIENT_REQUIRED')) };
    const controller = new PatientMedicationScheduleController(storage as any, access as any);
    const auth = { userId: 'account', role: 'DOCTOR' } as any;
    await expect(controller.list(auth)).rejects.toBeInstanceOf(ForbiddenException);
    await expect(controller.save(auth, 'item', input)).rejects.toBeInstanceOf(ForbiddenException);
    await expect(controller.remove(auth, 'item', '1')).rejects.toBeInstanceOf(ForbiddenException);
    expect(storage.list).not.toHaveBeenCalled(); expect(storage.save).not.toHaveBeenCalled(); expect(storage.remove).not.toHaveBeenCalled();
  });
});
