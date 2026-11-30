import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { ConfigProvider } from 'antd';
import { PatientMedicalRecordsPage } from './PatientMedicalRecordsPage';
import { PatientMedicationSchedulePage } from './PatientMedicationSchedulePage';
import { addHealthDays, healthDay } from '../utils/patientHealth';

const mocks = vi.hoisted(() => ({ request: vi.fn(), stream: vi.fn(), user: { userId: 'account-1', role: 'PATIENT' } }));
vi.mock('../../../app/AuthSessionProvider', () => ({ useAuthSession: () => mocks }));
vi.mock('../components/PatientHealthLayout', () => ({ PatientHealthLayout: ({ children }: { children: React.ReactNode }) => <main>{children}</main> }));
const today = healthDay();
const item = { id: 'item-1', medicationName: 'Thuốc theo đơn A', dose: '1 viên', route: 'Đường uống', frequency: '1 lần/ngày', durationDays: 7, instruction: 'Hướng dẫn gốc của bác sĩ' };
const rx = { id: 'rx-1', encounterId: 'record-1', patientId: 'patient-1', status: 'ISSUED', issuedAt: `${today}T01:00:00Z`, createdAt: `${today}T01:00:00Z`, items: [item] };
const record = { id: 'record-1', state: 'FINALIZED', createdAt: `${today}T01:00:00Z`, chiefComplaint: 'Khám thai định kỳ', primaryDoctorId: 'doctor-1', diagnoses: [{ id: 'dx-1', code: 'Z34', description: 'Theo dõi thai kỳ' }], vitalSigns: [{ id: 'v-1', recordedAt: `${today}T01:00:00Z`, systolic: 110, diastolic: 70 }], notes: [], orders: [] };
beforeEach(() => {
  vi.clearAllMocks();
  mocks.request.mockImplementation(async (path: string, init?: RequestInit) => {
    if (init?.method === 'PUT') { const body = JSON.parse(String(init.body)); return { data: { id: 'schedule-1', prescriptionItemId: 'item-1', startDate: body.startDate, endDate: addHealthDays(body.startDate, 6), times: body.times, version: 1 } }; }
    if (path.startsWith('/api/medical-records/encounters?')) return { data: [record], total: 1 };
    if (path === '/api/medical-records/encounters/record-1') return { data: record };
    if (path === '/api/prescriptions') return { data: [rx, { ...rx, id: 'cancelled', status: 'CANCELLED', items: [{ ...item, id: 'cancelled-item', medicationName: 'Thuốc đã hủy' }] }] };
    if (path === '/api/prescriptions/medication-schedules/me') return { data: [] };
    if (path.startsWith('/api/doctors')) return { data: [{ id: 'doctor-1', profile: { fullName: 'Bác sĩ phụ trách A' } }] };
    return { data: [] };
  });
});
afterEach(cleanup);
const view = (children: React.ReactNode) => render(<ConfigProvider theme={{ token: { motion: false } }}>{children}</ConfigProvider>);

