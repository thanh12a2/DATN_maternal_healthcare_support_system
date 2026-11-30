import { useState } from 'react';
import { Alert, Button, Space, Typography } from 'antd';
import type { Requester } from '../../../services/catalog';
import {
  predictEncounterPreterm,
  type EncounterPretermContext,
  type SavedPretermAssessment,
} from '../../../services/prediction';
import { DoctorPretermPrediction } from './DoctorPretermPrediction';
import { PredictionReport } from './PredictionReport';

export function EncounterPretermAssessment({
  request,
  encounterId,
  version,
  context,
  canEdit,
  onSaved,
}: {
  request: Requester;
  encounterId: string;
  version: number;
  context: EncounterPretermContext;
  canEdit: boolean;
  onSaved: (
    assessment: SavedPretermAssessment,
    encounterVersion: number,
  ) => void;
}) {
  const [showForm, setShowForm] = useState(!context.assessment);
  const saved = context.assessment;
  return (
    <section className="preterm-encounter-assessment">
      <Alert
        type="info"
        showIcon
        title="Đánh giá gắn với ca khám"
        description="Khi tính kết quả, dữ liệu và báo cáo sẽ được lưu vào bệnh án. Bệnh nhân chỉ xem thông tin đã thu thập và so sánh tham chiếu; điểm, ngưỡng và đóng góp vào điểm chỉ hiển thị cho bác sĩ."
      />
      {saved && (!showForm || !canEdit || !context.enabled) && (
        <div className="preterm-workspace" style={{ marginTop: 16 }}>
          <Space
            wrap
            align="center"
            style={{
              width: '100%',
              justifyContent: 'space-between',
              marginBottom: 16,
            }}
          >
            <div>
              <Typography.Text type="secondary">
                Đánh giá đã lưu ·{' '}
                {new Date(saved.createdAt).toLocaleString('vi-VN')}
              </Typography.Text>
              <Typography.Title level={4} style={{ margin: '6px 0' }}>
                Điểm mô hình: {saved.prediction.score.toFixed(4)}
              </Typography.Title>
              <Typography.Text type="secondary">
                Điểm mô hình chưa hiệu chuẩn, không thay thế quyết định lâm
                sàng.
              </Typography.Text>
            </div>
            {context.enabled && canEdit && (
              <Button type="primary" onClick={() => setShowForm(true)}>
                Cập nhật đánh giá
              </Button>
            )}
          </Space>
          <PredictionReport result={saved.prediction} />
        </div>
      )}
      {showForm && context.enabled && canEdit && (
        <>
          <div style={{ marginTop: 14 }}>
            {saved && (
              <Button onClick={() => setShowForm(false)}>Xem bản đã lưu</Button>
            )}
          </div>
          <DoctorPretermPrediction
            request={request}
            initialValues={saved?.inputValues}
            runPrediction={async (sha, features, signal) => {
              const result = await predictEncounterPreterm(
                request,
                encounterId,
                version,
                sha,
                features,
                signal,
              );
              onSaved(result.assessment, result.encounterVersion);
              return result.assessment.prediction;
            }}
          />
        </>
      )}
      {!saved && !canEdit && (
        <Alert
          style={{ marginTop: 16 }}
          type="warning"
          title="Bắt đầu ca khám để nhập dữ liệu và thực hiện đánh giá."
        />
      )}
    </section>
  );
}
