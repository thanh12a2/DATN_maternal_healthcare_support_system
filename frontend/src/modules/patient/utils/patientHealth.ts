import type { HealthPrescription, HealthPrescriptionItem, MedicationSchedule } from '../../../services/patientHealth';

export const healthTimezone = 'Asia/Ho_Chi_Minh';
export const healthDay = (date: Date | string = new Date()) => new Intl.DateTimeFormat('sv-SE', { timeZone: healthTimezone, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(date));
export const healthDate = (date?: string | null) => date && Number.isFinite(Date.parse(date)) ? new Date(date).toLocaleDateString('vi-VN', { timeZone: healthTimezone }) : 'Chưa cập nhật';
export const healthDateTime = (date?: string | null) => date && Number.isFinite(Date.parse(date)) ? new Date(date).toLocaleString('vi-VN', { timeZone: healthTimezone, dateStyle: 'short', timeStyle: 'short' }) : 'Chưa cập nhật';
export const addHealthDays = (date: string, count: number) => { const value = new Date(`${date}T12:00:00Z`); value.setUTCDate(value.getUTCDate() + count); return value.toISOString().slice(0, 10); };
export const healthSearch = (text: string) => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
export function medicationDisplayName(item: { medicationName: string; strength?: string }) {
  const strength = item.strength?.trim();
  const compact = (value: string) => value.toLowerCase().replace(/\s+/g, '');
  return !strength || compact(item.medicationName).includes(compact(strength)) ? item.medicationName : `${item.medicationName} ${strength}`;
}
export function dailyMedicationCount(frequency: string): number | null {
  const match = healthSearch(frequency).trim().match(/^(\d+)\s*lan\s*(?:\/\s*ngay|(?:moi\s*)?ngay)(?=$|[\s,;.])/);
  return match ? Number(match[1]) : null;
}
export function currentPrescriptions(rows: HealthPrescription[]) {
  const replaced = new Set(rows.filter(row => row.status !== 'DRAFT').map(row => row.supersedesPrescriptionId).filter(Boolean));
  return rows.filter(row => row.status === 'ISSUED' && !replaced.has(row.id));
}
export interface PlannedMedication { key: string; time: string; item: HealthPrescriptionItem; prescription: HealthPrescription; schedule: MedicationSchedule }
export function medicationDayPlan(prescriptions: HealthPrescription[], schedules: MedicationSchedule[], day: string): PlannedMedication[] {
  const items = new Map(currentPrescriptions(prescriptions).flatMap(prescription => prescription.items.map(item => [item.id, { prescription, item }] as const)));
  return schedules.filter(schedule => schedule.startDate <= day && day <= schedule.endDate).flatMap(schedule => {
    const row = items.get(schedule.prescriptionItemId);
    return row ? schedule.times.map(time => ({ ...row, schedule, time, key: `${schedule.id}:${day}:${time}` })) : [];
  }).sort((a, b) => a.time.localeCompare(b.time) || a.item.medicationName.localeCompare(b.item.medicationName, 'vi'));
}