describe('patient health pages', () => {
  it('searches the entire history and opens the owned record with its diagnoses and prescription', async () => {
    view(<PatientMedicalRecordsPage />);
    expect(await screen.findByRole('button', { name: /^Xem hồ sơ ngày/ })).toBeInTheDocument();
    fireEvent.change(screen.getByRole('textbox', { name: 'Tìm hồ sơ khám' }), { target: { value: 'khong co ho so nay' } });
    expect(await screen.findByText('Chưa có hồ sơ phù hợp')).toBeInTheDocument();
    fireEvent.change(screen.getByRole('textbox', { name: 'Tìm hồ sơ khám' }), { target: { value: 'theo doi thai ky' } });
    fireEvent.click(await screen.findByRole('button', { name: /^Xem hồ sơ ngày/ }));
    const dialog = await screen.findByRole('dialog', { name: 'Chi tiết hồ sơ khám' });
    expect(await within(dialog).findByText('Mã chẩn đoán: Z34')).toBeInTheDocument();
    expect(within(dialog).getByText('110/70 mmHg')).toBeInTheDocument();
    fireEvent.click(within(dialog).getByRole('tab', { name: 'Đơn thuốc' }));
    expect(within(dialog).getByText('Thuốc theo đơn A')).toBeInTheDocument();
    expect(mocks.request).toHaveBeenCalledWith('/api/medical-records/encounters/record-1');
  });
  it('distinguishes a failed prescription dependency from having no prescriptions', async () => {
    const base = mocks.request.getMockImplementation()!;
    mocks.request.mockImplementation((path: string) => path === '/api/prescriptions' ? Promise.reject(new Error('Offline')) : base(path));
    view(<PatientMedicalRecordsPage />);
    expect(await screen.findByText(/Đơn thuốc chưa tải được/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^Xem hồ sơ ngày/ })).toBeInTheDocument();
  });
  it('saves a personal timetable from an issued item and then displays doses only within its course dates', async () => {
    view(<PatientMedicationSchedulePage />);
    expect(await screen.findByText('Chưa có giờ dùng thuốc trong ngày này')).toBeInTheDocument();
    expect(screen.queryByText('Thuốc đã hủy')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Đặt giờ nhắc' }));
    const dialog = await screen.findByRole('dialog', { name: 'Đặt giờ nhắc theo đơn thuốc' });
    expect(within(dialog).getByText('Hướng dẫn gốc của bác sĩ')).toBeInTheDocument();
    fireEvent.change(within(dialog).getByLabelText('Giờ 1'), { target: { value: '20:00' } });
    await act(async () => { fireEvent.click(within(dialog).getByRole('button', { name: 'Lưu giờ nhắc' })); });
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    expect(document.querySelectorAll('.ph-dose-card')).toHaveLength(1);
    const save = mocks.request.mock.calls.find(([, init]) => init?.method === 'PUT');
    expect(JSON.parse(save![1].body)).toEqual({ startDate: today, endDate: addHealthDays(today, 6), times: ['20:00'], expectedVersion: 0 });
    fireEvent.change(screen.getByLabelText('Ngày xem lịch thuốc'), { target: { value: addHealthDays(today, 7) } });
    expect(document.querySelectorAll('.ph-dose-card')).toHaveLength(0);
  });

  it('keeps a newly saved timetable when an older background refresh completes afterwards', async () => {
    const base = mocks.request.getMockImplementation()!;
    let reads = 0;
    let finish!: () => void;
    const gate = new Promise<void>(resolve => { finish = resolve; });
    mocks.request.mockImplementation(async (path: string, init?: RequestInit) => {
      if (path === '/api/prescriptions/medication-schedules/me' && ++reads > 1) {
        await gate;
        return { data: [] };
      }
      return base(path, init);
    });
    view(<PatientMedicationSchedulePage />);
    fireEvent.click(await screen.findByRole('button', { name: 'Đặt giờ nhắc' }));
    const dialog = await screen.findByRole('dialog');
    fireEvent.change(within(dialog).getByLabelText('Giờ 1'), { target: { value: '20:00' } });
    await act(async () => { window.dispatchEvent(new Event('focus')); });
    await waitFor(() => expect(reads).toBe(2));
    await act(async () => { fireEvent.click(within(dialog).getByRole('button', { name: 'Lưu giờ nhắc' })); });
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    expect(document.querySelectorAll('.ph-dose-card')).toHaveLength(1);
    await act(async () => { finish(); });
    expect(document.querySelectorAll('.ph-dose-card')).toHaveLength(1);
  });

  it('does not resurrect a deleted timetable from a stale refresh response', async () => {
    const base = mocks.request.getMockImplementation()!;
    const saved = { id: 'schedule-1', prescriptionItemId: 'item-1', startDate: today, endDate: addHealthDays(today, 6), times: ['20:00'], version: 1 };
    let reads = 0;
    let finish!: () => void;
    const gate = new Promise<void>(resolve => { finish = resolve; });
    mocks.request.mockImplementation(async (path: string, init?: RequestInit) => {
      if (init?.method === 'DELETE') return;
      if (path === '/api/prescriptions/medication-schedules/me') {
        if (++reads > 1) await gate;
        return { data: [saved] };
      }
      return base(path, init);
    });
    view(<PatientMedicationSchedulePage />);
    await screen.findByRole('button', { name: 'Chỉnh giờ nhắc' });
    expect(document.querySelectorAll('.ph-dose-card')).toHaveLength(1);
    await act(async () => { window.dispatchEvent(new Event('focus')); });
    await waitFor(() => expect(reads).toBe(2));
    fireEvent.click(screen.getByRole('button', { name: 'Bỏ lịch' }));
    fireEvent.click(await screen.findByRole('button', { name: 'Bỏ giờ nhắc' }));
    await screen.findByRole('button', { name: 'Đặt giờ nhắc' });
    expect(document.querySelectorAll('.ph-dose-card')).toHaveLength(0);
    await act(async () => { finish(); });
    expect(document.querySelectorAll('.ph-dose-card')).toHaveLength(0);
  });
});
