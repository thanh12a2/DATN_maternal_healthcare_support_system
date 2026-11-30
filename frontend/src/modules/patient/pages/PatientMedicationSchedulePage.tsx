import { useEffect, useMemo, useRef, useState } from 'react';
import { Alert, Button, Popconfirm, Spin, message } from 'antd';
import { ArrowLeft, ArrowRight, CalendarDays, Clock3, FolderHeart, Pill, Plus, RefreshCw, Settings2, Sunrise, Sun, Moon, Info } from 'lucide-react';
import { useAuthSession } from '../../../app/AuthSessionProvider';
import { AppLink } from '../../../app/navigation';
import { listPatientMedicationSchedules, listPatientPrescriptions, removePatientMedicationSchedule, type HealthPrescription, type HealthPrescriptionItem, type MedicationSchedule } from '../../../services/patientHealth';
import { PatientHealthLayout } from '../components/PatientHealthLayout';
import { MedicationScheduleEditor } from '../components/MedicationScheduleEditor';
import { addHealthDays, currentPrescriptions, healthDate, healthDay, healthTimezone, medicationDayPlan, medicationDisplayName } from '../utils/patientHealth';

export function PatientMedicationSchedulePage() {
  const auth = useAuthSession();
  const [prescriptions, setPrescriptions] = useState<HealthPrescription[]>([]);
  const [schedules, setSchedules] = useState<MedicationSchedule[]>([]);
  const [loading, setLoading] = useState(true);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState('');
  const [revision, reload] = useState(0);
  const [day, setDay] = useState(healthDay);
  const [now, setNow] = useState(() => new Date());
  const [target, setTarget] = useState<{ item: HealthPrescriptionItem; prescription: HealthPrescription } | null>(null);
  const [deleting, setDeleting] = useState('');
  const [toast, holder] = message.useMessage();
  const loadSequence = useRef(0);
  useEffect(() => {
    let active = true;
    const sequence = ++loadSequence.current;
    setLoading(true);
    Promise.all([listPatientPrescriptions(auth.request), listPatientMedicationSchedules(auth.request)])
      .then(([rx, plans]) => { if (active && sequence === loadSequence.current) { setPrescriptions(rx); setSchedules(plans); setLoaded(true); setError(''); } })
      .catch(reason => { if (active && sequence === loadSequence.current) setError(reason instanceof Error ? reason.message : 'Không tải được lịch uống thuốc.'); })
      .finally(() => { if (active && sequence === loadSequence.current) setLoading(false); });
    return () => { active = false; };
  }, [auth.request, auth.user?.userId, revision]);
  useEffect(() => {
    const refresh = () => { if (!document.hidden) { setNow(new Date()); reload(value => value + 1); } };
    const timer = window.setInterval(refresh, 60000);
    window.addEventListener('focus', refresh);
    return () => { clearInterval(timer); window.removeEventListener('focus', refresh); };
  }, []);
  const current = useMemo(() => currentPrescriptions(prescriptions), [prescriptions]);
  const medications = useMemo(() => current.flatMap(prescription => prescription.items.map(item => ({ prescription, item }))), [current]);
  const plan = useMemo(() => medicationDayPlan(prescriptions, schedules, day), [prescriptions, schedules, day]);
  const configured = new Map(schedules.map(schedule => [schedule.prescriptionItemId, schedule]));
  const withoutTimes = medications.filter(row => !configured.has(row.item.id)).length;
  const today = healthDay(now);
  const clock = new Intl.DateTimeFormat('en-GB', { timeZone: healthTimezone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(now);
  const upcoming = plan.find(row => day > today || (day === today && row.time >= clock));
  const date = new Date(`${day}T12:00:00Z`);
  const mondayOffset = (date.getUTCDay() + 6) % 7;
  const week = Array.from({ length: 7 }, (_, i) => addHealthDays(day, i - mondayOffset));
  function invalidateOlderLoads() {
    // A refresh started before a write may contain the old timetable.
    loadSequence.current += 1;
    setLoading(false);
    setError('');
  }
  async function remove(schedule: MedicationSchedule) {
    setDeleting(schedule.id);
    try { await removePatientMedicationSchedule(auth.request, schedule); invalidateOlderLoads(); setSchedules(rows => rows.filter(row => row.id !== schedule.id)); void toast.success('Đã bỏ giờ nhắc cá nhân.'); }
    catch (reason) { void toast.error(reason instanceof Error ? reason.message : 'Không bỏ được giờ nhắc.'); }
    finally { setDeleting(''); }
  }
  const groups = [
    { key: 'morning', label: 'Buổi sáng', range: '00:00 – 11:59', icon: Sunrise, rows: plan.filter(row => row.time < '12:00') },
    { key: 'afternoon', label: 'Buổi chiều', range: '12:00 – 17:59', icon: Sun, rows: plan.filter(row => row.time >= '12:00' && row.time < '18:00') },
    { key: 'evening', label: 'Buổi tối', range: '18:00 – 23:59', icon: Moon, rows: plan.filter(row => row.time >= '18:00') },
  ];
  return <PatientHealthLayout active="medications">{holder}
    <header className="ph-hero ph-hero-medications"><div><span className="ph-eyebrow">MỖI NGÀY, CHĂM SÓC THÊM MỘT CHÚT</span><h1>Lịch uống thuốc</h1><p>Giữ hướng dẫn của bác sĩ bên mình.<br />Sắp xếp giờ dùng thuốc để theo dõi liệu trình dễ dàng hơn.</p><div className="ph-hero-note"><Clock3 size={16} /> Thời gian biểu theo giờ Việt Nam</div></div><div className="ph-medication-art" aria-hidden="true"><span className="ph-art-clock"><Clock3 size={64} /></span><span className="ph-art-pill"><Pill size={40} /></span><span className="ph-art-line">Theo đơn · Đúng giờ · An tâm</span></div></header>
    <div className="ph-medication-workspace"><section className="ph-section ph-calendar"><div className="ph-section-heading"><div><h2>Thời gian biểu của bạn</h2><p>{date.toLocaleDateString('vi-VN', { timeZone: healthTimezone, weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p></div><Button icon={<RefreshCw size={16} />} loading={loading} onClick={() => reload(value => value + 1)}>Làm mới</Button></div>
      <div className="ph-calendar-toolbar"><div><Button aria-label="Ngày trước" icon={<ArrowLeft size={16} />} onClick={() => setDay(addHealthDays(day, -1))} /><label><span>Chọn ngày</span><input aria-label="Ngày xem lịch thuốc" type="date" value={day} onChange={e => e.target.value && setDay(e.target.value)} /></label><Button aria-label="Ngày tiếp" icon={<ArrowRight size={16} />} onClick={() => setDay(addHealthDays(day, 1))} /></div><Button onClick={() => setDay(healthDay())}>Hôm nay</Button></div>
      <div className="ph-week" aria-label="Các ngày trong tuần">{week.map(value => { const d = new Date(`${value}T12:00:00Z`); return <button key={value} aria-label={`Xem lịch ngày ${healthDate(value)}`} aria-pressed={value === day} onClick={() => setDay(value)}><span>{['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'][d.getUTCDay()]}</span><strong>{d.getUTCDate()}</strong><i className={medicationDayPlan(prescriptions, schedules, value).length ? 'has-plan' : ''} /></button>; })}</div>
      {loading && !loaded ? <div className="ph-loading" role="status"><Spin /><span>Đang tải thời gian biểu dùng thuốc…</span></div> : error ? <Alert showIcon type="error" title="Không thể cập nhật lịch thuốc" description={error} action={<Button onClick={() => reload(value => value + 1)}>Thử lại</Button>} /> : <>
        <div className="ph-day-overview"><span><Pill size={18} /><strong>{plan.length}</strong> lượt dùng dự kiến</span><span>{new Set(plan.map(row => row.item.id)).size} loại thuốc</span></div>
        {upcoming && <div className="ph-next-dose"><span><Clock3 size={20} /></span><div><small>{day === today ? 'GIỜ NHẮC TIẾP THEO' : 'GIỜ ĐẦU TIÊN THEO LỊCH'}</small><strong>{upcoming.time} · {upcoming.item.medicationName}</strong></div></div>}
        {plan.length ? <div className="ph-dose-groups">{groups.filter(group => group.rows.length).map(group => <section key={group.key}><h3><group.icon size={19} />{group.label}<small>{group.range}</small></h3><div>{group.rows.map(row => { const past = day < today || (day === today && row.time < clock); return <article className={`ph-dose-card ${past ? 'is-past' : ''}`} key={row.key}><div className="ph-dose-time"><Clock3 size={17} /><strong>{row.time}</strong></div><div className="ph-dose-copy"><h4>{medicationDisplayName(row.item)}</h4><p>{row.item.dose} · {row.item.route}</p>{row.item.instruction && <p className="ph-dose-instruction">{row.item.instruction}</p>}<small>Đơn ngày {healthDate(row.prescription.issuedAt || row.prescription.createdAt)}</small></div><span className={`ph-status ${past ? '' : 'is-complete'}`}>{past ? 'Đã qua giờ' : 'Theo kế hoạch'}</span></article>; })}</div></section>)}</div> : <div className="ph-empty"><CalendarDays size={42} /><h3>Chưa có giờ dùng thuốc trong ngày này</h3><p>{withoutTimes ? 'Bạn có thuốc chưa đặt giờ nhắc. Chọn “Đặt giờ nhắc” trong danh sách thuốc theo đơn.' : 'Bạn có thể chọn ngày khác để xem thời gian biểu đã lưu.'}</p><a className="ph-text-link" href="#thuoc-theo-don">Xem thuốc theo đơn <ArrowRight size={16} /></a></div>}
        <div className="ph-info-note"><Info size={16} /><p>“Đã qua giờ” chỉ thể hiện thời gian trong lịch, chưa xác nhận bạn đã dùng thuốc. Thời gian biểu được lưu trong tài khoản để bạn xem lại khi mở cổng bệnh nhân.</p></div>
      </>}
    </section><aside className="ph-medication-aside" id="thuoc-theo-don"><section className="ph-section"><div className="ph-section-heading"><div><span className="ph-eyebrow">THEO CHỈ ĐỊNH CỦA BÁC SĨ</span><h2>Thuốc trong đơn đã phát hành</h2></div><Pill size={22} /></div>
      {withoutTimes > 0 && !error && <div className="ph-setup-hint"><Clock3 size={17} /><p><strong>{withoutTimes} thuốc chưa có giờ nhắc.</strong> Đặt giờ theo hướng dẫn trong đơn để thêm vào thời gian biểu.</p></div>}
      {!loaded && loading ? <div className="ph-loading"><Spin size="small" /></div> : error ? <p className="ph-muted">Danh sách thuốc sẽ xuất hiện khi kết nối được khôi phục.</p> : medications.length ? <div className="ph-medicine-list">{medications.map(row => { const schedule = configured.get(row.item.id); return <article key={row.item.id}><div className="ph-medicine-heading"><span><Pill size={19} /></span><div><h3>{row.item.medicationName}</h3><p>{row.item.strength || row.item.dosageForm || row.item.route}</p></div></div><div className="ph-medicine-directions"><strong>{row.item.dose} · {row.item.frequency}</strong><p>{row.item.durationDays ? `${row.item.durationDays} ngày` : 'Theo hướng dẫn bác sĩ'} · {row.item.route}</p>{row.item.instruction && <p>{row.item.instruction}</p>}</div><small className="ph-muted">Đơn phát hành {healthDate(row.prescription.issuedAt || row.prescription.createdAt)}</small>{schedule && <div className="ph-saved-times"><div>{schedule.times.map(time => <span key={time}><Clock3 size={12} />{time}</span>)}</div><small>{healthDate(schedule.startDate)} – {healthDate(schedule.endDate)}{schedule.endDate < today ? ' · Đã kết thúc lịch' : ''}</small></div>}<div className="ph-medicine-actions"><Button icon={schedule ? <Settings2 size={14} /> : <Plus size={14} />} onClick={() => setTarget(row)}>{schedule ? 'Chỉnh giờ nhắc' : 'Đặt giờ nhắc'}</Button>{schedule && <Popconfirm title="Bỏ giờ nhắc cho thuốc này?" description="Thao tác này chỉ xóa giờ nhắc cá nhân." okText="Bỏ giờ nhắc" cancelText="Giữ lại" onConfirm={() => remove(schedule)}><Button type="text" danger size="small" loading={deleting === schedule.id}>Bỏ lịch</Button></Popconfirm>}</div></article>; })}</div> : <div className="ph-empty ph-empty-small"><Pill size={32} /><h3>Chưa có đơn thuốc được phát hành</h3><p>Thuốc sẽ được hiển thị sau khi bác sĩ phát hành đơn cho bạn.</p></div>}
      <AppLink href="/ho-so-kham" className="ph-text-link"><FolderHeart size={16} /> Xem lại hồ sơ khám & đơn thuốc</AppLink>
    </section></aside></div>
    <MedicationScheduleEditor target={target} schedule={target ? configured.get(target.item.id) : undefined} onClose={() => setTarget(null)} onSaved={saved => { invalidateOlderLoads(); setSchedules(rows => [...rows.filter(row => row.prescriptionItemId !== saved.prescriptionItemId), saved]); void toast.success('Đã lưu thời gian biểu dùng thuốc.'); }} />
  </PatientHealthLayout>;
}
