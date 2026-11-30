import type { Requester } from './catalog';

export interface HealthPrescriptionItem {
  id: string; medicationName: string; medicationCode?: string; strength?: string; dosageForm?: string;
  route: string; dose: string; frequency: string; durationDays?: number | null; instruction: string;
}
export interface HealthPrescription {
  id: string; encounterId: string; patientId: string; prescribingDoctorId: string; status: 'DRAFT' | 'ISSUED' | 'CANCELLED';
  issuedAt?: string | null; createdAt: string; cancelledAt?: string | null; cancelReason?: string; supersedesPrescriptionId?: string | null;
  items: HealthPrescriptionItem[];
}
export interface HealthEncounter {
  id: string; appointmentId?: string; primaryDoctorId?: string; state: string; createdAt: string;
  startedAt?: string; finalizedAt?: string; chiefComplaint?: string; clinicalSummary?: string;
  diagnoses?: { id: string; code: string; description: string }[];
  vitalSigns?: { id: string; recordedAt: string; systolic?: number; diastolic?: number; heartRate?: number; temperature?: string | number; weight?: string | number; height?: string | number }[];
  notes?: { id: string; text?: string; content?: string; createdAt: string; authorId?: string }[];
  orders?: { id: string; catalogServiceId?: string; serviceName?: string; catalogServiceName?: string; status: string; structuredResult?: Record<string, unknown>; verifiedAt?: string }[];
}
export interface MedicationSchedule {
  id: string; prescriptionItemId: string; startDate: string; endDate: string; times: string[]; version: number; timezone: string;
}
export interface MedicationScheduleInput { startDate: string; endDate?: string; times: string[]; expectedVersion: number }

export async function listPatientEncounters(request: Requester): Promise<HealthEncounter[]> {
  const rows: HealthEncounter[] = [];
  const seen = new Set<string>();
  for (let page = 1; page <= 500; page++) {
    const result = await request<{ data: HealthEncounter[]; total: number }>(`/api/medical-records/encounters?limit=100&page=${page}`);
    if (!Array.isArray(result.data) || !Number.isInteger(result.total) || result.total < 0) throw new Error('Dữ liệu hồ sơ khám không hợp lệ.');
    for (const row of result.data) {
      if (!row.id || seen.has(row.id)) throw new Error('Không thể tải đầy đủ hồ sơ khám. Vui lòng thử lại.');
      seen.add(row.id); rows.push(row);
    }
    if (rows.length >= result.total) return rows;
    if (!result.data.length) throw new Error('Danh sách hồ sơ khám chưa đầy đủ.');
  }
  throw new Error('Có quá nhiều hồ sơ khám để tải trong một lần.');
}
export async function getPatientEncounter(request: Requester, id: string) {
  const raw = await request<{ data: HealthEncounter }>(`/api/medical-records/encounters/${encodeURIComponent(id)}`);
  if (!raw.data?.id) throw new Error('Không tải được hồ sơ khám.');
  return raw.data;
}
export async function listPatientPrescriptions(request: Requester) {
  const raw = await request<{ data: HealthPrescription[] }>('/api/prescriptions');
  if (!Array.isArray(raw.data)) throw new Error('Không tải được danh sách đơn thuốc.');
  return raw.data.filter(item => item.status === 'ISSUED' || item.status === 'CANCELLED');
}
export async function listPatientMedicationSchedules(request: Requester) {
  const raw = await request<{ data: MedicationSchedule[] }>('/api/prescriptions/medication-schedules/me');
  if (!Array.isArray(raw.data)) throw new Error('Không tải được lịch dùng thuốc.');
  return raw.data;
}
export async function savePatientMedicationSchedule(request: Requester, id: string, input: MedicationScheduleInput) {
  const raw = await request<{ data: MedicationSchedule }>(`/api/prescriptions/medication-schedules/me/${encodeURIComponent(id)}`, { method: 'PUT', body: JSON.stringify(input) });
  return raw.data;
}
export async function removePatientMedicationSchedule(request: Requester, schedule: MedicationSchedule) {
  await request<void>(`/api/prescriptions/medication-schedules/me/${encodeURIComponent(schedule.prescriptionItemId)}`, { method: 'DELETE', headers: { 'If-Match': String(schedule.version) } });
}
export async function patientHealthLookups(request: Requester) {
  const [doctors, services] = await Promise.allSettled([
    request<{ data: { id: string; profile?: { fullName?: string } }[] }>('/api/doctors?limit=100'),
    request<{ data: { id: string; name: string }[] }>('/api/catalog/services?limit=100'),
  ]);
  return {
    doctorNames: Object.fromEntries(doctors.status === 'fulfilled' && Array.isArray(doctors.value.data) ? doctors.value.data.map(row => [row.id, row.profile?.fullName || 'Bác sĩ phụ trách']) : []),
    serviceNames: Object.fromEntries(services.status === 'fulfilled' && Array.isArray(services.value.data) ? services.value.data.map(row => [row.id, row.name]) : []),
  };
}
