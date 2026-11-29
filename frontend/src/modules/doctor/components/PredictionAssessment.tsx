import { useEffect, useRef, type CSSProperties, type RefObject } from 'react';
import { Button } from 'antd';
import {
  CheckCircleOutlined,
  EditOutlined,
  ExperimentOutlined,
  InfoCircleOutlined,
  ReloadOutlined,
} from '@ant-design/icons';
import type {
  PredictionModel,
  PretermPrediction,
} from '../../../services/prediction';
import { PredictionReport } from './PredictionReport';

export function PredictionAssessment({
  model,
  result,
  busy,
  stageRef,
  onEdit,
  onReset,
}: {
  model: PredictionModel;
  result: PretermPrediction | null;
  busy: boolean;
  stageRef: RefObject<HTMLElement | null>;
  onEdit(): void;
  onReset(): void;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (result && !busy) heading.current?.focus({ preventScroll: true });
  }, [result, busy]);

  if (!busy && !result) return null;
  const above = result?.classification === 'ABOVE_THRESHOLD';
  const circumference = 2 * Math.PI * 100;
  const thresholdAngle =
    (result?.threshold ?? model.threshold) * 2 * Math.PI - Math.PI / 2;

  return (
    <section
      ref={stageRef}
      className="preterm-assessment-stage"
      aria-label="Kết quả đánh giá"
      aria-busy={busy}
    >
      {busy ? (
        <div className="preterm-calculating" role="status" aria-live="polite">
          <div className="preterm-calculation-orbit" aria-hidden="true">
            <span className="preterm-orbit-ring" />
            <span className="preterm-orbit-ring is-inner" />
            <span className="preterm-orbit-core">
              <ExperimentOutlined />
            </span>
          </div>
          <span className="preterm-assessment-eyebrow">
            MAII-v1 · Đang xử lý
          </span>
          <h2>Đang tính kết quả đánh giá</h2>
          <p>
            Mô hình đang xử lý thông tin đã gửi.
            <br />
            Kết quả sẽ xuất hiện ngay tại đây.
          </p>
          <div className="preterm-loading-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <Button type="text" onClick={onEdit}>
            Hủy và chỉnh sửa
          </Button>
        </div>
      ) : (
        result && (
          <div
            className={`preterm-result${above ? ' is-above' : ''}`}
            aria-live="polite"
          >
            <span className="preterm-assessment-eyebrow">
              <CheckCircleOutlined aria-hidden="true" /> Đã hoàn tất đánh giá
            </span>
            <h2 ref={heading} tabIndex={-1}>
              Kết quả đánh giá
            </h2>
            <p className="preterm-result-subtitle">
              Kết quả từ mô hình {result.modelId}
            </p>
            <span className="preterm-classification">
              {above ? 'Điểm đạt / vượt ngưỡng' : 'Điểm dưới ngưỡng'}
            </span>

            <div className="preterm-score-visual">
              <svg
                viewBox="0 0 240 240"
                aria-hidden="true"
                className="preterm-score-ring"
              >
                <circle
                  className="preterm-score-track"
                  cx="120"
                  cy="120"
                  r="100"
                />
                <circle
                  className="preterm-score-arc"
                  cx="120"
                  cy="120"
                  r="100"
                  transform="rotate(-90 120 120)"
                  strokeDasharray={circumference}
                  style={
                    {
                      '--score-offset': circumference * (1 - result.score),
                    } as CSSProperties
                  }
                />
                <line
                  className="preterm-threshold-tick"
                  x1={120 + 91 * Math.cos(thresholdAngle)}
                  y1={120 + 91 * Math.sin(thresholdAngle)}
                  x2={120 + 109 * Math.cos(thresholdAngle)}
                  y2={120 + 109 * Math.sin(thresholdAngle)}
                />
              </svg>
              <div className="preterm-score-content">
                <span>Điểm mô hình</span>
                <strong className="preterm-score">
                  {result.score.toFixed(4)}
                </strong>
                <span>Thang điểm 0–1</span>
              </div>
            </div>

            <dl className="preterm-result-facts">
              <div>
                <dt>Ngưỡng phân loại</dt>
                <dd>{result.threshold.toFixed(6)}</dd>
              </div>
              <div>
                <dt>Đầu vào chưa biết</dt>
                <dd>
                  {result.unknownFeatures.length}/{model.features.length} biến
                </dd>
              </div>
              <div>
                <dt>Thời điểm đánh giá</dt>
                <dd>
                  {new Intl.DateTimeFormat('vi-VN', {
                    dateStyle: 'short',
                    timeStyle: 'short',
                  }).format(new Date(result.createdAt))}
                </dd>
              </div>
            </dl>
            <div className="preterm-result-interpretation">
              <InfoCircleOutlined aria-hidden="true" />
              <div>
                <strong>Điểm này không phải tỷ lệ % nguy cơ sinh non.</strong>
                <p>{result.note}</p>
              </div>
            </div>
            <div className="preterm-result-actions">
              <Button
                type="primary"
                size="large"
                icon={<EditOutlined aria-hidden="true" />}
                onClick={onEdit}
              >
                Chỉnh sửa dữ liệu
              </Button>
              <Button
                size="large"
                icon={<ReloadOutlined aria-hidden="true" />}
                onClick={onReset}
              >
                Đánh giá mới
              </Button>
            </div>
            <p className="preterm-result-id">
              Mã kết quả: {result.predictionId}
            </p>
            <PredictionReport result={result} />
          </div>
        )
      )}
    </section>
  );
}
