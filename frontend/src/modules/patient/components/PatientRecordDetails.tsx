import { useEffect, useState } from 'react';
import { Alert, Button, Drawer, Spin, message } from 'antd';
import { Download, ExternalLink, FileText, FlaskConical, HeartPulse, Pill, Stethoscope } from 'lucide-react';
import { useAuthSession } from '../../../app/AuthSessionProvider';
import { AppLink } from '../../../app/navigation';
import { ApiError } from '../../../services/api';
import { getPatientEncounter, type HealthEncounter, type HealthPrescription } from '../../../services/patientHealth';
import { healthDateTime, medicationDisplayName } from '../utils/patientHealth';
import { PatientEncounterPretermReport } from './PatientEncounterPretermReport';

export function PatientRecordDetails({ id, onClose, prescriptions, doctorNames, serviceNames, prescriptionsAvailable }: {
  id: string | null; onClose: () => void; prescriptions: HealthPrescription[];
  doctorNames: Record<string, string>; serviceNames: Record<string, string>; prescriptionsAvailable: boolean;
}) {
  const auth = useAuthSession();
  const [record, setRecord] = useState<HealthEncounter | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [pdfBusy, setPdfBusy] = useState(false);
  const [tab, setTab] = useState('summary');
  const [attempt, retry] = useState(0);
  const [toast, holder] = message.useMessage();
  useEffect(() => {
    if (!id) return;
    let active = true;
    setBusy(true); setError(''); setRecord(null); setTab('summary');
    getPatientEncounter(auth.request, id).then(value => { if (active) setRecord(value); })
      .catch(reason => { if (active) setError(reason instanceof Error ? reason.message : 'Không tải được bệnh án.'); })
      .finally(() => { if (active) setBusy(false); });
    return () => { active = false; };
  }, [id, auth.request, attempt]);

  async function download() {
    if (!record) return;
    setPdfBusy(true);
    try {
      const result = await auth.request<{ data?: { documentId: string; fileName?: string } }>(`/api/documents/encounter-reports/${encodeURIComponent(record.id)}`);
      if (!result.data?.documentId) { void toast.info('Lần khám này chưa có bản hồ sơ PDF.'); return; }
      const response = await auth.stream(`/api/documents/${encodeURIComponent(result.data.documentId)}/content?format=pdf`);
      if (!response.headers.get('content-type')?.includes('application/pdf')) throw new Error('Chưa thể tải bản PDF của hồ sơ này.');
      const url = URL.createObjectURL(await response.blob());
      const link = document.createElement('a'); link.href = url; link.download = result.data.fileName || 'Ho-so-kham.pdf'; link.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (reason) {
      void toast.error(reason instanceof ApiError && reason.statusCode === 404 ? 'Lần khám này chưa có bản hồ sơ PDF.' : reason instanceof Error ? reason.message : 'Không tải được PDF.');
    } finally { setPdfBusy(false); }
  }

  const vital = record?.vitalSigns?.slice().sort((a, b) => Date.parse(b.recordedAt) - Date.parse(a.recordedAt))[0];
  const medicines = prescriptions.filter(row => row.encounterId === id);
  return <>{holder}<Drawer open={Boolean(id)} onClose={onClose} width="min(920px, 100%)" title="Chi tiết hồ sơ khám" className="ph-record-drawer">
    {busy ? <div className="ph-loading" role="status"><Spin /><span>Đang mở hồ sơ của bạn…</span></div> : error ? <Alert type="error" showIcon title="Không thể mở hồ sơ" description={error} action={<Button onClick={() => retry(value => value + 1)}>Thử lại</Button>} /> : record && <>
      <div className="ph-detail-heading"><span className="ph-eyebrow">{record.state === 'FINALIZED' ? 'HỒ SƠ ĐÃ HOÀN TẤT' : 'HỒ SƠ ĐANG ĐƯỢC HOÀN THIỆN'}</span><h2>{record.chiefComplaint || 'Lần thăm khám tại Tâm An'}</h2><p>{healthDateTime(record.startedAt || record.createdAt)} · {doctorNames[record.primaryDoctorId || ''] || 'Bác sĩ phụ trách'}</p><div className="ph-inline-actions"><Button icon={<Download size={16} />} loading={pdfBusy} onClick={() => void download()}>Tải hồ sơ PDF</Button>{record.appointmentId && <AppLink href={`/lich-hen/${encodeURIComponent(record.appointmentId)}/ket-qua`}><ExternalLink size={15} /> Kết quả & tệp đính kèm</AppLink>}</div></div>
      <div className="ph-detail-tabs" role="tablist" aria-label="Nội dung bệnh án">{[{ value: 'summary', label: 'Bệnh án', icon: Stethoscope }, { value: 'results', label: 'Chỉ định & kết quả', icon: FlaskConical }, { value: 'prescriptions', label: 'Đơn thuốc', icon: Pill }].map(item => <button key={item.value} type="button" role="tab" id={`health-tab-${item.value}`} aria-controls="health-detail-panel" aria-selected={tab === item.value} onClick={() => setTab(item.value)}><item.icon size={16} />{item.label}</button>)}</div>
      <div id="health-detail-panel" role="tabpanel" aria-labelledby={`health-tab-${tab}`} className="ph-detail-content">
        {tab === 'summary' && <>
          <PatientEncounterPretermReport request={auth.request} encounterId={record.id} />
          <section><h3><Stethoscope size={18} /> Chẩn đoán</h3>{record.diagnoses?.length ? record.diagnoses.map(d => <div className="ph-diagnosis" key={d.id}><strong>{d.description}</strong><span>Mã chẩn đoán: {d.code}</span></div>) : <p className="ph-muted">Bác sĩ chưa ghi nhận chẩn đoán.</p>}</section>
          {record.clinicalSummary && <section><h3><FileText size={18} /> Tóm tắt khám</h3><p className="ph-preserve">{record.clinicalSummary}</p></section>}
          <section><h3><HeartPulse size={18} /> Sinh hiệu gần nhất</h3>{vital ? <><div className="ph-vitals">{[
            ['Huyết áp', vital.systolic != null && vital.diastolic != null ? `${vital.systolic}/${vital.diastolic} mmHg` : '—'],
            ['Nhịp tim', vital.heartRate != null ? `${vital.heartRate} lần/phút` : '—'], ['Nhiệt độ', vital.temperature != null ? `${vital.temperature} °C` : '—'],
            ['Cân nặng', vital.weight != null ? `${vital.weight} kg` : '—'], ['Chiều cao', vital.height != null ? `${vital.height} cm` : '—'],
          ].map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}</div><small className="ph-muted">Ghi nhận lúc {healthDateTime(vital.recordedAt)}</small></> : <p className="ph-muted">Chưa ghi nhận sinh hiệu.</p>}</section>
          <section><h3><FileText size={18} /> Ghi chép khám bệnh</h3>{record.notes?.length ? record.notes.map(note => <div className="ph-note" key={note.id}><small>{healthDateTime(note.createdAt)}{doctorNames[note.authorId || ''] ? ` · ${doctorNames[note.authorId || '']}` : ''}</small><p className="ph-preserve">{note.content || note.text}</p></div>) : <p className="ph-muted">Chưa có ghi chép khám bệnh.</p>}</section>
        </>}
        {tab === 'results' && <section><h3><FlaskConical size={18} /> Chỉ định cận lâm sàng</h3>{record.orders?.length ? record.orders.map(order => {
          const result = order.structuredResult;
          const conclusion = result && [result.notes, result.conclusion, result.result, result.summary].filter(value => typeof value === 'string').join('\n');
          return <article className="ph-order" key={order.id}><div><strong>{order.serviceName || order.catalogServiceName || serviceNames[order.catalogServiceId || ''] || 'Chỉ định cận lâm sàng'}</strong><span className={`ph-status ${order.status === 'VERIFIED' ? 'is-complete' : ''}`}>{order.status === 'VERIFIED' ? 'Đã xác nhận kết quả' : order.status === 'RESULT_AVAILABLE' ? 'Đã có kết quả, chờ xác nhận' : order.status === 'CANCELLED' ? 'Đã hủy' : 'Đang thực hiện'}</span></div>{conclusion ? <p className="ph-preserve">{conclusion}</p> : <p className="ph-muted">Chưa có nhận xét bằng văn bản. Xem tệp kết quả đính kèm nếu đã được cung cấp.</p>}{order.verifiedAt && <small>Xác nhận lúc {healthDateTime(order.verifiedAt)}</small>}</article>;
        }) : <p className="ph-muted">Lần khám này chưa có chỉ định cận lâm sàng.</p>}{record.appointmentId && <AppLink className="ph-text-link" href={`/lich-hen/${encodeURIComponent(record.appointmentId)}/ket-qua`}>Mở kết quả đầy đủ và tệp đính kèm <ExternalLink size={15} /></AppLink>}</section>}
        {tab === 'prescriptions' && <section><h3><Pill size={18} /> Đơn thuốc của lần khám</h3>{!prescriptionsAvailable ? <Alert showIcon type="warning" title="Đơn thuốc chưa tải được. Vui lòng đóng hồ sơ và làm mới trang để thử lại." /> : medicines.length ? medicines.map(rx => <article className="ph-prescription" key={rx.id}><header><strong>Đơn ngày {healthDateTime(rx.issuedAt || rx.createdAt)}</strong><span className={`ph-status ${rx.status === 'CANCELLED' ? 'is-cancelled' : 'is-complete'}`}>{rx.status === 'CANCELLED' ? 'Đã hủy' : 'Đã phát hành'}</span></header>{rx.cancelReason && <p>Lý do hủy: {rx.cancelReason}</p>}{rx.items.map(item => <div className="ph-rx-item" key={item.id}><strong>{medicationDisplayName(item)}</strong><p>{item.dose} · {item.frequency}{item.durationDays ? ` · ${item.durationDays} ngày` : ''} · {item.route}</p>{item.instruction && <p className="ph-preserve">{item.instruction}</p>}</div>)}</article>) : <p className="ph-muted">Chưa có đơn thuốc được phát hành cho lần khám này.</p>}<AppLink className="ph-text-link" href="/lich-uong-thuoc">Xem lịch uống thuốc <Pill size={15} /></AppLink></section>}
      </div>
    </>}
  </Drawer></>;
}
