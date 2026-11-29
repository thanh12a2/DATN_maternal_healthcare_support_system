import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { PredictionReport as Report, PretermPrediction } from '../../../services/prediction';
import { PredictionReport } from './PredictionReport';

const report: Report = {
  version: '1.0', referencePopulation: 'TRAIN NAT2024 Hoa Kỳ, thai đơn.',
  referenceMethod: 'So với trung vị TRAIN; không phải ngưỡng bệnh lý.', meanAvailable: false,
  explanationMethod: 'Ẩn từng nhóm bằng null rồi chạy lại mô hình.', explanationSourceUrl: 'https://captum.ai/api/feature_ablation.html',
  limitations: ['Chênh lệch không cộng thành điểm tổng.'],
  summary: { knownCount: 2, totalCount: 3, outlierCount: 1, aboveMedianCount: 1, qualityIssueCount: 1 },
  fields: [
    { key: 'priorlive', label: 'Số con còn sống', value: 7, displayValue: '7 người con', status: 'outlier', reference: { median: 1, iqr: 2, mean: null, difference: 6, scaledDistance: 3 }, comparisonNote: 'Thống kê TRAIN.', reviewHint: 'Không tính bé của thai kỳ hiện tại.', effect: { key: 'priorlive', label: 'priorlive', featureKeys: ['priorlive'], scoreWhenHidden: 0.6, delta: 0.1, direction: 'increase' } },
    { key: 'pay_rec', label: 'Thanh toán', value: 9, displayValue: 'Không rõ trong hồ sơ nguồn', status: 'not_comparable', reference: null, comparisonNote: 'Không so sánh mã với trung vị.', reviewHint: null, effect: { key: 'pay_rec', label: 'pay_rec', featureKeys: ['pay_rec'], scoreWhenHidden: 0.75, delta: -0.05, direction: 'decrease' } },
    { key: 'mager', label: 'Tuổi mẹ', value: null, displayValue: 'Chưa biết', status: 'missing', reference: { median: 30, iqr: 9, mean: null }, comparisonNote: 'Thiếu thông tin.', reviewHint: null, effect: null },
  ],
  groupEffects: [
    { key: 'history', label: 'Tiền sử và bệnh lý', featureKeys: ['rf_ppterm'], scoreWhenHidden: 0.5, delta: 0.2, direction: 'increase' },
    { key: 'social', label: 'Thông tin xã hội', featureKeys: ['pay_rec'], scoreWhenHidden: 0.75, delta: -0.05, direction: 'decrease' },
  ],
  qualityFindings: [{ code: 'CONFLICT', featureKeys: ['no_risks', 'rf_ppterm'], message: 'Không có yếu tố nguy cơ nhưng có tiền sử sinh non.' }],
  clinicalObservations: [{ featureKeys: ['rf_ppterm'], observation: 'Ghi nhận tiền sử sinh non.', review: 'Xác minh tuần sinh trước.', sourceTitle: 'CDC — Preterm Birth', sourceUrl: 'https://www.cdc.gov/maternal-infant-health/preterm-birth/' }],
};
const result: PretermPrediction = { predictionId: 'test-report-id', modelId: 'MAII-v1-NAT2024', modelSha256: 'a'.repeat(64), score: 0.7, threshold: 0.48, classification: 'ABOVE_THRESHOLD', scoreMeaning: 'uncalibrated_model_score', unknownFeatures: ['mager'], note: 'Chưa hiệu chỉnh.', createdAt: '2026-11-28T01:00:00Z', report };

afterEach(() => { cleanup(); vi.restoreAllMocks(); });

describe('explanation report', () => {
  it('distinguishes outliers, median comparisons, missing data and clinical review with evidence', () => {
    render(<PredictionReport result={result} />);
    expect(screen.getByRole('heading', { name: 'Báo cáo giải thích kết quả' })).toBeVisible();
    const numeric = screen.getByRole('region', { name: 'Đối chiếu thông số định lượng' });
    expect(within(numeric).getByText('3 × IQR')).toBeVisible();
    expect(within(numeric).getByText('Lệch xa tham chiếu')).toBeVisible();
    const missing = within(numeric).getByText('Tuổi mẹ').closest('tr')!;
    expect(within(missing).getByText('Chưa ước tính')).toBeVisible();
    expect(within(missing).queryByText('+0.0000')).toBeNull();
    expect(screen.getByText(/Checkpoint không có số trung bình/)).toBeVisible();
    expect(screen.getByText(/Không có yếu tố nguy cơ nhưng có tiền sử/)).toBeVisible();
    expect(screen.getByText('Xác minh tuần sinh trước.')).toBeVisible();
    expect(screen.getByRole('link', { name: 'CDC — Preterm Birth' })).toHaveAttribute('href', report.clinicalObservations[0].sourceUrl);
    const chart = screen.getByRole('list', { name: 'Độ nhạy của điểm theo nhóm thông tin' });
    expect(within(chart).getByText('+0.2000')).toBeVisible();
    expect(within(chart).getByText('-0.0500')).toBeVisible();
    fireEvent.click(screen.getByText('Xem 1 trường phân loại, mã và thông tin còn lại'));
    const coded = screen.getByRole('region', { name: 'Đối chiếu mã và dữ liệu còn lại' });
    expect(within(coded).getByText('Không so sánh số học')).toBeVisible();
  });

  it('prints the full report and restores collapsed details afterwards', () => {
    const print = vi.spyOn(window, 'print').mockImplementation(() => {});
    const view = render(<PredictionReport result={result} />);
    fireEvent.click(screen.getByRole('button', { name: /In \/ Lưu PDF/ }));
    expect(print).toHaveBeenCalledOnce();
    window.dispatchEvent(new Event('beforeprint'));
    window.dispatchEvent(new Event('beforeprint'));
    expect(view.container.querySelectorAll('details[open]')).toHaveLength(2);
    window.dispatchEvent(new Event('afterprint'));
    expect(view.container.querySelectorAll('details[open]')).toHaveLength(0);
  });

  it('makes missing explanation explicit instead of manufacturing reasons', () => {
    render(<PredictionReport result={{ ...result, report: undefined }} />);
    expect(screen.getByRole('status')).toHaveTextContent('chưa có báo cáo giải thích');
    expect(screen.queryByText('Ghi nhận tiền sử sinh non.')).toBeNull();
  });
});
