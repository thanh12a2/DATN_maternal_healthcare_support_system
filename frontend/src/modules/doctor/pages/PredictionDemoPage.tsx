import { Alert } from 'antd';
// Keep the synthetic fixture inside the frontend Docker build context.
import sample from '../data/prediction-demo-sample.json';
import { DoctorPretermPrediction, type PredictionDemoSample } from '../components/DoctorPretermPrediction';
import type { Requester } from '../../../services/catalog';

const samples: PredictionDemoSample[] = [
  { ...sample, label: 'Nạp ca mẫu A', description: 'Dữ liệu tổng hợp từ median của checkpoint.' },
  { ...sample, label: 'Nạp ca mẫu B', description: 'Ca tổng hợp có thay đổi các chỉ báo tiền sử.',
    features: { ...sample.features, no_risks: 0, rf_ppterm: 1, rf_ghype: 1 } },
  { ...sample, label: 'Nạp ca mẫu C', description: 'Ca tổng hợp có giá trị lệch xa và câu trả lời mâu thuẫn để thử báo cáo.',
    features: { ...sample.features, mager: 42, mager9: 7, priorlive: 7, cig_1: 10, x_cig_3: 5,
      x_precare: 7, precare_1st_tri: 0, no_risks: 1, rf_ppterm: 1 } },
];

// This route and its local proxy require an explicit development-only switch.
// The shared worker credential is injected by Vite's server, never by this code.
const request: Requester = async <T,>(path: string, init?: RequestInit): Promise<T> => {
  const prefix = '/api/doctors/me/preterm-prediction/';
  if (!path.startsWith(prefix)) throw new Error('Đường dẫn demo không hợp lệ.');
  const response = await fetch(`/__prediction-demo/${path.slice(prefix.length)}`, {
    ...init, headers: { 'Content-Type': 'application/json' },
  });
  const payload = await response.json();
  if (!response.ok) throw new Error(payload.detail?.message ?? 'Không thể kết nối mô hình demo.');
  return payload as T;
};

export function PredictionDemoPage() {
  return <main className="preterm-demo-page">
    <Alert type="info" showIcon title="Demo tương tác · mô hình MAII-v1 thật"
      description="Nạp ca mẫu A, B hoặc C rồi bấm Tính dự đoán. Ca C minh họa báo cáo với giá trị lệch xa và dữ liệu mâu thuẫn. Tất cả ca mẫu là dữ liệu tổng hợp để thử giao diện." />
    <DoctorPretermPrediction request={request} demoSamples={samples} />
  </main>;
}
