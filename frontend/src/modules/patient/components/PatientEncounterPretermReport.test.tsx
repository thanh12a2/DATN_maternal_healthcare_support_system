import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { PatientEncounterPretermReport } from './PatientEncounterPretermReport';

afterEach(cleanup);
const report = {
  summary: { knownCount: 2, totalCount: 2, outlierCount: 1, qualityIssueCount: 0, aboveMedianCount: 1 },
  referencePopulation: 'Quần thể tham chiếu', referenceMethod: 'Trung vị và IQR',
  fields: [{ key: 'age', label: 'Tuổi mẹ', value: 42, displayValue: '42 tuổi', status: 'outlier', reference: { median: 30, iqr: 7 }, comparisonNote: 'Trên trung vị của quần thể', reviewHint: 'Đối chiếu tuổi mẹ', effect: { scoreWhenHidden: 0.613579, delta: 0.123456 } }, { key: 'binary', label: 'Tiền sử đã hỏi', value: 1, displayValue: 'Có', status: 'not_comparable' }],
  qualityFindings: [], clinicalObservations: [{ observation: 'Cần đối chiếu tiền sử', review: 'Hỏi lại bệnh nhân', sourceTitle: 'Tài liệu tham chiếu', sourceUrl: 'https://example.org' }],
  // Even unexpected private properties cannot be rendered by this component.
  score: 0.723456, threshold: 0.481234, classification: 'ABOVE_THRESHOLD', groupEffects: [{ scoreWhenHidden: 0.613579 }],
};
describe('patient encounter preterm report', () => {
  it('displays collected inputs, reference comparisons and observations, with no prediction result', async () => {
    const request = vi.fn().mockResolvedValue({ data: { assessment: { id: 'saved', createdAt: '2026-11-29T04:00:00Z', report, prediction: { score: 0.723456 } } } });
    render(<PatientEncounterPretermReport request={request} encounterId="enc-1" />);
    expect(await screen.findByRole('heading', { name: 'Thông tin hỗ trợ theo dõi sinh non' })).toBeInTheDocument();
    expect(screen.getAllByText('42 tuổi').length).toBeGreaterThan(0);
    expect(screen.getByText('Cần đối chiếu tiền sử')).toBeInTheDocument();
    fireEvent.click(screen.getByText('Xem toàn bộ 2 thông tin đã thu thập'));
    expect(screen.getByText('Tiền sử đã hỏi')).toBeVisible();
    for (const privateText of ['0.723456', '0.481234', '0.613579', '0.123456', 'ABOVE_THRESHOLD', 'Điểm mô hình']) expect(document.body.textContent).not.toContain(privateText);
    expect(request).toHaveBeenCalledWith('/api/medical-records/encounters/enc-1/preterm-assessment');
  });
  it('adds no empty section for an encounter without an assessment', async () => {
    const request = vi.fn().mockResolvedValue({ data: { assessment: null } });
    const { container } = render(<PatientEncounterPretermReport request={request} encounterId="enc-2" />);
    await vi.waitFor(() => expect(request).toHaveBeenCalled());
    expect(container).toBeEmptyDOMElement();
  });
  it('allows retry after a failed report request', async () => {
    const request = vi.fn().mockRejectedValueOnce(new Error('Offline')).mockResolvedValue({ data: { assessment: { id: 'saved', createdAt: '2026-11-29T04:00:00Z', report } } });
    render(<PatientEncounterPretermReport request={request} encounterId="enc-1" />);
    fireEvent.click(await screen.findByRole('button', { name: 'Thử lại' }));
    expect(await screen.findByRole('heading', { name: 'Thông tin hỗ trợ theo dõi sinh non' })).toBeInTheDocument();
  });
});
