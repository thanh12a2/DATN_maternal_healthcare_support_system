import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { ConfigProvider } from 'antd';
import { ApiError } from '../../../services/api';
import type { Requester } from '../../../services/catalog';
import { DoctorScheduling } from './DoctorScheduling';

const originalScrollIntoView = HTMLElement.prototype.scrollIntoView;
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  HTMLElement.prototype.scrollIntoView = originalScrollIntoView;
});

function setup(error: Error) {
  const request = vi.fn().mockRejectedValueOnce(error);
  const refresh = vi.fn().mockResolvedValue(undefined);
  render(<ConfigProvider theme={{ token: { motion: false } }}><DoctorScheduling request={request as Requester} doctorId="doctor-1" doctorSpecialtyIds={[]}
    schedules={[{ id: 'schedule-1', dayOfWeek: 1, startTime: '08:00', endTime: '12:00',
      slotDurationMinutes: 30, effectiveFrom: '2999-11-30', version: 1, status: 'ACTIVE' }]}
    rooms={[]} overrides={[]} services={[]} refresh={refresh} /></ConfigProvider>);
  return { request, refresh };
}

describe('schedule conflict notification', () => {
  it.each(['create', 'edit'])('shows a popup on %s conflict and preserves the form for correction', async (mode) => {
    const { request, refresh } = setup(new ApiError('Lịch làm việc không hợp lệ.', 409, 'SCHEDULE_OVERLAP'));
    if (mode === 'edit') {
      HTMLElement.prototype.scrollIntoView = vi.fn();
      fireEvent.click(screen.getByRole('button', { name: 'Sửa' }));
    }
    fireEvent.change(screen.getByLabelText('Từ ngày'), { target: { value: '2999-11-30' } });
    fireEvent.change(screen.getByLabelText('Giờ kết thúc'), { target: { value: '11:00' } });
    const submitLabel = mode === 'edit' ? 'Lưu thay đổi' : 'Tạo ca làm';
    fireEvent.click(screen.getByRole('button', { name: submitLabel }));

    const dialog = await screen.findByRole('dialog', { name: 'Ca làm việc bị trùng lịch' });
    expect(dialog).toHaveTextContent('Ca làm việc chưa được lưu');
    expect(dialog).toHaveTextContent('Vui lòng chọn giờ hoặc khoảng ngày khác');
    expect(screen.queryByText('SCHEDULE_OVERLAP')).toBeNull();
    expect(screen.getByLabelText('Giờ kết thúc')).toHaveValue('11:00');
    expect(screen.getByLabelText('Từ ngày')).toHaveValue('2999-11-30');
    expect(refresh).not.toHaveBeenCalled();

    fireEvent.click(within(dialog).getByRole('button', { name: 'Đã hiểu' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    request.mockResolvedValue({ data: { id: 'saved-schedule' } });
    fireEvent.change(screen.getByLabelText('Giờ bắt đầu'), { target: { value: '13:00' } });
    fireEvent.change(screen.getByLabelText('Giờ kết thúc'), { target: { value: '17:00' } });
    fireEvent.click(screen.getByRole('button', { name: submitLabel }));
    await waitFor(() => expect(refresh).toHaveBeenCalledOnce());
    expect(await screen.findByRole('status')).toHaveTextContent(mode === 'edit' ? 'Đã cập nhật lịch làm việc.' : 'Đã tạo lịch làm việc.');
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('also translates the legacy overlap message', async () => {
    setup(new Error('SCHEDULE_OVERLAP'));
    fireEvent.click(screen.getByRole('button', { name: 'Tạo ca làm' }));
    expect(await screen.findByRole('dialog', { name: 'Ca làm việc bị trùng lịch' })).toBeInTheDocument();
    expect(screen.queryByText('SCHEDULE_OVERLAP')).toBeNull();
  });

  it('retains the existing message for other errors', async () => {
    setup(new ApiError('Bạn không có quyền sửa lịch.', 403, 'FORBIDDEN'));
    fireEvent.click(screen.getByRole('button', { name: 'Tạo ca làm' }));
    expect(await screen.findByRole('status')).toHaveTextContent('Bạn không có quyền sửa lịch.');
    expect(screen.queryByRole('dialog')).toBeNull();
  });
});
