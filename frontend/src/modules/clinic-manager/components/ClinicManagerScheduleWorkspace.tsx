import { useEffect, useMemo, useRef, useState } from 'react';
import { Alert, Avatar, Button, Modal } from 'antd';
import { ArrowLeft, ArrowRight, CalendarDays, CalendarX2, ClipboardCheck, Clock3, RefreshCw, Search, UsersRound } from 'lucide-react';
import { useAuthSession } from '../../../app/AuthSessionProvider';
import { navigate, usePathname } from '../../../app/navigation';
import { PatientSidebar } from '../../../shared/components/navigation/PatientSidebar';
import { UserChip } from '../../../shared/components/navigation/UserChip';
import { listDoctors, getDoctor, type DoctorItem } from '../../../services/adminDoctors';
import { listAdminServices, type MedicalServiceItem } from '../../../services/adminCatalog';
import {
  getManagedDoctorAvailability,
  listClinicRooms,
  listManagedDoctorSchedules,
  type ClinicRoom,
  type ManagedDoctorInterval,
  type ManagedDoctorSchedule,
} from '../../../services/clinicManager';
import { listDoctorLeaveRequests, type DoctorLeaveRequest } from '../../../services/doctor';
import type { Requester } from '../../../services/catalog';
import { DoctorScheduling } from './DoctorScheduling';
import { DoctorLeaveApprovals } from './DoctorLeaveApprovals';
import '../../admin/admin.css';
import '../../../styles/clinic-manager.css';
import '../../../styles/clinic-manager-schedule.css';

type Section = 'overview' | 'doctors' | 'leave-requests';
type AvailabilityState = { intervals: ManagedDoctorInterval[]; error?: string };

const weekdayNames = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ nhật'];
const shortWeekdayNames = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
const timezone = 'Asia/Ho_Chi_Minh';

function localToday() {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: timezone, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
}

