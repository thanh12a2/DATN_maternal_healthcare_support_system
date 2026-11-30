import { describe, expect, it, vi } from 'vitest';
import { listPatientEncounters, listPatientPrescriptions, savePatientMedicationSchedule } from './patientHealth';
import type { Requester } from './catalog';

describe('patient health API contracts', () => {
  it('loads every page of the current patient records without accepting a patient id', async () => {
    const request = vi.fn().mockResolvedValueOnce({ data: [{ id: 'record-1' }], total: 2 }).mockResolvedValueOnce({ data: [{ id: 'record-2' }], total: 2 });
    expect(await listPatientEncounters(request as Requester)).toHaveLength(2);
    expect(request.mock.calls.map(([path]) => path)).toEqual(['/api/medical-records/encounters?limit=100&page=1', '/api/medical-records/encounters?limit=100&page=2']);
  });
  it('does not quietly present duplicate pages or incomplete data as the entire history', async () => {
    const request = vi.fn().mockResolvedValue({ data: [{ id: 'record-1' }], total: 2 });
    await expect(listPatientEncounters(request as Requester)).rejects.toThrow('Không thể tải đầy đủ');
    request.mockResolvedValue({ data: [], total: 1 });
    await expect(listPatientEncounters(request as Requester)).rejects.toThrow('chưa đầy đủ');
  });
  it('does not publish draft medicines to the patient schedule', async () => {
    const request = vi.fn().mockResolvedValue({ data: [{ id: 'draft', status: 'DRAFT' }, { id: 'issued', status: 'ISSUED' }, { id: 'cancelled', status: 'CANCELLED' }] });
    expect((await listPatientPrescriptions(request as Requester)).map(row => row.id)).toEqual(['issued', 'cancelled']);
  });
  it('saves personal times without sending a patient id or changing the prescription', async () => {
    const request = vi.fn().mockResolvedValue({ data: { id: 'schedule' } });
    const input = { startDate: '2026-11-30', times: ['08:00'], expectedVersion: 0 };
    await savePatientMedicationSchedule(request as Requester, 'item', input);
    expect(request).toHaveBeenCalledWith('/api/prescriptions/medication-schedules/me/item', { method: 'PUT', body: JSON.stringify(input) });
  });
});
