import { describe, expect, it } from 'vitest';
import { addHealthDays, dailyMedicationCount, healthDay, medicationDayPlan } from './patientHealth';
import type { HealthPrescription, MedicationSchedule } from '../../../services/patientHealth';

const prescription = (id: string, status = 'ISSUED', supersedesPrescriptionId?: string) => ({ id, status, supersedesPrescriptionId, items: [{ id: `${id}-item`, medicationName: id }] } as HealthPrescription);
const schedule = (item: string, times = ['20:00', '08:00']) => ({ id: `${item}-schedule`, prescriptionItemId: item, times, startDate: '2026-11-30', endDate: '2026-12-06' } as MedicationSchedule);
describe('patient medication timetable', () => {
  it('uses Vietnam dates across UTC midnight and retains inclusive course end dates', () => {
    expect(healthDay('2026-11-29T18:00:00Z')).toBe('2026-11-30');
    expect(addHealthDays('2028-02-28', 1)).toBe('2028-02-29');
    const rows = [prescription('a')], schedules = [schedule('a-item')];
    expect(medicationDayPlan(rows, schedules, '2026-12-06').map(row => row.time)).toEqual(['08:00', '20:00']);
    expect(medicationDayPlan(rows, schedules, '2026-12-07')).toEqual([]);
    expect(medicationDayPlan(rows, schedules, '2026-11-29')).toEqual([]);
  });
  it('excludes cancelled, draft, replaced and foreign-to-the-loaded-prescriptions items', () => {
    const rows = [prescription('old'), prescription('new', 'ISSUED', 'old'), prescription('cancelled', 'CANCELLED'), prescription('draft', 'DRAFT')];
    const schedules = ['old', 'new', 'cancelled', 'draft', 'unknown'].map(id => schedule(`${id}-item`));
    expect(medicationDayPlan(rows, schedules, '2026-11-30').map(row => row.item.id)).toEqual(['new-item', 'new-item']);
  });
  it('does not invent medication times from frequency text', () => {
    expect(medicationDayPlan([prescription('a')], [], '2026-11-30')).toEqual([]);
    expect(dailyMedicationCount('2 lần/ngày')).toBe(2);
    expect(dailyMedicationCount('1 lần/ngày vào buổi tối')).toBe(1);
    expect(dailyMedicationCount('Mỗi 8 giờ')).toBeNull();
  });
});
