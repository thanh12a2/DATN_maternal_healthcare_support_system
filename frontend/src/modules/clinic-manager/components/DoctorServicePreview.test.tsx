import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { ConfigProvider } from 'antd';
import type { Requester } from '../../../services/catalog';
import type { MedicalServiceItem } from '../../../services/adminCatalog';
import { DoctorScheduling } from './DoctorScheduling';

afterEach(cleanup);
const service = (id: string, specialtyId: string | null, name: string, code: string, extra: Partial<MedicalServiceItem> = {}) => ({
  id, specialtyId, name, code, status: 'ACTIVE', bookingEnabled: true, ...extra,
} as MedicalServiceItem);
const services = [
  service('ob', 'obstetrics', 'Khám thai', 'KT'),
  service('gyn', 'gynecology', 'Khám phụ khoa', 'PK'),
  service('other', 'maternal', 'Khám nội khoa thai kỳ', 'NK'),
  service('unconfigured', null, 'Dịch vụ chưa gán khoa', 'NONE'),
  service('inactive', 'obstetrics', 'Dịch vụ ngừng hoạt động', 'OFF', { status: 'INACTIVE' }),
  service('not-bookable', 'obstetrics', 'Dịch vụ không đặt lịch', 'NOBOOK', { bookingEnabled: false }),
];
function setup(request = vi.fn().mockResolvedValue({ items: [] })) {
  const props = { request: request as Requester, doctorId: 'doctor-1', doctorSpecialtyIds: ['obstetrics', 'gynecology'],
    schedules: [], rooms: [], overrides: [], services, refresh: vi.fn().mockResolvedValue(undefined) };
  const ui = (ids = props.doctorSpecialtyIds) => <ConfigProvider theme={{ token: { motion: false } }}><DoctorScheduling {...props} doctorSpecialtyIds={ids} /></ConfigProvider>;
  return { request, ...render(ui()), ui };
}

describe('service preview specialty selection', () => {
  it('offers only bookable services in assigned specialties and searches by Vietnamese name or code', async () => {
    const { request } = setup();
    const input = screen.getByRole('combobox', { name: 'Dịch vụ' });
    fireEvent.mouseDown(input);
    expect(await screen.findByText('Khám thai · KT')).toBeInTheDocument();
    expect(screen.getByText('Khám phụ khoa · PK')).toBeInTheDocument();
    for (const name of ['Khám nội khoa thai kỳ · NK', 'Dịch vụ chưa gán khoa · NONE', 'Dịch vụ ngừng hoạt động · OFF', 'Dịch vụ không đặt lịch · NOBOOK']) expect(screen.queryByText(name)).toBeNull();
    fireEvent.change(input, { target: { value: 'kham phu' } });
    await waitFor(() => expect(screen.queryByText('Khám thai · KT')).toBeNull());
    expect(screen.getByText('Khám phụ khoa · PK')).toBeInTheDocument();
    fireEvent.change(input, { target: { value: 'kt' } });
    fireEvent.click(await screen.findByText('Khám thai · KT'));
    fireEvent.click(screen.getByRole('button', { name: 'Xem giờ còn đặt được' }));
    await waitFor(() => expect(request).toHaveBeenCalledOnce());
    const url = new URL(request.mock.calls[0][0], 'http://test');
    expect(url.searchParams.get('serviceId')).toBe('ob');
    expect(url.searchParams.get('doctorId')).toBe('doctor-1');
    expect(url.searchParams.get('selectionMode')).toBe('DOCTOR');
  });

  it('clears an ineligible selection and ignores slots returned for the previous specialty', async () => {
    let finish!: (value: unknown) => void;
    const request = vi.fn(() => new Promise(resolve => { finish = resolve; }));
    const view = setup(request);
    fireEvent.mouseDown(screen.getByRole('combobox', { name: 'Dịch vụ' }));
    fireEvent.click(await screen.findByText('Khám thai · KT'));
    fireEvent.click(screen.getByRole('button', { name: 'Xem giờ còn đặt được' }));
    await waitFor(() => expect(request).toHaveBeenCalledOnce());
    view.rerender(view.ui(['maternal']));
    expect(screen.getByRole('button', { name: 'Xem giờ còn đặt được' })).toBeDisabled();
    await act(async () => { finish({ items: [{ doctorId: 'doctor-1', serviceId: 'ob', startAt: '2027-01-04T01:00:00Z', endAt: '2027-01-04T01:30:00Z' }] }); });
    expect(document.querySelector('.clinic-slot-results')).toBeNull();
    fireEvent.mouseDown(screen.getByRole('combobox', { name: 'Dịch vụ' }));
    expect(await screen.findByText('Khám nội khoa thai kỳ · NK')).toBeInTheDocument();
    expect(screen.queryByText('Khám thai · KT')).toBeNull();
  });
});
