import { useEffect, useState } from 'react';
import { Alert, Button } from 'antd';
import { ClipboardCheck, FileText } from 'lucide-react';
import type { Requester } from '../../../services/catalog';
import {
  getPatientPretermReport,
  type PatientPretermReport,
} from '../../../services/prediction';
import { healthDateTime } from '../utils/patientHealth';
import '../../../styles/patient-preterm-report.css';

const statuses: Record<string, string> = {
  missing: 'Chưa có thông tin',
  not_comparable: 'Không so sánh số học',
  needs_verification: 'Cần xác minh',
  outlier: 'Cần rà soát',
  above_median: 'Trên trung vị',
  below_median: 'Dưới trung vị',
  at_median: 'Gần trung vị',
};
type SavedPatientReport = {
  id: string;
  createdAt: string;
  report: PatientPretermReport;
};

export function PatientEncounterPretermReport({
  request,
  encounterId,
}: {
  request: Requester;
  encounterId: string;
}) {
  const [saved, setSaved] = useState<SavedPatientReport | null>(null);
  const [error, setError] = useState(false);
  const [retry, reload] = useState(0);
  useEffect(() => {
    let active = true;
    setSaved(null);
    setError(false);
    if (encounterId)
      getPatientPretermReport(request, encounterId)
        .then((value) => {
          if (active) setSaved(value);
        })
        .catch(() => {
          if (active) setError(true);
        });
    return () => {
      active = false;
    };
  }, [request, encounterId, retry]);
  if (error)
    return (
      <Alert
        type="warning"
        showIcon
        title="Chưa tải được báo cáo thông tin theo dõi sinh non của lần khám này."
        action={
          <Button size="small" onClick={() => reload((value) => value + 1)}>
            Thử lại
          </Button>
        }
      />
    );
  if (!saved) return null;
  const report = saved.report;
  const flagged = report.fields.filter((field) =>
    ['outlier', 'needs_verification', 'missing'].includes(field.status),
  );
  const table = (fields: PatientPretermReport['fields']) => (
    <div className="patient-preterm-table">
      <table>
        <thead>
          <tr>
            <th scope="col">Thông tin thu thập</th>
            <th scope="col">Giá trị đã ghi nhận</th>
            <th scope="col">Đối chiếu tham chiếu</th>
          </tr>
        </thead>
        <tbody>
          {fields.map((field) => (
            <tr key={field.key}>
              <th scope="row">{field.label}</th>
              <td>{field.displayValue || 'Chưa ghi nhận'}</td>
              <td>
                <span className={`patient-preterm-status is-${field.status}`}>
                  {statuses[field.status] || 'Đã ghi nhận'}
                </span>
                {field.reference && (
                  <small>
                    Trung vị: {field.reference.median} · IQR:{' '}
                    {field.reference.iqr}
                  </small>
                )}
                <small>{field.comparisonNote}</small>
                {field.reviewHint && <small>{field.reviewHint}</small>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
  return (
    <section
      className="patient-preterm-report"
      aria-label="Báo cáo thông tin hỗ trợ theo dõi sinh non"
    >
      <header>
        <span>
          <ClipboardCheck size={23} />
        </span>
        <div>
          <h3>Thông tin hỗ trợ theo dõi sinh non</h3>
          <p>
            Bác sĩ đã ghi nhận trong ca khám · {healthDateTime(saved.createdAt)}
          </p>
        </div>
      </header>
      <p className="patient-preterm-intro">
        Bản tổng hợp dữ liệu đã thu thập và các thông số cần rà soát trong lần
        khám của bạn.
      </p>
      <div className="patient-preterm-summary">
        <div>
          <strong>
            {report.summary.knownCount}/{report.summary.totalCount}
          </strong>
          <span>Thông tin đã có</span>
        </div>
        <div>
          <strong>{report.summary.outlierCount}</strong>
          <span>Thông số cần rà soát</span>
        </div>
        <div>
          <strong>{report.summary.qualityIssueCount}</strong>
          <span>Lưu ý dữ liệu</span>
        </div>
      </div>
      {report.qualityFindings.length > 0 && (
        <div className="patient-preterm-notes">
          <h4>Các thông tin cần làm rõ</h4>
          <ul>
            {report.qualityFindings.map((finding, index) => (
              <li key={`${finding.code}-${index}`}>{finding.message}</li>
            ))}
          </ul>
        </div>
      )}
      {flagged.length > 0 && (
        <>
          <h4>Thông tin cần theo dõi hoặc bổ sung</h4>
          {table(flagged)}
        </>
      )}
      <details>
        <summary>
          <FileText size={16} /> Xem toàn bộ {report.fields.length} thông tin đã
          thu thập
        </summary>
        {table(report.fields)}
      </details>
      {report.clinicalObservations.length > 0 && (
        <div className="patient-preterm-notes">
          <h4>Ghi chú đối chiếu thông tin</h4>
          {report.clinicalObservations.map((observation, index) => (
            <div key={index}>
              <p>{observation.observation}</p>
              <small>{observation.review}</small>
              {/^https:\/\//.test(observation.sourceUrl) && (
                <a
                  href={observation.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {observation.sourceTitle}
                </a>
              )}
            </div>
          ))}
        </div>
      )}
      <details className="patient-preterm-reference">
        <summary>Thông tin về giá trị tham chiếu</summary>
        <p>{report.referencePopulation}</p>
        <p>{report.referenceMethod}</p>
        <p>
          Giá trị tham chiếu phục vụ rà soát dữ liệu và không phải ngưỡng chẩn
          đoán bệnh.
        </p>
      </details>
    </section>
  );
}
