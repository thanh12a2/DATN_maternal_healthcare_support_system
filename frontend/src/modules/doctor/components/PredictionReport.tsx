import { Button } from 'antd';
import { PrinterOutlined } from '@ant-design/icons';
import { useEffect, useRef, type CSSProperties } from 'react';
import type { PredictionReportField, PretermPrediction } from '../../../services/prediction';

const number = (value: number) => new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 3 }).format(value);
const signed = (value: number) => `${value > 0 ? '+' : ''}${value.toFixed(4)}`;
const statusLabels: Record<PredictionReportField['status'], string> = {
  missing: 'Chưa biết',
  not_comparable: 'Không so sánh số học',
  needs_verification: 'Cần xác minh',
  outlier: 'Lệch xa tham chiếu',
  above_median: 'Trên trung vị',
  below_median: 'Dưới trung vị',
  at_median: 'Bằng trung vị',
};

function FieldTable({ fields, numeric = false }: { fields: PredictionReportField[]; numeric?: boolean }) {
  return <div className="preterm-report-table-scroll" tabIndex={0} role="region" aria-label={numeric ? 'Đối chiếu thông số định lượng' : 'Đối chiếu mã và dữ liệu còn lại'}>
    <table className="preterm-report-table">
      <caption>{numeric ? 'Giá trị đã nhập và thống kê TRAIN gắn với checkpoint' : 'Mã phân loại, dữ liệu thiếu và các trường không có tham chiếu phù hợp'}</caption>
      <thead><tr><th scope="col">Thông số</th><th scope="col">Đã ghi nhận</th>{numeric && <><th scope="col">Trung vị / IQR</th><th scope="col">Độ lệch</th></>}<th scope="col">Nhận xét</th><th scope="col">Δ điểm khi ẩn riêng</th></tr></thead>
      <tbody>{fields.map(field => <tr key={field.key} className={field.status === 'outlier' || field.status === 'needs_verification' ? 'is-flagged' : ''}>
        <th scope="row">{field.label}<code>{field.key}</code></th>
        <td>{field.displayValue}</td>
        {numeric && <><td>{field.reference ? `${number(field.reference.median)} / ${number(field.reference.iqr)}` : '—'}</td><td>{field.reference?.scaledDistance !== undefined ? `${number(field.reference.scaledDistance)} × IQR` : '—'}</td></>}
        <td><span className={`preterm-report-status is-${field.status}`}>{statusLabels[field.status]}</span><small>{field.comparisonNote}</small>{field.reviewHint && <small><strong>Cần làm rõ:</strong> {field.reviewHint}</small>}</td>
        <td>{field.effect ? <span className={`preterm-report-delta is-${field.effect.direction}`}>{signed(field.effect.delta)}</span> : 'Chưa ước tính'}</td>
      </tr>)}</tbody>
    </table>
  </div>;
}

