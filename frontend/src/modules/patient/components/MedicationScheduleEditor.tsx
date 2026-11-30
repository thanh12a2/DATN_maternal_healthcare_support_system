import { useEffect, useState, type FormEvent } from 'react';
import { Alert, Button, Modal } from 'antd';
import { Clock3, Plus, Trash2 } from 'lucide-react';
import { useAuthSession } from '../../../app/AuthSessionProvider';
import { savePatientMedicationSchedule, type HealthPrescription, type HealthPrescriptionItem, type MedicationSchedule } from '../../../services/patientHealth';
import { addHealthDays, dailyMedicationCount, healthDate, healthDay, medicationDisplayName } from '../utils/patientHealth';

export function MedicationScheduleEditor({ target, schedule, onClose, onSaved }: {
  target: { item: HealthPrescriptionItem; prescription: HealthPrescription } | null;
  schedule?: MedicationSchedule; onClose: () => void; onSaved: (value: MedicationSchedule) => void;
}) {
  const auth = useAuthSession();
  const [start, setStart] = useState('');
  const [end, setEnd] = useState('');
  const [times, setTimes] = useState<string[]>(['']);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => {
    if (!target) return;
    setStart(schedule?.startDate || healthDay(target.prescription.issuedAt || target.prescription.createdAt));
    setEnd(schedule?.endDate || '');
    setTimes(schedule?.times || Array.from({ length: Math.min(12, Math.max(1, dailyMedicationCount(target.item.frequency) ?? 1)) }, () => ''));
    setError('');
  }, [target, schedule?.version]);
  const duration = target?.item.durationDays;
  const endDate = duration && duration > 0 && start ? addHealthDays(start, duration - 1) : end;
  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!target) return;
    if (new Set(times).size !== times.length) { setError('Các giờ nhắc không được trùng nhau.'); return; }
    const count = dailyMedicationCount(target.item.frequency);
    if (count !== null && count !== times.length) { setError(`Đơn ghi ${count} lần/ngày. Vui lòng chọn đúng ${count} giờ.`); return; }
    setBusy(true); setError('');
    try {
      const saved = await savePatientMedicationSchedule(auth.request, target.item.id, { startDate: start, endDate, times, expectedVersion: schedule?.version ?? 0 });
      onSaved(saved); onClose();
    } catch (reason) { setError(reason instanceof Error ? reason.message : 'Không lưu được giờ nhắc.'); }
    finally { setBusy(false); }
  }
  return <Modal open={Boolean(target)} onCancel={() => { if (!busy) onClose(); }} title={schedule ? 'Chỉnh giờ nhắc dùng thuốc' : 'Đặt giờ nhắc theo đơn thuốc'} centered footer={null} destroyOnHidden>
    {target && <form className="ph-schedule-editor" onSubmit={event => void submit(event)}>
      <div className="ph-editor-medicine"><span><Clock3 size={22} /></span><div><strong>{medicationDisplayName(target.item)}</strong><p>{target.item.dose} · {target.item.frequency} · {target.item.route}</p><p>Đơn ngày {healthDate(target.prescription.issuedAt || target.prescription.createdAt)}</p></div></div>
      {target.item.instruction && <p className="ph-editor-instruction">{target.item.instruction}</p>}
      <p className="ph-muted">Chọn giờ nhắc theo hướng dẫn trong đơn. Giữ nguyên liều và tần suất bác sĩ đã kê.</p>
      {error && <Alert showIcon type="error" title={error} />}
      <div className="ph-editor-dates"><label>Ngày bắt đầu<input required type="date" min={healthDay(target.prescription.issuedAt || target.prescription.createdAt)} value={start} onChange={e => setStart(e.target.value)} /></label><label>Ngày kết thúc<input required type="date" min={start} value={endDate} readOnly={Boolean(duration && duration > 0)} onChange={e => setEnd(e.target.value)} /></label></div>
      <small className="ph-muted">{duration && duration > 0 ? `Liệu trình ${duration} ngày theo đơn; ngày kết thúc được tính từ ngày bắt đầu.` : 'Đơn chưa ghi số ngày dùng. Nhập ngày kết thúc theo hướng dẫn của bác sĩ.'}</small>
      <div className="ph-editor-times"><strong>Giờ nhắc trong ngày <span>· Giờ Việt Nam</span></strong>{times.map((time, index) => <div key={index}><label>Giờ {index + 1}<input type="time" required value={time} onChange={e => setTimes(values => values.map((v, i) => i === index ? e.target.value : v))} /></label><Button aria-label={`Xóa giờ ${index + 1}`} icon={<Trash2 size={15} />} disabled={times.length === 1 || busy} onClick={() => setTimes(values => values.filter((_, i) => i !== index))} /></div>)}<Button type="dashed" icon={<Plus size={16} />} disabled={times.length >= 12 || busy} onClick={() => setTimes(values => [...values, ''])}>Thêm giờ nhắc</Button></div>
      <div className="ph-editor-actions"><Button disabled={busy} onClick={onClose}>Để sau</Button><Button type="primary" htmlType="submit" loading={busy}>Lưu giờ nhắc</Button></div>
    </form>}
  </Modal>;
}
