import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { ConfigProvider } from 'antd';
import { ClinicManagerScheduleWorkspace } from './ClinicManagerScheduleWorkspace';

const mocks = vi.hoisted(() => ({ request: vi.fn(), navigate: vi.fn(), path: '/workspace/clinic_manager/overview' }));
vi.mock('../../../app/AuthSessionProvider', () => ({ useAuthSession: () => ({ request: mocks.request, signOut: vi.fn() }) }));
vi.mock('../../../app/navigation', () => ({ usePathname: () => mocks.path, navigate: mocks.navigate }));
vi.mock('../../../shared/components/navigation/PatientSidebar', () => ({ PatientSidebar: () => null }));
vi.mock('../../../shared/components/navigation/UserChip', () => ({ UserChip: () => null }));

const doctors = [
  { id: 'empty', name: 'Bác sĩ chưa có ca', status: 'ACTIVE' },
  { id: 'working', name: 'Bác sĩ có ca', status: 'ACTIVE' },
  { id: 'inactive', name: 'Bác sĩ tạm ngưng', status: 'INACTIVE' },
  { id: 'failed', name: 'Bác sĩ lịch lỗi', status: 'ACTIVE' },
  { id: 'extra', name: 'Bác sĩ ca bổ sung', status: 'ACTIVE' },
].map(item => ({ ...item, profile: { fullName: item.name }, specialties: [] }));
const interval = { startAt: '2026-11-23T01:00:00Z', endAt: '2026-11-23T05:00:00Z', source: 'RECURRING_SCHEDULE' };

function requestData(path: string) {
  const url = new URL(path, 'http://test');
  if (url.pathname === '/api/doctors') return { data: doctors };
  if (url.pathname === '/api/doctors/leave-requests') return { data: [] };
  const id = url.pathname.split('/')[3];
  if (id === 'failed') throw new Error('Không tải được lịch');
  return { data: { intervals: id === 'working' || id === 'extra' ? [{ ...interval, source: id === 'extra' ? 'EXTRA_AVAILABLE' : interval.source }] : [] } };
}

beforeEach(() => {
  vi.setSystemTime(new Date('2026-11-23T05:00:00Z'));
  vi.clearAllMocks();
  mocks.path = '/workspace/clinic_manager/overview';
  mocks.request.mockImplementation(async (path: string) => requestData(path));
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

function mount() {
  return render(<ConfigProvider theme={{ token: { motion: false } }}><ClinicManagerScheduleWorkspace /></ConfigProvider>);
}

describe('doctors without effective weekly shifts', () => {
  it('opens exactly the counted active doctors and excludes working, inactive and failed schedules', async () => {
    mount();
    const button = screen.getByRole('button', { name: 'Xem bác sĩ chưa có giờ khả dụng' });
    await waitFor(() => expect(button).toBeEnabled());
    expect(within(button).getByText('1', { exact: true })).toBeInTheDocument();
    fireEvent.click(button);
    const dialog = await screen.findByRole('dialog', { name: 'Bác sĩ chưa có giờ khả dụng' });
    const list = within(dialog).getByRole('list', { name: 'Bác sĩ chưa có giờ làm hiệu lực' });
    expect(within(list).getAllByRole('listitem')).toHaveLength(1);
    expect(list).toHaveTextContent('Bác sĩ chưa có ca');
    for (const name of ['Bác sĩ có ca', 'Bác sĩ tạm ngưng', 'Bác sĩ lịch lỗi', 'Bác sĩ ca bổ sung']) expect(list).not.toHaveTextContent(name);
    expect(dialog).toHaveTextContent('1 bác sĩ chưa tải được lịch');
    fireEvent.click(within(dialog).getByRole('button', { name: 'Xếp ca cho Bác sĩ chưa có ca' }));
    expect(mocks.navigate).toHaveBeenCalledWith('/workspace/clinic_manager/doctors');
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
  });

  it('does not show the previous week as an empty schedule while the selected week is loading', async () => {
    mount();
    const button = screen.getByRole('button', { name: 'Xem bác sĩ chưa có giờ khả dụng' });
    await waitFor(() => expect(button).toBeEnabled());
    let finish!: () => void;
    const gate = new Promise<void>(resolve => { finish = resolve; });
    mocks.request.mockImplementation(async (path: string) => {
      if (path.includes('/availability?')) {
        await gate;
        return { data: { intervals: [interval] } };
      }
      return requestData(path);
    });
    fireEvent.change(screen.getByLabelText('Chọn tuần'), { target: { value: '2026-12-07' } });
    await waitFor(() => expect(button).toBeDisabled());
    expect(within(button).getByText('…')).toBeInTheDocument();
    await act(async () => { finish(); });
    await waitFor(() => expect(button).toBeEnabled());
    expect(within(button).getByText('0', { exact: true })).toBeInTheDocument();
    fireEvent.click(button);
    const dialog = await screen.findByRole('dialog');
    expect(dialog).toHaveTextContent('Tuần 2026-12-07 – 2026-12-13');
    expect(within(dialog).queryAllByRole('listitem')).toHaveLength(0);
    const requests = mocks.request.mock.calls.filter(([path]) => path.includes('/availability?'));
    expect(new URL(requests.at(-1)![0], 'http://test').searchParams.get('from')).toBe('2026-12-06T17:00:00.000Z');
    expect(new URL(requests.at(-1)![0], 'http://test').searchParams.get('to')).toBe('2026-12-13T17:00:00.000Z');
  });

  it('disables the detail action when the doctor list cannot be loaded', async () => {
    mocks.request.mockRejectedValue(new Error('Mất kết nối'));
    mount();
    await screen.findByRole('alert');
    expect(screen.getByRole('button', { name: 'Xem bác sĩ chưa có giờ khả dụng' })).toBeDisabled();
    expect(screen.queryByRole('dialog')).toBeNull();
  });
});
