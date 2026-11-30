import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { EncounterPretermAssessment } from './EncounterPretermAssessment';
import type { EncounterPretermContext } from '../../../services/prediction';

vi.mock('./DoctorPretermPrediction', () => ({ DoctorPretermPrediction: ({ runPrediction, initialValues }: any) => <button onClick={() => void runPrediction('a'.repeat(64), initialValues || { age: 30 })}>Form đánh giá</button> }));
vi.mock('./PredictionReport', () => ({ PredictionReport: () => <p>Báo cáo bác sĩ</p> }));
afterEach(cleanup);
const saved = { id: 'saved-1', createdAt: '2026-11-29T04:00:00Z', inputValues: { age: 38 }, prediction: { score: 0.723456 } } as any;
describe('encounter preterm workflow', () => {
  it('opens existing results on return and restores inputs when editing', async () => {
    const request = vi.fn().mockResolvedValue({ data: { assessment: saved, encounterVersion: 5 } });
    const onSaved = vi.fn();
    render(<EncounterPretermAssessment request={request} encounterId="enc-1" version={4} context={{ enabled: true, encounterVersion: 4, assessment: saved }} canEdit onSaved={onSaved} />);
    expect(screen.getByText('Điểm mô hình: 0.7235')).toBeInTheDocument();
    expect(screen.queryByText('Form đánh giá')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Cập nhật đánh giá' }));
    fireEvent.click(screen.getByRole('button', { name: 'Form đánh giá' }));
    await vi.waitFor(() => expect(onSaved).toHaveBeenCalledWith(saved, 5));
    expect(JSON.parse(request.mock.calls[0][1].body)).toEqual({ expectedVersion: 4, modelSha256: 'a'.repeat(64), features: { age: 38 } });
    expect(request.mock.calls[0][0]).toBe('/api/medical-records/encounters/enc-1/preterm-assessment');
  });
  it.each([false, true])('keeps saved results readable after disabling the option (canEdit=%s)', canEdit => {
    render(<EncounterPretermAssessment request={vi.fn()} encounterId="enc-1" version={4} context={{ enabled: false, encounterVersion: 4, assessment: saved }} canEdit={canEdit} onSaved={vi.fn()} />);
    expect(screen.getByText('Điểm mô hình: 0.7235')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Cập nhật đánh giá' })).toBeNull();
    expect(screen.queryByText('Form đánh giá')).toBeNull();
  });
  it('prevents data entry before starting the clinical encounter', () => {
    const context: EncounterPretermContext = { enabled: true, encounterVersion: 4, assessment: null };
    render(<EncounterPretermAssessment request={vi.fn()} encounterId="enc-1" version={4} context={context} canEdit={false} onSaved={vi.fn()} />);
    expect(screen.getByText('Bắt đầu ca khám để nhập dữ liệu và thực hiện đánh giá.')).toBeInTheDocument();
    expect(screen.queryByText('Form đánh giá')).toBeNull();
  });
});
