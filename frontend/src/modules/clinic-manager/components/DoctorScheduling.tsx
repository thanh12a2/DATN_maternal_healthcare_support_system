import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Button, Modal, Select } from 'antd';
import { ApiError } from '../../../services/api';
import type { Requester } from '../../../services/catalog';
import {
  cancelDoctorAvailabilityOverride,
  cancelManagedDoctorSchedule,
  createDoctorAvailabilityOverride,
  createManagedDoctorSchedule,
  updateManagedDoctorSchedule,
  listManagerBookableSlots,
  type ClinicRoom,
  type ManagedDoctorSchedule,
  type ManagerBookableSlot,
} from '../../../services/clinicManager';
import type { DoctorAvailabilityItem } from '../../../services/adminDoctors';
import type { MedicalServiceItem } from '../../../services/adminCatalog';

const days = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ nhật'];
const tomorrow = () => {
  const value = new Date();
  value.setDate(value.getDate() + 1);
  return `${value.getFullYear()}-${String(value.getMonth() + 1).padStart(2, '0')}-${String(value.getDate()).padStart(2, '0')}`;
};
const scheduleStatus = (value?: string) => ({ ACTIVE: 'Đang hiệu lực', CANCELLED: 'Đã hủy' } as Record<string, string>)[value ?? ''] ?? value ?? 'Chưa rõ';
const shortTime = (value: string) => value.slice(0, 5);
const searchText = (value: string) => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');

