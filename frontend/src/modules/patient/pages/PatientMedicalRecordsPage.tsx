import { useEffect, useMemo, useState } from 'react';
import { Alert, Button, Input, Spin } from 'antd';
import { ArrowRight, CalendarDays, CheckCheck, FileHeart, FolderHeart, Pill, RefreshCw, Search, Stethoscope } from 'lucide-react';
import { useAuthSession } from '../../../app/AuthSessionProvider';
import { AppLink } from '../../../app/navigation';
import { listPatientEncounters, listPatientPrescriptions, patientHealthLookups, type HealthEncounter, type HealthPrescription } from '../../../services/patientHealth';
import { PatientHealthLayout } from '../components/PatientHealthLayout';
import { PatientRecordDetails } from '../components/PatientRecordDetails';
import { healthDate, healthDay, healthSearch } from '../utils/patientHealth';

export function PatientMedicalRecordsPage() {
  const auth = useAuthSession();
  const [records, setRecords] = useState<HealthEncounter[]>([]);
  const [prescriptions, setPrescriptions] = useState<HealthPrescription[]>([]);
  const [lookups, setLookups] = useState<{ doctorNames: Record<string, string>; serviceNames: Record<string, string> }>({ doctorNames: {}, serviceNames: {} });
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState('');
  const [rxError, setRxError] = useState(false);
  const [revision, reload] = useState(0);
  const [query, setQuery] = useState('');
  const [state, setState] = useState('all');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<string | null>(null);
  useEffect(() => {
    let active = true;
    setBusy(true); setError('');
    Promise.allSettled([listPatientEncounters(auth.request), listPatientPrescriptions(auth.request), patientHealthLookups(auth.request)]).then(([encounters, rx, names]) => {
      if (!active) return;
      if (encounters.status === 'fulfilled') setRecords(encounters.value);
      else { setRecords([]); setError(encounters.reason instanceof Error ? encounters.reason.message : 'Không tải được hồ sơ khám.'); }
      setRxError(rx.status === 'rejected'); setPrescriptions(rx.status === 'fulfilled' ? rx.value : []);
      if (names.status === 'fulfilled') setLookups(names.value);
      setBusy(false);
    });
    return () => { active = false; };
  }, [auth.request, auth.user?.userId, revision]);
  useEffect(() => setPage(1), [query, state, from, to]);
  const invalidDates = Boolean(from && to && from > to);
  const filtered = useMemo(() => records.filter(record => {
    const date = healthDay(record.startedAt || record.createdAt);
    const text = [record.chiefComplaint, record.clinicalSummary, lookups.doctorNames[record.primaryDoctorId || ''], ...record.diagnoses?.map(d => `${d.code} ${d.description}`) || []].filter(Boolean).join(' ');
    return healthSearch(text).includes(healthSearch(query.trim())) && (state === 'all' || (state === 'FINALIZED' ? record.state === 'FINALIZED' : record.state !== 'FINALIZED')) && (!from || date >= from) && (!to || date <= to);
  }).sort((a, b) => Date.parse(b.startedAt || b.createdAt) - Date.parse(a.startedAt || a.createdAt)), [records, query, state, from, to, lookups]);
  const pageCount = Math.max(1, Math.ceil(filtered.length / 8));
  const currentPage = Math.min(page, pageCount);
  const visible = filtered.slice((currentPage - 1) * 8, currentPage * 8);
  return <PatientHealthLayout active="records">
    <header className="ph-hero"><div><span className="ph-eyebrow">SỔ SỨC KHỎE CỦA BẠN</span><h1>Hồ sơ khám & bệnh án</h1><p>Mỗi lần thăm khám, một phần hành trình chăm sóc.<br />Xem lại chẩn đoán, kết quả và chỉ định của bác sĩ tại Tâm An.</p><Button icon={<RefreshCw size={16} />} onClick={() => reload(value => value + 1)} loading={busy}>Làm mới hồ sơ</Button></div><div className="ph-hero-art" aria-hidden="true"><div className="ph-paper"><div className="ph-paper-symbol"><FileHeart size={38} /></div><i /><i /><i /><div><span /><span /><span /></div></div><span className="ph-art-badge"><HeartGlyph /> Được chăm sóc, được an tâm</span></div></header>
    <div className="ph-metrics" aria-label="Tổng quan hồ sơ">{[
      { label: 'Lần khám được lưu', value: busy || error ? '—' : records.length, icon: FolderHeart },
      { label: 'Bệnh án đã hoàn tất', value: busy || error ? '—' : records.filter(r => r.state === 'FINALIZED').length, icon: CheckCheck },
      { label: 'Đơn thuốc đã phát hành', value: busy || rxError ? '—' : prescriptions.filter(r => r.status === 'ISSUED').length, icon: Pill },
    ].map(item => <div key={item.label}><span><item.icon size={22} /></span><div><strong>{item.value}</strong><p>{item.label}</p></div></div>)}</div>
    <section className="ph-section"><div className="ph-section-heading"><div><h2>Lịch sử thăm khám</h2><p>Các hồ sơ được sắp xếp từ mới đến cũ.</p></div><AppLink href="/lich-uong-thuoc" className="ph-text-link">Lịch uống thuốc <ArrowRight size={16} /></AppLink></div>
      <div className="ph-filters"><label className="ph-search"><span>Tìm trong hồ sơ</span><Input prefix={<Search size={17} />} placeholder="Triệu chứng, chẩn đoán, bác sĩ…" value={query} allowClear onChange={e => setQuery(e.target.value)} aria-label="Tìm hồ sơ khám" /></label><label>Trạng thái<select value={state} onChange={e => setState(e.target.value)}><option value="all">Tất cả hồ sơ</option><option value="FINALIZED">Đã hoàn tất</option><option value="OPEN">Đang hoàn thiện</option></select></label><label>Từ ngày<input type="date" value={from} onChange={e => setFrom(e.target.value)} /></label><label>Đến ngày<input type="date" value={to} onChange={e => setTo(e.target.value)} /></label></div>
      {invalidDates && <Alert type="warning" showIcon title="Ngày kết thúc phải từ ngày bắt đầu trở đi." />}
      {rxError && !busy && <Alert type="warning" showIcon title="Đơn thuốc chưa tải được. Bạn vẫn có thể xem bệnh án; hãy làm mới để tải lại đơn thuốc." />}
      {busy ? <div className="ph-loading" role="status"><Spin /><span>Đang đồng bộ hồ sơ khám của bạn…</span></div> : error ? <Alert type="error" showIcon title="Không thể tải hồ sơ" description={error} action={<Button onClick={() => reload(value => value + 1)}>Thử lại</Button>} /> : !invalidDates && <>
        <p className="ph-result-count">{filtered.length} hồ sơ{query || from || to || state !== 'all' ? ` phù hợp / ${records.length} hồ sơ đã lưu` : ' được lưu tại Tâm An'}</p>
        {visible.length ? <div className="ph-record-list">{visible.map(record => <article className="ph-record-card" key={record.id}><div className="ph-record-date"><CalendarDays size={19} /><strong>{healthDate(record.startedAt || record.createdAt)}</strong></div><div className="ph-record-copy"><span className={`ph-status ${record.state === 'FINALIZED' ? 'is-complete' : ''}`}>{record.state === 'FINALIZED' ? 'Đã hoàn tất' : 'Đang hoàn thiện'}</span><h3>{record.diagnoses?.[0]?.description || record.chiefComplaint || 'Thăm khám tại Tâm An'}</h3><p>{record.chiefComplaint || record.clinicalSummary || 'Hồ sơ đang được bác sĩ cập nhật.'}</p><span className="ph-record-doctor"><Stethoscope size={15} />{lookups.doctorNames[record.primaryDoctorId || ''] || 'Bác sĩ phụ trách'}</span></div><Button onClick={() => setSelected(record.id)} icon={<ArrowRight size={16} />} aria-label={`Xem hồ sơ ngày ${healthDate(record.startedAt || record.createdAt)}`}>Xem hồ sơ</Button></article>)}</div> : <div className="ph-empty"><FolderHeart size={42} /><h3>{records.length ? 'Chưa có hồ sơ phù hợp' : 'Hành trình sức khỏe bắt đầu từ đây'}</h3><p>{records.length ? 'Thử thay đổi từ khóa hoặc khoảng ngày tìm kiếm.' : 'Hồ sơ sẽ xuất hiện sau khi bác sĩ ghi nhận lần thăm khám của bạn.'}</p>{records.length ? <Button onClick={() => { setQuery(''); setFrom(''); setTo(''); setState('all'); }}>Xóa bộ lọc</Button> : <AppLink href="/dat-lich" className="ph-primary-link">Đặt lịch khám <ArrowRight size={16} /></AppLink>}</div>}
        {pageCount > 1 && <div className="ph-pagination"><Button disabled={currentPage === 1} onClick={() => setPage(value => value - 1)}>Trang trước</Button><span>Trang {currentPage} / {pageCount}</span><Button disabled={currentPage === pageCount} onClick={() => setPage(value => value + 1)}>Trang sau</Button></div>}
      </>}
    </section>
    <PatientRecordDetails id={selected} onClose={() => setSelected(null)} prescriptions={prescriptions} doctorNames={lookups.doctorNames} serviceNames={lookups.serviceNames} prescriptionsAvailable={!rxError} />
  </PatientHealthLayout>;
}
function HeartGlyph() { return <FileHeart size={17} />; }