export function PredictionReport({ result }: { result: PretermPrediction }) {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    let closed: HTMLDetailsElement[] = [];
    let printing = false;
    const before = () => {
      if (printing) return;
      printing = true;
      closed = Array.from(root.current?.querySelectorAll('details:not([open])') ?? []);
      closed.forEach(detail => { detail.open = true; });
    };
    const after = () => { closed.forEach(detail => { detail.open = false; }); closed = []; printing = false; };
    window.addEventListener('beforeprint', before);
    window.addEventListener('afterprint', after);
    return () => { after(); window.removeEventListener('beforeprint', before); window.removeEventListener('afterprint', after); };
  }, []);
  const report = result.report;
  if (!report) return <p className="preterm-report-unavailable" role="status">Phản hồi này chưa có báo cáo giải thích. Cần dịch vụ dự đoán hỗ trợ phiên bản báo cáo mới.</p>;
  const numericFields = report.fields.filter(field => field.reference).sort((a, b) => Number(b.status === 'outlier') - Number(a.status === 'outlier') || Math.abs(b.reference?.scaledDistance ?? 0) - Math.abs(a.reference?.scaledDistance ?? 0));
  const otherFields = report.fields.filter(field => !field.reference);
  const maxDelta = Math.max(...report.groupEffects.map(effect => Math.abs(effect.delta)), 1e-6);

  return <section ref={root} className="preterm-report" aria-labelledby="preterm-report-title">
    <header className="preterm-report-heading">
      <div><span className="preterm-assessment-eyebrow">Dữ liệu · Giải thích mô hình · Rà soát chuyên môn</span><h3 id="preterm-report-title">Báo cáo giải thích kết quả</h3><p>Điểm {result.score.toFixed(4)} · Ngưỡng {result.threshold.toFixed(6)} · {new Date(result.createdAt).toLocaleString('vi-VN')}</p></div>
      <Button icon={<PrinterOutlined />} onClick={() => window.print()} className="preterm-report-print">In / Lưu PDF</Button>
    </header>
    <div className="preterm-report-summary">
      <div><strong>{report.summary.knownCount}/{report.summary.totalCount}</strong><span>Thông tin đã biết</span></div>
      <div><strong>{report.summary.outlierCount}</strong><span>Giá trị lệch xa tham chiếu</span></div>
      <div><strong>{report.summary.aboveMedianCount}</strong><span>Giá trị trên trung vị</span></div>
      <div><strong>{report.summary.qualityIssueCount}</strong><span>Vấn đề cần xác minh</span></div>
    </div>

    {report.qualityFindings.length > 0 && <section className="preterm-report-section preterm-report-quality" aria-label="Dữ liệu cần kiểm tra">
      <h4>Kiểm tra dữ liệu trước khi diễn giải</h4><ul>{report.qualityFindings.map((finding, i) => <li key={`${finding.code}-${i}`}>{finding.message}</li>)}</ul>
    </section>}

    <section className="preterm-report-section" aria-labelledby="preterm-impact-title">
      <h4 id="preterm-impact-title">Nhóm thông tin nào làm điểm thay đổi?</h4>
      <p>So sánh với chính mô hình khi tạm ẩn một nhóm thông tin. Δ dương: điểm hiện tại cao hơn điểm khi ẩn; Δ âm: điểm hiện tại thấp hơn. Đây là thay đổi điểm mô hình, không phải thay đổi % nguy cơ.</p>
      <div className="preterm-impact-chart" role="list" aria-label="Độ nhạy của điểm theo nhóm thông tin">
        {report.groupEffects.map(effect => <div key={effect.key} role="listitem" className={`preterm-impact-row is-${effect.direction}`}>
          <div><strong>{effect.label}</strong><small>Điểm khi ẩn: {effect.scoreWhenHidden.toFixed(4)}</small></div>
          <div className="preterm-impact-track" aria-hidden="true"><span style={{ '--effect-width': `${Math.abs(effect.delta) / maxDelta * 50}%` } as CSSProperties} /></div>
          <span className="preterm-report-delta">{signed(effect.delta)}</span>
        </div>)}
      </div>
      <p className="preterm-report-note">Các chênh lệch không cộng lại thành điểm tổng và không chứng minh nguyên nhân. Khi ẩn, mô hình cũng nhận tín hiệu thiếu dữ liệu; nhóm có nhiều mã liên quan được ẩn cùng nhau.</p>
    </section>

    <section className="preterm-report-section" aria-labelledby="preterm-reference-title">
      <h4 id="preterm-reference-title">Thông số nào lệch so với dữ liệu tham chiếu?</h4>
      <p>Tham chiếu: {report.referencePopulation}</p>
      <p className="preterm-report-note">Checkpoint không có số trung bình; báo cáo dùng trung vị. Trên trung vị không đồng nghĩa bất thường hoặc tăng nguy cơ. “Lệch xa” là |giá trị − trung vị| / IQR ≥ 3 để rà soát dữ liệu, không phải ngưỡng lâm sàng.</p>
      <FieldTable fields={numericFields} numeric />
      <p className="preterm-report-note">{report.referenceMethod}</p>
    </section>

    <section className="preterm-report-section" aria-labelledby="preterm-clinical-title">
      <h4 id="preterm-clinical-title">Các yếu tố cần bác sĩ đối chiếu</h4>
      <p>Những lưu ý dưới đây dựa trên thông tin đã khai báo và nguồn y khoa. Chúng độc lập với chiều ảnh hưởng mà mô hình vừa tính, không phải kết luận về nguyên nhân sinh non của bệnh nhân.</p>
      {report.clinicalObservations.length ? <div className="preterm-clinical-observations">{report.clinicalObservations.map((item, i) => <article key={i}><p>{item.observation}</p><p><strong>Cần làm rõ:</strong> {item.review}</p><a href={item.sourceUrl} target="_blank" rel="noreferrer">{item.sourceTitle}</a></article>)}</div> : <p className="preterm-report-note">Chưa có lưu ý nào khớp các quy tắc tham khảo hiện có. Điều này không xác nhận bệnh nhân không có nguy cơ; bác sĩ vẫn cần đánh giá thông tin còn thiếu và các yếu tố ngoài mô hình.</p>}
    </section>

    <details className="preterm-report-section preterm-report-coded"><summary>Xem {otherFields.length} trường phân loại, mã và thông tin còn lại</summary><p>Không dùng mã chủng tộc, học vấn, thanh toán hoặc Có/Không để tính “vượt trung bình”. Mã không áp dụng 888 không được diễn giải thành 888 tháng.</p><FieldTable fields={otherFields} /></details>
    <details className="preterm-report-section preterm-report-method"><summary>Phương pháp và giới hạn báo cáo</summary><p>{report.explanationMethod}</p><a href={report.explanationSourceUrl} target="_blank" rel="noreferrer">Tài liệu phương pháp Feature Ablation</a><ul>{report.limitations.map(text => <li key={text}>{text}</li>)}</ul></details>
    <footer className="preterm-report-footer">Báo cáo v{report.version} · {result.modelId}<br />Mã kết quả: {result.predictionId}<br />Checkpoint: {result.modelSha256}</footer>
  </section>;
}