function addDays(value: string, days: number) {
  const date = new Date(`${value}T12:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

function monday(value: string) {
  const day = new Date(`${value}T12:00:00Z`).getUTCDay();
  return addDays(value, -((day + 6) % 7));
}

function localDate(iso: string) {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: timezone, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(iso));
}

function localTime(iso: string) {
  return new Intl.DateTimeFormat('vi-VN', { timeZone: timezone, hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date(iso));
}

function shortDate(value: string) {
  const [, month, day] = value.split('-');
  return `${day}/${month}`;
}

function doctorName(doctor: DoctorItem) {
  return doctor.profile?.fullName?.trim() || doctor.email || 'Bác sĩ chưa có tên';
}

async function allDoctors(request: Requester): Promise<DoctorItem[]> {
  const rows: DoctorItem[] = [];
  let cursor: string | undefined;
  const seen = new Set<string>();
  for (let page = 0; page < 50; page++) {
    const result = await listDoctors(request, { limit: 100, cursor });
    rows.push(...result.data);
    if (!result.nextCursor) return rows;
    if (seen.has(result.nextCursor)) throw new Error('Phân trang danh sách bác sĩ bị lặp.');
    seen.add(result.nextCursor);
    cursor = result.nextCursor;
  }
  throw new Error('Danh sách bác sĩ vượt giới hạn tải.');
}

async function bookableServices(request: Requester): Promise<MedicalServiceItem[]> {
  const first = await listAdminServices(request, { limit: 100, page: 1, status: 'ACTIVE', bookingEnabled: true });
  const rows = [...first.items];
  for (let page = 2; rows.length < first.total && page <= 20; page++) {
    const next = await listAdminServices(request, { limit: 100, page, status: 'ACTIVE', bookingEnabled: true });
    if (!next.items.length) break;
    rows.push(...next.items);
  }
  return rows;
}

export function ClinicManagerScheduleWorkspace() {
  const auth = useAuthSession();
  const path = usePathname();
  const rawSection = path.split('/').filter(Boolean).at(-1) ?? 'overview';
  const section: Section = rawSection === 'doctors' || rawSection === 'leave-requests' ? rawSection : 'overview';
  const [week, setWeek] = useState(() => monday(localToday()));
  const [doctors, setDoctors] = useState<DoctorItem[]>([]);
  const [availability, setAvailability] = useState<Record<string, AvailabilityState>>({});
  const [pendingLeaves, setPendingLeaves] = useState(0);
  const [approvedLeaves, setApprovedLeaves] = useState<DoctorLeaveRequest[]>([]);
  const [rosterBusy, setRosterBusy] = useState(true);
  const [rosterError, setRosterError] = useState('');
  const [showWithoutShifts, setShowWithoutShifts] = useState(false);
  const [query, setQuery] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [rosterDay, setRosterDay] = useState(localToday);
  const [editorQuery, setEditorQuery] = useState('');
  const [selectedId, setSelectedId] = useState('');
  const [detail, setDetail] = useState<DoctorItem | null>(null);
  const [schedules, setSchedules] = useState<ManagedDoctorSchedule[]>([]);
  const [detailBusy, setDetailBusy] = useState(false);
  const [detailError, setDetailError] = useState('');
  const [detailVersion, setDetailVersion] = useState(0);
  const [rooms, setRooms] = useState<ClinicRoom[]>([]);
  const [services, setServices] = useState<MedicalServiceItem[]>([]);
  const [metaError, setMetaError] = useState('');
  const rosterRequestId = useRef(0);
  const days = useMemo(() => Array.from({ length: 7 }, (_, index) => addDays(week, index)), [week]);

  useEffect(() => {
    if (rawSection !== section) navigate(`/workspace/clinic_manager/${section}`, { replace: true });
  }, [rawSection, section]);

  async function reloadRoster(weekStart = week) {
    const requestId = ++rosterRequestId.current;
    setRosterBusy(true);
    setRosterError('');
    try {
      const doctorRows = await allDoctors(auth.request);
      if (requestId !== rosterRequestId.current) return;
      setDoctors(doctorRows);
      setSelectedId(current => current || doctorRows.find(item => item.status === 'ACTIVE')?.id || doctorRows[0]?.id || '');
      const from = new Date(`${weekStart}T00:00:00+07:00`).toISOString();
      const to = new Date(`${addDays(weekStart, 7)}T00:00:00+07:00`).toISOString();
      const [intervalResults, leaveResult] = await Promise.all([
        Promise.allSettled(doctorRows.map(doctor => getManagedDoctorAvailability(auth.request, doctor.id, from, to))),
        listDoctorLeaveRequests(auth.request).catch(() => []),
      ]);
      if (requestId !== rosterRequestId.current) return;
      const nextAvailability: Record<string, AvailabilityState> = {};
      doctorRows.forEach((doctor, index) => {
        const result = intervalResults[index];
        nextAvailability[doctor.id] = result.status === 'fulfilled'
          ? { intervals: result.value }
          : { intervals: [], error: result.reason instanceof Error ? result.reason.message : 'Không tải được ca.' };
      });
      setAvailability(nextAvailability);
      setPendingLeaves(leaveResult.filter(item => item.status === 'PENDING').length);
      setApprovedLeaves(leaveResult.filter(item => item.status === 'APPROVED'));
    } catch (error) {
      if (requestId === rosterRequestId.current)
        setRosterError(error instanceof Error ? error.message : 'Không thể tải lịch bác sĩ.');
    } finally {
      if (requestId === rosterRequestId.current) setRosterBusy(false);
    }
  }

  useEffect(() => {
    void reloadRoster(week);
    return () => { rosterRequestId.current += 1; };
  }, [week, auth.request]);

  useEffect(() => {
    if (section !== 'doctors') return;
    let active = true;
    void Promise.allSettled([listClinicRooms(auth.request), bookableServices(auth.request)]).then(([roomResult, serviceResult]) => {
      if (!active) return;
      if (roomResult.status === 'fulfilled') setRooms(roomResult.value);
      if (serviceResult.status === 'fulfilled') setServices(serviceResult.value);
      setMetaError([roomResult, serviceResult].some(result => result.status === 'rejected')
        ? 'Một số dữ liệu phòng hoặc dịch vụ chưa tải được. Bạn vẫn có thể xem lịch và thử làm mới.' : '');
    });
    return () => { active = false; };
  }, [section, auth.request]);

  useEffect(() => {
    if (section !== 'doctors' || !selectedId) return;
    let active = true;
    setDetailBusy(true);
    setDetailError('');
    void Promise.all([getDoctor(auth.request, selectedId), listManagedDoctorSchedules(auth.request, selectedId)])
      .then(([doctor, rows]) => { if (active) { setDetail(doctor); setSchedules(rows); } })
      .catch(error => { if (active) setDetailError(error instanceof Error ? error.message : 'Không tải được chi tiết bác sĩ.'); })
      .finally(() => { if (active) setDetailBusy(false); });
    return () => { active = false; };
  }, [section, selectedId, detailVersion, auth.request]);

  async function refresh() {
    await reloadRoster();
    if (section === 'doctors') setDetailVersion(value => value + 1);
  }

  async function logout() {
    await auth.signOut();
    navigate('/dang-nhap', { replace: true });
  }

  const specialties = useMemo(() => {
    const values = new Map<string, string>();
    doctors.forEach(doctor => doctor.specialties?.forEach(item => values.set(item.id, item.name)));
    return [...values.entries()].sort((a, b) => a[1].localeCompare(b[1], 'vi'));
  }, [doctors]);
  const visibleDoctors = useMemo(() => doctors.filter(doctor => {
    const text = `${doctorName(doctor)} ${doctor.specialties?.map(item => item.name).join(' ') ?? ''}`.toLocaleLowerCase('vi');
    return text.includes(query.trim().toLocaleLowerCase('vi')) && (!specialty || doctor.specialties?.some(item => item.id === specialty));
  }), [doctors, query, specialty]);
  const activeRosterDay = days.includes(rosterDay) ? rosterDay : days[0];
  const editorDoctors = useMemo(() => doctors.filter(doctor => {
    const text = `${doctorName(doctor)} ${doctor.specialties?.map(item => item.name).join(' ') ?? ''}`.toLocaleLowerCase('vi');
    return text.includes(editorQuery.trim().toLocaleLowerCase('vi'));
  }).sort((a, b) => Number(b.status === 'ACTIVE') - Number(a.status === 'ACTIVE')), [doctors, editorQuery]);
  const activeDoctors = doctors.filter(doctor => doctor.status === 'ACTIVE').length;
  const shiftCount = doctors.filter(doctor => doctor.status === 'ACTIVE').reduce((count, doctor) => count + (availability[doctor.id]?.intervals.length ?? 0), 0);
  const withoutShiftDoctors = doctors.filter(doctor => doctor.status === 'ACTIVE' && availability[doctor.id] && !availability[doctor.id].error && !availability[doctor.id].intervals.length);
  const availabilityErrorCount = doctors.filter(doctor => doctor.status === 'ACTIVE' && availability[doctor.id]?.error).length;
  const title = section === 'overview' ? 'Lịch toàn phòng khám' : section === 'doctors' ? 'Xếp ca bác sĩ' : 'Đơn xin nghỉ ca';

  return <div className="patient-home-shell patient-desktop-portal admin-shell clinic-manager-shell clinic-roster-shell">
    <PatientSidebar onLogout={() => void logout()} />
    <main className="patient-main-view" id="main-content">
      <header className="admin-topbar clinic-roster-topbar">
        <div className="admin-topbar-heading"><h1 className="admin-topbar-title">{title}</h1><p className="admin-topbar-subtitle">{section === 'overview' ? 'Xem ca làm hiệu lực của tất cả bác sĩ trong một tuần.' : section === 'doctors' ? 'Xếp ca định kỳ, ca bổ sung và kiểm tra giờ bệnh nhân có thể đặt.' : 'Xử lý yêu cầu nghỉ một ca đã được bác sĩ gửi.'}</p></div>
        <div className="admin-topbar-actions"><button type="button" className="clinic-refresh" disabled={rosterBusy} onClick={() => void refresh()}><RefreshCw size={16} /> Làm mới</button><UserChip onLogout={() => void logout()} showWorkspaceLink={false} /></div>
      </header>
      <div className="clinic-content">
        {rosterError && <div className="clinic-error" role="alert"><strong>Không thể tải lịch bác sĩ</strong><p>{rosterError}</p><button type="button" onClick={() => void refresh()}>Thử lại</button></div>}
        {section === 'overview' && <>
          <div className="clinic-roster-summary" aria-label="Tổng quan lịch làm việc">
            <div><span className="clinic-roster-stat-icon"><UsersRound size={21} /></span><div><span>Bác sĩ đang hoạt động</span><strong>{activeDoctors}</strong></div></div>
            <div><span className="clinic-roster-stat-icon is-green"><Clock3 size={21} /></span><div><span>Khoảng làm việc trong tuần</span><strong>{shiftCount}</strong></div></div>
            <button type="button" aria-label="Xem bác sĩ chưa có giờ khả dụng" aria-haspopup="dialog" disabled={rosterBusy || Boolean(rosterError)} onClick={() => setShowWithoutShifts(true)}><span className="clinic-roster-stat-icon is-amber"><CalendarX2 size={21} /></span><div><span>Chưa có giờ khả dụng</span><strong>{rosterBusy ? '…' : rosterError ? '—' : withoutShiftDoctors.length}</strong><small>{availabilityErrorCount ? `${availabilityErrorCount} bác sĩ chưa tải được lịch` : 'Xem danh sách →'}</small></div></button>
            <button type="button" onClick={() => navigate('/workspace/clinic_manager/leave-requests')}><span className="clinic-roster-stat-icon is-violet"><ClipboardCheck size={21} /></span><div><span>Đơn nghỉ chờ duyệt</span><strong>{pendingLeaves}</strong><small>Xem đơn nghỉ →</small></div></button>
          </div>
          <Modal
            open={showWithoutShifts}
            title="Bác sĩ chưa có giờ khả dụng"
            centered
            width={660}
            onCancel={() => setShowWithoutShifts(false)}
            footer={<Button onClick={() => setShowWithoutShifts(false)}>Đóng</Button>}
          >
            <div className="clinic-without-shifts">
              <p className="clinic-without-shifts-week">Tuần {week} – {days[6]}</p>
              <p>Danh sách bác sĩ đang hoạt động không có khoảng làm việc hiệu lực trong tuần đang chọn, sau khi trừ ca nghỉ được duyệt. Đây là giờ làm việc, chưa trừ các lịch hẹn đã đặt.</p>
              {rosterBusy ? <p role="status">Đang cập nhật lịch làm việc…</p> : rosterError ? <Alert type="error" showIcon title="Không thể tải lịch bác sĩ" description={rosterError} /> : <>
                {availabilityErrorCount > 0 && <Alert type="warning" showIcon title={`${availabilityErrorCount} bác sĩ chưa tải được lịch`} description="Các bác sĩ này chưa được tính vào số liệu và danh sách bên dưới. Vui lòng làm mới để kiểm tra lại." />}
                <ul className="clinic-without-shifts-list" aria-label="Bác sĩ chưa có giờ làm hiệu lực">
                  {withoutShiftDoctors.map(doctor => <li key={doctor.id}>
                    <Avatar size={40} src={doctor.profile?.photoUrl || undefined} alt="" aria-hidden="true">{doctorName(doctor).split(/\s+/).slice(-2).map(word => word[0]).join('').toUpperCase()}</Avatar>
                    <div><strong>{doctorName(doctor)}</strong><small>{doctor.specialties?.map(item => item.name).join(', ') || 'Chưa gán chuyên khoa'}</small><span>Không có giờ làm hiệu lực trong tuần</span></div>
                    <Button type="primary" aria-label={`Xếp ca cho ${doctorName(doctor)}`} onClick={() => {
                      setSelectedId(doctor.id);
                      setEditorQuery('');
                      setShowWithoutShifts(false);
                      navigate('/workspace/clinic_manager/doctors');
                    }}>Xếp ca</Button>
                  </li>)}
                </ul>
                {!withoutShiftDoctors.length && <p role="status">Không có bác sĩ nào đã tải được lịch mà chưa có giờ làm hiệu lực trong tuần này.</p>}
              </>}
            </div>
          </Modal>
          <section className="clinic-card clinic-roster-card" aria-label="Lịch làm việc tất cả bác sĩ">
            <div className="clinic-roster-heading"><div><h2>Lịch làm việc hiệu lực</h2><p>Đã trừ ca nghỉ được duyệt; giờ thực sự còn đặt được xem tại mục Xếp ca bác sĩ.</p></div>
              <div className="clinic-week-controls"><button type="button" aria-label="Tuần trước" onClick={() => setWeek(addDays(week, -7))}><ArrowLeft size={16} /></button><label>Chọn tuần <input type="date" value={week} onChange={event => event.target.value && setWeek(monday(event.target.value))} /></label><button type="button" aria-label="Tuần sau" onClick={() => setWeek(addDays(week, 7))}><ArrowRight size={16} /></button><button type="button" onClick={() => setWeek(monday(localToday()))}>Tuần này</button></div>
            </div>
            <div className="clinic-roster-filters"><label><Search size={16} /><input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Tìm bác sĩ hoặc chuyên khoa" aria-label="Tìm bác sĩ hoặc chuyên khoa" /></label><select value={specialty} onChange={event => setSpecialty(event.target.value)} aria-label="Lọc chuyên khoa"><option value="">Tất cả chuyên khoa</option>{specialties.map(([id, name]) => <option key={id} value={id}>{name}</option>)}</select><span>{visibleDoctors.length}/{doctors.length} bác sĩ</span></div>
            {rosterBusy && <p className="clinic-roster-loading" role="status">Đang tải lịch làm việc…</p>}
            {!rosterBusy && !rosterError && <><div className="clinic-roster-scroll" role="region" aria-label="Bảng lịch theo tuần" tabIndex={0}><table><thead><tr><th scope="col">Bác sĩ</th>{days.map((day, index) => <th scope="col" key={day}><span>{weekdayNames[index]}</span><b>{shortDate(day)}</b></th>)}</tr></thead><tbody>{visibleDoctors.map(doctor => {
              const row = availability[doctor.id];
              const count = row?.intervals.length ?? 0;
              return <tr key={doctor.id}><th scope="row"><button type="button" onClick={() => { setSelectedId(doctor.id); navigate('/workspace/clinic_manager/doctors'); }}><strong>{doctorName(doctor)}</strong><small>{doctor.specialties?.map(item => item.name).join(', ') || 'Chưa gán chuyên khoa'}</small><em>{doctor.status === 'ACTIVE' ? `${count} khoảng làm việc` : 'Tạm ngưng'}</em></button></th>{days.map(day => {
                const intervals = row?.intervals.filter(item => localDate(item.startAt) === day) ?? [];
                const leaves = approvedLeaves.filter(item => item.doctorId === doctor.id && item.workDate.slice(0, 10) === day);
                return <td key={day}>{row?.error ? <span className="clinic-roster-cell-error" title={row.error}>Lỗi tải ca</span> : <>{leaves.map(leave => <span key={leave.id} className="clinic-roster-leave" title={`${doctorName(doctor)} nghỉ ca ${localTime(leave.startAt)}–${localTime(leave.endAt)}`}>Nghỉ đã duyệt<br />{localTime(leave.startAt)}–{localTime(leave.endAt)}</span>)}{intervals.length ? intervals.map((item, index) => <button className={`clinic-roster-shift ${item.source === 'EXTRA_AVAILABLE' ? 'is-extra' : ''}`} type="button" key={`${item.startAt}-${index}`} onClick={() => { setSelectedId(doctor.id); navigate('/workspace/clinic_manager/doctors'); }} title={`${doctorName(doctor)} · ${localTime(item.startAt)}–${localTime(item.endAt)} · ${item.roomName || item.roomCode || 'Chưa gán phòng'}`}><b>{localTime(item.startAt)}–{localTime(item.endAt)}</b><span>{item.source === 'EXTRA_AVAILABLE' ? '+ Ca bổ sung · ' : ''}{item.roomCode || 'Chưa gán phòng'}</span></button>) : !leaves.length && <button type="button" className="clinic-roster-empty" onClick={() => { setSelectedId(doctor.id); navigate('/workspace/clinic_manager/doctors'); }}>{doctor.status === 'ACTIVE' ? '+ Xếp ca' : '—'}</button>}</>}</td>;
              })}</tr>;
            })}</tbody></table>{!visibleDoctors.length && <p className="clinic-roster-empty-list">Không tìm thấy bác sĩ phù hợp.</p>}</div>
            <div className="clinic-mobile-roster"><div className="clinic-mobile-days" aria-label="Chọn ngày trong tuần">{days.map((day, index) => <button type="button" key={day} aria-label={`${weekdayNames[index]} ${shortDate(day)}`} aria-pressed={activeRosterDay === day} onClick={() => setRosterDay(day)}><span>{shortWeekdayNames[index]}</span><strong>{shortDate(day)}</strong></button>)}</div><div className="clinic-mobile-roster-list">{visibleDoctors.map(doctor => {
              const row = availability[doctor.id];
              const intervals = row?.intervals.filter(item => localDate(item.startAt) === activeRosterDay) ?? [];
              const leaves = approvedLeaves.filter(item => item.doctorId === doctor.id && item.workDate.slice(0, 10) === activeRosterDay);
              return <article className="clinic-mobile-roster-doctor" key={doctor.id}><div className="clinic-mobile-roster-name"><strong>{doctorName(doctor)}</strong><small>{doctor.specialties?.map(item => item.name).join(', ') || 'Chưa gán chuyên khoa'}{doctor.status !== 'ACTIVE' ? ' · Tạm ngưng' : ''}</small></div>{row?.error ? <span className="clinic-roster-cell-error">Không tải được ca</span> : <div className="clinic-mobile-roster-shifts">{leaves.map(leave => <span key={leave.id} className="clinic-roster-leave">Nghỉ đã duyệt · {localTime(leave.startAt)}–{localTime(leave.endAt)}</span>)}{intervals.map((item, index) => <button className={`clinic-roster-shift ${item.source === 'EXTRA_AVAILABLE' ? 'is-extra' : ''}`} type="button" key={`${item.startAt}-${index}`} onClick={() => { setSelectedId(doctor.id); navigate('/workspace/clinic_manager/doctors'); }}><b>{localTime(item.startAt)}–{localTime(item.endAt)}</b><span>{item.source === 'EXTRA_AVAILABLE' ? 'Ca bổ sung · ' : ''}{item.roomCode || 'Chưa gán phòng'}</span></button>)}{!leaves.length && !intervals.length && <span className="clinic-mobile-roster-empty">Chưa có ca trong ngày</span>}</div>}<button type="button" className="clinic-mobile-roster-action" onClick={() => { setSelectedId(doctor.id); navigate('/workspace/clinic_manager/doctors'); }}>Xem và xếp ca →</button></article>;
            })}{!visibleDoctors.length && <p className="clinic-roster-empty-list">Không tìm thấy bác sĩ phù hợp.</p>}</div></div></>}
          </section>
        </>}
        {section === 'doctors' && <section className="clinic-roster-editor"><div className="clinic-card clinic-roster-doctors"><div className="clinic-card-head"><h2>Chọn bác sĩ để xếp ca</h2><span>{editorDoctors.length}/{doctors.length}</span></div><label className="clinic-roster-doctor-search"><Search size={17} /><input type="search" value={editorQuery} onChange={event => setEditorQuery(event.target.value)} placeholder="Tìm tên hoặc chuyên khoa" aria-label="Tìm bác sĩ để xếp ca" /></label><div className="clinic-roster-doctor-list">{editorDoctors.map(doctor => <button key={doctor.id} type="button" aria-pressed={selectedId === doctor.id} className={selectedId === doctor.id ? 'is-selected' : ''} onClick={() => setSelectedId(doctor.id)}>
          <Avatar className="clinic-roster-doctor-avatar" size={40} src={doctor.profile?.photoUrl || undefined} alt="" aria-hidden="true">
            {doctorName(doctor).split(/\s+/).slice(-2).map(word => word[0]).join('').toUpperCase()}
          </Avatar>
          <div className="clinic-roster-doctor-copy"><strong>{doctorName(doctor)}</strong><small>{doctor.specialties?.map(item => item.name).join(', ') || 'Chưa gán chuyên khoa'}</small><span>{doctor.status === 'ACTIVE' ? 'Đang hoạt động' : 'Tạm ngưng'}</span></div>
        </button>)}{!editorDoctors.length && <p className="clinic-roster-empty-list">Không tìm thấy bác sĩ.</p>}</div></div><div className="clinic-card clinic-roster-detail">{metaError && <p className="clinic-note" role="alert">{metaError}</p>}{detailBusy ? <p role="status">Đang tải ca làm…</p> : detailError ? <div role="alert"><p>{detailError}</p><button type="button" onClick={() => setDetailVersion(value => value + 1)}>Thử lại</button></div> : detail && detail.id === selectedId ? <><div className="clinic-roster-detail-head"><div><span className="clinic-kicker">Lịch của bác sĩ</span><h2>{doctorName(detail)}</h2><p>{detail.specialties?.map(item => item.name).join(', ') || 'Chưa gán chuyên khoa'} · {detail.status === 'ACTIVE' ? 'Đang hoạt động' : 'Tạm ngưng'}</p></div><CalendarDays size={22} /></div><DoctorScheduling key={detail.id} request={auth.request} doctorId={detail.id} doctorSpecialtyIds={detail.specialties?.map(item => item.id) ?? []} schedules={schedules} rooms={rooms} overrides={detail.availabilities ?? []} services={services} refresh={refresh} /></> : <p>Chọn bác sĩ trong danh sách để xem và xếp ca.</p>}</div></section>}
        {section === 'leave-requests' && <DoctorLeaveApprovals request={auth.request} onChanged={refresh} />}
      </div>
    </main>
  </div>;
}