export function DoctorScheduling({ request, doctorId, doctorSpecialtyIds, schedules, rooms, overrides, services, refresh }: {
  request: Requester; doctorId: string; doctorSpecialtyIds: string[]; schedules: ManagedDoctorSchedule[];
  rooms: ClinicRoom[]; overrides: DoctorAvailabilityItem[]; services: MedicalServiceItem[]; refresh: () => Promise<void>;
}) {
  const [dayOfWeek, setDay] = useState(1);
  const [startTime, setStart] = useState('08:00');
  const [endTime, setEnd] = useState('12:00');
  const [slotDurationMinutes, setDuration] = useState(30);
  const [effectiveFrom, setFrom] = useState(tomorrow);
  const [effectiveTo, setTo] = useState('');
  const [roomId, setRoom] = useState('');
  const [editing, setEditing] = useState<ManagedDoctorSchedule | null>(null);
  const [overrideType, setOverrideType] = useState<'UNAVAILABLE' | 'EXTRA_AVAILABLE'>('UNAVAILABLE');
  const [overrideStart, setOverrideStart] = useState('');
  const [overrideEnd, setOverrideEnd] = useState('');
  const [reasonCode, setReasonCode] = useState<'PERSONAL_LEAVE' | 'SICK_LEAVE' | 'TRAINING' | 'EMERGENCY' | 'EXTRA_SHIFT' | 'OTHER'>('PERSONAL_LEAVE');
  const [overrideRoomId, setOverrideRoomId] = useState('');
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const [scheduleOverlap, setScheduleOverlap] = useState(false);
  const [previewDate, setPreviewDate] = useState(tomorrow);
  const [previewServiceId, setPreviewServiceId] = useState('');
  const [previewSlots, setPreviewSlots] = useState<ManagerBookableSlot[] | null>(null);
  const [previewBusy, setPreviewBusy] = useState(false);
  const [previewError, setPreviewError] = useState('');
  const [cancelTarget, setCancelTarget] = useState<
    { type: 'schedule'; item: ManagedDoctorSchedule } | { type: 'override'; item: DoctorAvailabilityItem } | null
  >(null);
  const [cancelReason, setCancelReason] = useState('');
  const formRef = useRef<HTMLFormElement>(null);
  const previewRequestId = useRef(0);
  const activeSchedules = schedules.filter(item => item.status !== 'CANCELLED');
  const cancelledSchedules = schedules.filter(item => item.status === 'CANCELLED');
  const eligibleServices = services.filter(service => service.status === 'ACTIVE' && service.bookingEnabled && service.specialtyId && doctorSpecialtyIds.includes(service.specialtyId));
  const previewServiceIsEligible = eligibleServices.some(service => service.id === previewServiceId);

  useEffect(() => {
    previewRequestId.current += 1;
    setPreviewSlots(null);
    setPreviewError('');
    setPreviewBusy(false);
    if (!previewServiceIsEligible) setPreviewServiceId('');
    return () => { previewRequestId.current += 1; };
  }, [doctorId, previewDate, previewServiceId, previewServiceIsEligible]);

  useEffect(() => {
    if (!cancelTarget) return;
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setCancelTarget(null);
    };
    window.addEventListener('keydown', onEscape);
    return () => window.removeEventListener('keydown', onEscape);
  }, [cancelTarget]);

  async function previewPatientSlots() {
    if (!previewServiceIsEligible) return;
    const requestId = ++previewRequestId.current;
    setPreviewBusy(true); setPreviewError('');
    try {
      const slots = await listManagerBookableSlots(request, previewServiceId, doctorId, previewDate);
      if (requestId === previewRequestId.current) setPreviewSlots(slots);
    } catch (error) {
      if (requestId === previewRequestId.current) {
        setPreviewSlots(null);
        setPreviewError(error instanceof ApiError && error.code === 'DOCTOR_NOT_ELIGIBLE'
          ? 'Bác sĩ không thuộc chuyên khoa của dịch vụ hoặc không còn hoạt động. Vui lòng chọn lại.'
          : error instanceof Error ? error.message : 'Không tải được giờ đặt.');
      }
    } finally { if (requestId === previewRequestId.current) setPreviewBusy(false); }
  }

  async function run(action: () => Promise<unknown>, success: string): Promise<boolean> {
    setBusy(true);
    setNotice('');
    setScheduleOverlap(false);
    try {
      await action();
      await refresh();
      setNotice(success);
      return true;
    } catch (error) {
      if (
        (error instanceof ApiError && error.code === 'SCHEDULE_OVERLAP') ||
        (error instanceof Error && error.message === 'SCHEDULE_OVERLAP')
      ) {
        setScheduleOverlap(true);
      } else {
        setNotice(error instanceof Error ? error.message : 'Không thể thực hiện thao tác.');
      }
      return false;
    } finally {
      setBusy(false);
    }
  }

  async function confirmCancel() {
    if (!cancelTarget || cancelReason.trim().length < 3) return;
    const target = cancelTarget;
    const success = await run(
      target.type === 'schedule'
        ? () => cancelManagedDoctorSchedule(request, doctorId, target.item, cancelReason.trim())
        : () => cancelDoctorAvailabilityOverride(request, doctorId, target.item, cancelReason.trim()),
      target.type === 'schedule' ? 'Đã hủy lịch làm việc.' : 'Đã hủy ca bổ sung/nghỉ.',
    );
    if (success) { setCancelTarget(null); setCancelReason(''); }
  }

  function edit(item: ManagedDoctorSchedule) {
    setEditing(item);
    setDay(item.dayOfWeek);
    setStart(shortTime(item.startTime));
    setEnd(shortTime(item.endTime));
    setDuration(item.slotDurationMinutes ?? 30);
    setFrom(item.effectiveFrom?.slice(0, 10) ?? tomorrow());
    setTo(item.effectiveTo?.slice(0, 10) ?? '');
    setRoom(item.roomId ?? '');
    requestAnimationFrame(() => formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  }

  function resetScheduleForm() {
    setEditing(null);
    setDay(1);
    setStart('08:00');
    setEnd('12:00');
    setDuration(30);
    setFrom(tomorrow());
    setTo('');
    setRoom('');
  }

  async function submitSchedule(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (startTime >= endTime) return setNotice('Giờ kết thúc phải sau giờ bắt đầu.');
    if (effectiveTo && effectiveTo < effectiveFrom) return setNotice('Ngày kết thúc phải sau ngày bắt đầu.');
    const shared = { startTime, endTime, slotDurationMinutes, effectiveFrom,
      ...(effectiveTo ? { effectiveTo } : {}), ...(roomId ? { roomId } : {}) };
    const success = await run(async () => {
      if (editing) await updateManagedDoctorSchedule(request, doctorId, editing, shared);
      else await createManagedDoctorSchedule(request, doctorId, { dayOfWeek, ...shared });
    }, editing ? 'Đã cập nhật lịch làm việc.' : 'Đã tạo lịch làm việc.');
    if (success) resetScheduleForm();
  }

  async function submitOverride(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (overrideStart >= overrideEnd) return setNotice('Thời điểm kết thúc phải sau thời điểm bắt đầu.');
    const success = await run(() => createDoctorAvailabilityOverride(request, doctorId, {
      type: overrideType, startAt: new Date(overrideStart).toISOString(), endAt: new Date(overrideEnd).toISOString(),
      reasonCode: overrideType === 'EXTRA_AVAILABLE' ? 'EXTRA_SHIFT' : reasonCode,
      ...(note ? { note } : {}), ...(overrideType === 'EXTRA_AVAILABLE' && overrideRoomId ? { roomId: overrideRoomId } : {}),
    }), 'Đã ghi nhận ca bổ sung/nghỉ.');
    if (success) { setOverrideStart(''); setOverrideEnd(''); setOverrideRoomId(''); setNote(''); }
  }

  return <div className="clinic-scheduling">
    <form ref={formRef} className="clinic-form clinic-compact-form clinic-schedule-form" onSubmit={e => void submitSchedule(e)}>
      <div className="clinic-schedule-section-head"><strong>{editing ? 'Sửa ca định kỳ' : 'Tạo ca định kỳ'}</strong><p>Chọn thứ trong tuần và khoảng ngày áp dụng. Để trống “Đến ngày” nếu muốn lặp liên tục.</p></div>
      <label>Thứ trong tuần <select value={dayOfWeek} disabled={!!editing} onChange={e => setDay(Number(e.target.value))}>{days.map((d, i) => <option key={d} value={i + 1}>{d}</option>)}</select></label>
      <div className="clinic-form-pair"><label>Giờ bắt đầu <input type="time" required value={startTime} onChange={e => setStart(e.target.value)} /></label><label>Giờ kết thúc <input type="time" required value={endTime} onChange={e => setEnd(e.target.value)} /></label></div>
      <div className="clinic-form-pair"><label>Từ ngày <input type="date" required value={effectiveFrom} onChange={e => setFrom(e.target.value)} /></label><label>Đến ngày <input type="date" value={effectiveTo} onChange={e => setTo(e.target.value)} /></label></div>
      <div className="clinic-form-pair"><label>Phút/lượt <select value={slotDurationMinutes} onChange={e => setDuration(Number(e.target.value))}>{[15, 20, 30, 45, 60].map(v => <option key={v} value={v}>{v}</option>)}</select></label><label>Phòng <select value={roomId} onChange={e => setRoom(e.target.value)}><option value="">Chưa gán</option>{rooms.filter(r => r.status === 'ACTIVE').map(r => <option key={r.id} value={r.id}>{r.code} · {r.name}</option>)}</select></label></div>
      <div className="clinic-actions"><button disabled={busy}>{editing ? 'Lưu thay đổi' : 'Tạo ca làm'}</button>{editing && <button type="button" className="clinic-secondary-button" onClick={resetScheduleForm}>Bỏ sửa</button>}</div>
    </form>
    <section className="clinic-schedule-list">
      <div className="clinic-schedule-section-head"><strong>Ca định kỳ đang hiệu lực <span>({activeSchedules.length})</span></strong><p>Chọn “Sửa” cho ca chưa bắt đầu, hoặc hủy ca khi cần thay đổi lịch.</p></div>
      {activeSchedules.length ? activeSchedules.map(item => <div className="clinic-schedule-row" key={item.id}>
        <span><b>{days[item.dayOfWeek - 1]} · {shortTime(item.startTime)}–{shortTime(item.endTime)}</b><br />
          <small>{item.effectiveFrom?.slice(0, 10)}{item.effectiveTo ? ` → ${item.effectiveTo.slice(0, 10)}` : ' → liên tục'} · {item.roomCode ?? rooms.find(r => r.id === item.roomId)?.code ?? 'Chưa gán phòng'} · {item.slotDurationMinutes} phút/lượt</small>
        </span>
        <span className="clinic-row-actions">
          {item.effectiveFrom && new Date(item.effectiveFrom) > new Date() && <button type="button" className="clinic-link" onClick={() => edit(item)}>Sửa</button>}
          <button type="button" className="clinic-link" disabled={busy} onClick={() => { setCancelTarget({ type: 'schedule', item }); setCancelReason(''); }}>Hủy</button>
        </span>
      </div>) : <p className="clinic-muted">Bác sĩ chưa có ca định kỳ đang hiệu lực.</p>}
      {cancelledSchedules.length > 0 && <details className="clinic-schedule-history"><summary>Ca đã hủy ({cancelledSchedules.length})</summary>{cancelledSchedules.map(item => <div className="clinic-schedule-row" key={item.id}><span>{days[item.dayOfWeek - 1]} · {shortTime(item.startTime)}–{shortTime(item.endTime)}<br /><small>{item.effectiveFrom?.slice(0, 10)} · {scheduleStatus(item.status)}</small></span></div>)}</details>}
    </section>
    <section className="clinic-form clinic-compact-form clinic-slot-preview">
      <div className="clinic-schedule-section-head"><strong>Kiểm tra giờ bệnh nhân có thể đặt</strong><p>Dữ liệu từ lịch ca hiệu lực, sau khi trừ đơn nghỉ đã duyệt và lịch hẹn đã có.</p></div>
      <div className="clinic-form-pair"><label>Ngày khám<input type="date" min={tomorrow()} value={previewDate} onChange={e => { setPreviewDate(e.target.value); setPreviewSlots(null); }} /></label>
        <div className="clinic-service-field"><label htmlFor="clinic-preview-service">Dịch vụ</label><Select
          id="clinic-preview-service"
          className="clinic-service-select"
          aria-label="Dịch vụ"
          value={previewServiceIsEligible ? previewServiceId : undefined}
          placeholder="Chọn hoặc tìm dịch vụ đúng chuyên khoa"
          showSearch={{ filterOption: (input, option) => searchText(String(option?.label ?? '')).includes(searchText(input)) }}
          allowClear
          options={eligibleServices.map(service => ({ value: service.id, label: `${service.name} · ${service.code}` }))}
          notFoundContent="Không tìm thấy dịch vụ phù hợp với chuyên khoa bác sĩ"
          onChange={value => { setPreviewServiceId(value ?? ''); setPreviewSlots(null); }}
        /></div></div>
      {!eligibleServices.length && <p className="clinic-muted">Chưa có dịch vụ đang mở đặt lịch thuộc chuyên khoa của bác sĩ này.</p>}
      <button type="button" disabled={previewBusy || !previewServiceIsEligible} onClick={() => void previewPatientSlots()}>{previewBusy ? 'Đang tải…' : 'Xem giờ còn đặt được'}</button>
      {previewError && <p role="alert">{previewError}</p>}
      {previewSlots && <div className="clinic-slot-results">{previewSlots.length ? previewSlots.map(slot => <span key={`${slot.startAt}-${slot.endAt}`}>{new Date(slot.startAt).toLocaleTimeString('vi-VN', {hour:'2-digit',minute:'2-digit',timeZone:'Asia/Ho_Chi_Minh'})}–{new Date(slot.endAt).toLocaleTimeString('vi-VN', {hour:'2-digit',minute:'2-digit',timeZone:'Asia/Ho_Chi_Minh'})} · {slot.roomCode || 'Chưa gán phòng'}</span>) : <small>Không có giờ đặt khả dụng cho dịch vụ và ngày đã chọn.</small>}</div>}
    </section>
    <details className="clinic-scheduling-extra"><summary>Ca bổ sung / ngày nghỉ <span>{overrides.filter(item => item.status === 'ACTIVE').length} ca đang hiệu lực</span></summary>
    <form className="clinic-form clinic-compact-form" onSubmit={e => void submitOverride(e)}>
      <strong>Ca bổ sung / nghỉ</strong>
      {overrides.map(item => <div className="clinic-schedule-row" key={item.id}><span>{item.type === 'UNAVAILABLE' ? 'Nghỉ' : 'Ca bổ sung'} · {new Date(item.startAt).toLocaleString('vi-VN')} – {new Date(item.endAt).toLocaleString('vi-VN')} · {scheduleStatus(item.status)}</span>{item.status === 'ACTIVE' && <button type="button" className="clinic-link" disabled={busy} onClick={() => { setCancelTarget({ type: 'override', item }); setCancelReason(''); }}>Hủy</button>}</div>)}
      <label>Loại thay đổi<select value={overrideType} onChange={e => setOverrideType(e.target.value as typeof overrideType)}><option value="UNAVAILABLE">Nghỉ / không sẵn sàng</option><option value="EXTRA_AVAILABLE">Ca bổ sung</option></select></label>
      <div className="clinic-form-pair"><label>Từ <input type="datetime-local" required value={overrideStart} onChange={e => setOverrideStart(e.target.value)} /></label><label>Đến <input type="datetime-local" required value={overrideEnd} onChange={e => setOverrideEnd(e.target.value)} /></label></div>
      {overrideType === 'UNAVAILABLE' ? <label>Lý do<select value={reasonCode} onChange={e => setReasonCode(e.target.value as typeof reasonCode)}><option value="PERSONAL_LEAVE">Nghỉ cá nhân</option><option value="SICK_LEAVE">Nghỉ ốm</option><option value="TRAINING">Đào tạo</option><option value="EMERGENCY">Khẩn cấp</option><option value="OTHER">Khác</option></select></label> : <label>Phòng cho ca bổ sung<select value={overrideRoomId} onChange={e => setOverrideRoomId(e.target.value)}><option value="">Chưa gán phòng</option>{rooms.filter(r => r.status === 'ACTIVE').map(r => <option key={r.id} value={r.id}>{r.code} · {r.name}</option>)}</select></label>}
      <label>Ghi chú<input value={note} onChange={e => setNote(e.target.value)} placeholder="Ghi chú nếu cần" /></label>
      <button disabled={busy}>Lưu thay đổi ca</button>
    </form></details>
    {notice && <p className="clinic-note" role="status">{notice}</p>}
    <Modal
      open={scheduleOverlap}
      title="Ca làm việc bị trùng lịch"
      centered
      onCancel={() => setScheduleOverlap(false)}
      footer={<Button type="primary" onClick={() => setScheduleOverlap(false)}>Đã hiểu</Button>}
    >
      <p>Ca làm việc chưa được lưu vì trùng thời gian với một ca định kỳ đã có của bác sĩ.</p>
      <p>Vui lòng chọn giờ hoặc khoảng ngày khác, hoặc sửa ca hiện có trong danh sách ca định kỳ.</p>
    </Modal>
    {cancelTarget && <div className="clinic-confirm-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) setCancelTarget(null); }}><div className="clinic-confirm" role="dialog" aria-modal="true" aria-label="Xác nhận hủy ca làm"><h2>{cancelTarget.type === 'schedule' ? 'Hủy lịch làm việc?' : 'Hủy ca bổ sung / nghỉ?'}</h2><p>Thay đổi này có thể ảnh hưởng đến giờ bệnh nhân được phép đặt lịch. Vui lòng ghi rõ lý do.</p><label>Lý do hủy<input autoFocus value={cancelReason} minLength={3} maxLength={500} onChange={event => setCancelReason(event.target.value)} placeholder="Nhập ít nhất 3 ký tự" /></label><div className="clinic-actions"><button type="button" className="clinic-secondary-button" onClick={() => setCancelTarget(null)}>Quay lại</button><button type="button" className="is-danger" disabled={busy || cancelReason.trim().length < 3} onClick={() => void confirmCancel()}>{busy ? 'Đang xử lý…' : 'Xác nhận hủy'}</button></div></div></div>}
  </div>;
}
