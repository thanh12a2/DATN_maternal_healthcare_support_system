import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup } from '@testing-library/react';
import { DoctorPretermPrediction } from './DoctorPretermPrediction';
import type { PredictionModel } from '../../../services/prediction';

// Compact synthetic schema isolates UI behavior; no MAII scores are asserted.
const model: PredictionModel = {
  modelId: 'MAII-v1-NAT2024',
  modelSha256: 'a'.repeat(64),
  ready: true,
  status: 'ready',
  reason: null,
  threshold: 0.4809117019176483,
  scoreMeaning: 'uncalibrated_model_score',
  note: 'Điểm chưa được hiệu chỉnh thành xác suất sinh non.',
  features: [
    {
      key: 'mager',
      label: 'Tuổi mẹ',
      group: 'Thông tin',
      valueType: 'number',
      encoding: 'training_numeric_code',
      nullable: true,
    },
    {
      key: 'feduc',
      label: 'Học vấn cha',
      group: 'Thông tin',
      valueType: 'number',
      encoding: 'training_numeric_code',
      nullable: true,
    },
  ],
};
const prediction = {
  predictionId: 'test-prediction',
  modelId: model.modelId,
  modelSha256: model.modelSha256,
  score: 0.71,
  threshold: model.threshold,
  classification: 'ABOVE_THRESHOLD',
  scoreMeaning: model.scoreMeaning,
  unknownFeatures: ['feduc'],
  note: model.note,
  createdAt: '2026-11-28T01:00:00Z',
};

afterEach(cleanup);

function fillForm() {
  fireEvent.change(screen.getByRole('spinbutton', { name: /Tuổi mẹ/ }), {
    target: { value: '30' },
  });
  fireEvent.click(screen.getByRole('checkbox', { name: 'feduc: Chưa biết' }));
}

describe('doctor preterm prediction', () => {
  it('scrolls to the score summary after calculating', async () => {
    const previous = HTMLElement.prototype.scrollIntoView;
    const targets: HTMLElement[] = [];
    HTMLElement.prototype.scrollIntoView = function () { targets.push(this); };
    try {
      const request = vi.fn().mockResolvedValueOnce({ data: model }).mockResolvedValueOnce({ data: prediction });
      render(<DoctorPretermPrediction request={request} />);
      await screen.findByRole('spinbutton', { name: /Tuổi mẹ/ });
      fillForm();
      fireEvent.click(screen.getByRole('button', { name: /Tính dự đoán/ }));
      await screen.findByText('0.7100');
      await waitFor(() => expect(targets.at(-1)).toHaveClass('preterm-score-visual'));
    } finally {
      HTMLElement.prototype.scrollIntoView = previous;
    }
  });

  it('restores saved encounter inputs and submits through the encounter persistence callback', async () => {
    const request = vi.fn().mockResolvedValue({ data: model });
    const save = vi.fn().mockResolvedValue(prediction);
    render(<DoctorPretermPrediction request={request} initialValues={{ mager: 38, feduc: null }} runPrediction={save} />);
    expect(await screen.findByRole('spinbutton', { name: /Tuổi mẹ/ })).toHaveValue('38');
    expect(screen.getByRole('checkbox', { name: 'feduc: Chưa biết' })).toBeChecked();
    fireEvent.click(screen.getByRole('button', { name: /Tính dự đoán/ }));
    expect(await screen.findByText('0.7100')).toBeInTheDocument();
    expect(save).toHaveBeenCalledWith(model.modelSha256, { mager: 38, feduc: null }, expect.any(AbortSignal));
    expect(request).toHaveBeenCalledTimes(1);
  });

  it('shows the interview question and field-specific instructions', async () => {
    const guidedModel: PredictionModel = {
      ...model,
      features: [
        {
          ...model.features[0],
          guide: {
            question: 'Chị bao nhiêu tuổi tại thời điểm cuộc sinh?',
            instruction: 'Nhập tuổi tròn, không nhập năm sinh.',
            inputKind: 'number',
            unit: 'tuổi',
            minimum: 12,
            maximum: 50,
          },
        },
      ],
    };
    render(
      <DoctorPretermPrediction
        request={vi.fn().mockResolvedValue({ data: guidedModel })}
      />,
    );
    expect(
      await screen.findByText(/Gợi ý hỏi:.*Chị bao nhiêu tuổi/),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByLabelText('Cách nhập Tuổi mẹ'));
    expect(
      screen.getByText('Nhập tuổi tròn, không nhập năm sinh.'),
    ).toBeVisible();
    fireEvent.click(screen.getByText('Hướng dẫn hỏi bệnh và nhập dữ liệu'));
    expect(
      screen.getByText(/“Không” là câu trả lời đã xác nhận/),
    ).toBeVisible();
  });

  it('increments and decrements exactly once, supports arrow keys and never submits when stepping', async () => {
    const request = vi.fn().mockResolvedValue({ data: model });
    render(<DoctorPretermPrediction request={request} />);
    const input = await screen.findByRole('spinbutton', { name: /Tuổi mẹ/ });
    fireEvent.change(input, { target: { value: '30' } });
    fireEvent.click(screen.getByRole('button', { name: 'Tăng Tuổi mẹ' }));
    expect(input).toHaveValue('31');
    fireEvent.click(screen.getByRole('button', { name: 'Giảm Tuổi mẹ' }));
    expect(input).toHaveValue('30');
    fireEvent.keyDown(input, { key: 'ArrowDown' });
    expect(input).toHaveValue('29');
    fireEvent.keyDown(input, { key: 'ArrowUp' });
    expect(input).toHaveValue('30');
    expect(request).toHaveBeenCalledTimes(1);
  });

  it('handles an empty count and enforces lower and upper bounds', async () => {
    const countModel: PredictionModel = {
      ...model,
      features: [
        {
          ...model.features[0],
          label: 'Số lần sinh mổ',
          guide: {
            question: 'Chị đã sinh mổ mấy lần?',
            instruction: 'Không tính lần sinh hiện tại.',
            inputKind: 'number',
            unit: 'lần',
            minimum: 0,
            maximum: 30,
          },
        },
      ],
    };
    render(
      <DoctorPretermPrediction
        request={vi.fn().mockResolvedValue({ data: countModel })}
      />,
    );
    const input = await screen.findByRole('spinbutton', {
      name: /Số lần sinh mổ/,
    });
    const minus = screen.getByRole('button', { name: 'Giảm Số lần sinh mổ' });
    const plus = screen.getByRole('button', { name: 'Tăng Số lần sinh mổ' });
    expect(minus).toBeDisabled();
    fireEvent.click(plus);
    expect(input).toHaveValue('0');
    expect(minus).toBeDisabled();
    fireEvent.keyDown(input, { key: 'ArrowDown' });
    expect(input).toHaveValue('0');
    fireEvent.change(input, { target: { value: '30' } });
    expect(plus).toBeDisabled();
    fireEvent.keyDown(input, { key: 'ArrowUp' });
    expect(input).toHaveValue('30');
    fireEvent.click(screen.getByRole('checkbox', { name: 'mager: Chưa biết' }));
    expect(plus).toBeDisabled();
    expect(minus).toBeDisabled();
  });

  it('rejects fractional and out-of-range numbers without rounding them into a prediction', async () => {
    const guided: PredictionModel = {
      ...model,
      features: [
        {
          ...model.features[0],
          guide: {
            question: 'Tuổi mẹ?',
            instruction: 'Tuổi tròn.',
            inputKind: 'number',
            minimum: 12,
            maximum: 50,
          },
        },
      ],
    };
    const request = vi.fn().mockResolvedValue({ data: guided });
    render(<DoctorPretermPrediction request={request} />);
    const input = await screen.findByRole('spinbutton', { name: /Tuổi mẹ/ });
    fireEvent.change(input, { target: { value: '30.5' } });
    expect(
      await screen.findByText('Nhập số nguyên, không nhập số thập phân.'),
    ).toBeInTheDocument();
    fireEvent.change(input, { target: { value: '51' } });
    expect(
      await screen.findByText('Nhập giá trị từ 12 đến 50.'),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Tính dự đoán/ }));
    expect(request).toHaveBeenCalledTimes(1);
  });

  it('uses named choices for education and sends the exact code', async () => {
    const choiceModel: PredictionModel = {
      ...model,
      features: [
        {
          ...model.features[1],
          guide: {
            question: 'Bậc học cao nhất của cha?',
            instruction: 'Chọn bậc đã hoàn thành.',
            inputKind: 'select',
            options: [
              { value: 6, label: 'Cử nhân' },
              { value: 7, label: 'Thạc sĩ' },
            ],
          },
        },
      ],
    };
    const request = vi
      .fn()
      .mockResolvedValueOnce({ data: choiceModel })
      .mockResolvedValueOnce({ data: prediction });
    render(<DoctorPretermPrediction request={request} />);
    const choices = await screen.findByRole('group', { name: 'Học vấn cha' });
    expect(
      screen.queryByRole('button', { name: /Tăng Học vấn/ }),
    ).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('checkbox', { name: 'Thạc sĩ' }));
    expect(choices).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Tính dự đoán/ }));
    await screen.findByText('0.7100');
    expect(JSON.parse(request.mock.calls[1][1].body).features).toEqual({
      feduc: 7,
    });
  });

  it('uses an explicit non-applicable choice without stepping through sentinel codes', async () => {
    const specialModel: PredictionModel = {
      ...model,
      features: [
        {
          ...model.features[0],
          key: 'illb_r',
          label: 'Khoảng cách lần sinh',
          guide: {
            question: 'Lần sinh trước cách mấy tháng?',
            instruction: 'Chọn không áp dụng nếu chưa từng sinh.',
            inputKind: 'number',
            minimum: 0,
            maximum: 300,
            specialValues: [{ value: 888, label: 'Chưa từng sinh con sống' }],
          },
        },
      ],
    };
    const request = vi
      .fn()
      .mockResolvedValueOnce({ data: specialModel })
      .mockResolvedValueOnce({ data: prediction });
    render(<DoctorPretermPrediction request={request} />);
    fireEvent.click(
      await screen.findByRole('checkbox', { name: 'Chưa từng sinh con sống' }),
    );
    expect(
      screen.getByRole('button', { name: 'Tăng Khoảng cách lần sinh' }),
    ).toBeDisabled();
    expect(
      screen.getByRole('button', { name: 'Giảm Khoảng cách lần sinh' }),
    ).toBeDisabled();
    fireEvent.click(screen.getByRole('button', { name: /Tính dự đoán/ }));
    await screen.findByText('0.7100');
    expect(JSON.parse(request.mock.calls[1][1].body).features).toEqual({
      illb_r: 888,
    });
  });

  it('keeps an unverified transformed code as manual input without steppers', async () => {
    const codeModel: PredictionModel = {
      ...model,
      features: [
        {
          ...model.features[0],
          key: 'mar_p',
          label: 'Quan hệ cha con',
          guide: {
            question: 'Hồ sơ có ghi nhận cha con không?',
            instruction: 'Không suy ra Có = 1.',
            inputKind: 'code',
          },
        },
      ],
    };
    render(
      <DoctorPretermPrediction
        request={vi.fn().mockResolvedValue({ data: codeModel })}
      />,
    );
    expect(await screen.findByText('Cần mã từ hồ sơ')).toBeInTheDocument();
    expect(
      screen.getByRole('textbox', { name: /Quan hệ cha con/ }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: /Tăng Quan hệ cha con/ }),
    ).not.toBeInTheDocument();
  });

  it('maps a yes/no choice to the exact training code and keeps unknown as null', async () => {
    const withBinary: PredictionModel = {
      ...model,
      features: [
        ...model.features,
        {
          key: 'rf_ppterm',
          label: 'Tiền sử sinh non',
          group: 'Bệnh lý',
          valueType: 'binary',
          encoding: 'training_numeric_code',
          nullable: true,
        },
      ],
    };
    const request = vi
      .fn()
      .mockResolvedValueOnce({ data: withBinary })
      .mockResolvedValueOnce({ data: prediction });
    render(<DoctorPretermPrediction request={request} />);
    await screen.findByRole('spinbutton', { name: /Tuổi mẹ/ });
    fillForm();
    fireEvent.click(screen.getByRole('checkbox', { name: 'Có' }));
    fireEvent.click(screen.getByRole('button', { name: /Tính dự đoán/ }));
    await screen.findByText('0.7100');
    expect(JSON.parse(request.mock.calls[1][1].body).features).toEqual({
      mager: 30,
      feduc: null,
      rf_ppterm: 1,
    });
    fireEvent.click(screen.getByRole('button', { name: 'Chỉnh sửa dữ liệu' }));
    fireEvent.click(
      screen.getByRole('checkbox', { name: 'rf_ppterm: Chưa biết' }),
    );
    expect(screen.getByRole('checkbox', { name: 'Có' })).toBeDisabled();
    expect(screen.queryByText('0.7100')).not.toBeInTheDocument();
  });

  it('keeps checkbox choices exclusive, allows deselecting and resets the checked state', async () => {
    const withBinary: PredictionModel = {
      ...model,
      features: [
        {
          key: 'rf_ppterm',
          label: 'Tiền sử sinh non',
          group: 'Bệnh lý',
          valueType: 'binary',
          encoding: 'training_numeric_code',
          nullable: true,
        },
      ],
    };
    const request = vi.fn().mockResolvedValue({ data: withBinary });
    render(<DoctorPretermPrediction request={request} />);
    const yes = await screen.findByRole('checkbox', { name: 'Có' });
    const no = screen.getByRole('checkbox', { name: 'Không' });
    expect(screen.queryByRole('combobox')).not.toBeInTheDocument();
    fireEvent.click(yes);
    expect(yes).toBeChecked();
    expect(no).not.toBeChecked();
    fireEvent.click(no);
    expect(yes).not.toBeChecked();
    expect(no).toBeChecked();
    fireEvent.click(no);
    expect(no).not.toBeChecked();
    fireEvent.click(yes);
    fireEvent.click(screen.getByRole('button', { name: 'Xóa biểu mẫu' }));
    expect(yes).not.toBeChecked();
    expect(no).not.toBeChecked();
  });

  it('loads a synthetic demo case using the real model version and clears the old result when switching cases', async () => {
    const samples = [
      {
        label: 'Nạp ca mẫu A',
        description: 'Ca giả lập',
        modelSha256: model.modelSha256,
        features: { mager: 30, feduc: 6 },
      },
      {
        label: 'Nạp ca mẫu B',
        description: 'Ca giả lập khác',
        modelSha256: model.modelSha256,
        features: { mager: 35, feduc: null },
      },
    ];
    const request = vi
      .fn()
      .mockResolvedValueOnce({ data: model })
      .mockResolvedValueOnce({ data: prediction });
    render(<DoctorPretermPrediction request={request} demoSamples={samples} />);
    await screen.findByRole('spinbutton', { name: /Tuổi mẹ/ });
    fireEvent.click(screen.getByRole('button', { name: 'Nạp ca mẫu A' }));
    expect(screen.getByRole('spinbutton', { name: /Tuổi mẹ/ })).toHaveValue(
      '30',
    );
    fireEvent.click(screen.getByRole('button', { name: /Tính dự đoán/ }));
    await screen.findByText('0.7100');
    fireEvent.click(screen.getByRole('button', { name: 'Nạp ca mẫu B' }));
    expect(screen.queryByText('0.7100')).not.toBeInTheDocument();
    expect(screen.getByRole('spinbutton', { name: /Tuổi mẹ/ })).toHaveValue(
      '35',
    );
    expect(
      screen.getByRole('checkbox', { name: 'feduc: Chưa biết' }),
    ).toBeChecked();
  });

  it('disables prediction when the model is unavailable', async () => {
    const request = vi
      .fn()
      .mockResolvedValue({
        data: { ...model, ready: false, reason: 'Mô hình chưa được nạp.' },
      });
    render(<DoctorPretermPrediction request={request} />);
    expect(
      await screen.findByText('Mô hình chưa sẵn sàng để dự đoán'),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Tính dự đoán/ })).toBeDisabled();
    expect(screen.getByText('Mô hình chưa được nạp.')).toBeInTheDocument();
    expect(request).toHaveBeenCalledTimes(1);
  });

  it('requires each feature to be entered or explicitly marked unknown', async () => {
    const request = vi.fn().mockResolvedValue({ data: model });
    render(<DoctorPretermPrediction request={request} />);
    fireEvent.click(
      await screen.findByRole('button', { name: /Tính dự đoán/ }),
    );
    expect(
      await screen.findAllByText('Nhập giá trị hoặc chọn Chưa biết.'),
    ).toHaveLength(2);
    expect(request).toHaveBeenCalledTimes(1);
  });

  it('submits the checkpoint version with exact null handling and clears stale results on edits', async () => {
    const request = vi
      .fn()
      .mockResolvedValueOnce({ data: model })
      .mockResolvedValueOnce({ data: prediction });
    render(<DoctorPretermPrediction request={request} />);
    await screen.findByRole('spinbutton', { name: /Tuổi mẹ/ });
    fillForm();
    fireEvent.click(screen.getByRole('button', { name: /Tính dự đoán/ }));
    expect(await screen.findByText('0.7100')).toBeInTheDocument();
    const [path, init] = request.mock.calls[1];
    expect(path).toBe('/api/doctors/me/preterm-prediction/predict');
    expect(JSON.parse(init.body)).toEqual({
      modelSha256: model.modelSha256,
      features: { mager: 30, feduc: null },
    });
    expect(
      screen.getByText('Điểm này không phải tỷ lệ % nguy cơ sinh non.'),
    ).toBeInTheDocument();
    expect(screen.getByText('Điểm đạt / vượt ngưỡng')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Chỉnh sửa dữ liệu' }));
    fireEvent.change(screen.getByRole('spinbutton', { name: /Tuổi mẹ/ }), {
      target: { value: '31' },
    });
    expect(screen.queryByText('0.7100')).not.toBeInTheDocument();
  });

  it('never sends a fully unknown case', async () => {
    const request = vi.fn().mockResolvedValue({ data: model });
    render(<DoctorPretermPrediction request={request} />);
    fireEvent.click(
      await screen.findByRole('checkbox', { name: 'mager: Chưa biết' }),
    );
    fireEvent.click(screen.getByRole('checkbox', { name: 'feduc: Chưa biết' }));
    fireEvent.click(screen.getByRole('button', { name: /Tính dự đoán/ }));
    await screen.findByText(
      'Cần ít nhất một thông tin đã biết để gửi dự đoán.',
    );
    expect(request).toHaveBeenCalledTimes(1);
  });

  it('displays API errors and permits retry', async () => {
    const request = vi
      .fn()
      .mockResolvedValueOnce({ data: model })
      .mockRejectedValueOnce(new Error('Dịch vụ dự đoán chưa sẵn sàng.'))
      .mockResolvedValueOnce({ data: prediction });
    render(<DoctorPretermPrediction request={request} />);
    await screen.findByRole('spinbutton', { name: /Tuổi mẹ/ });
    fillForm();
    fireEvent.click(screen.getByRole('button', { name: /Tính dự đoán/ }));
    await screen.findByText('Dịch vụ dự đoán chưa sẵn sàng.');
    expect(screen.getByRole('spinbutton', { name: /Tuổi mẹ/ })).toHaveValue(
      '30',
    );
    await waitFor(() =>
      expect(
        screen.getByRole('button', { name: /Tính dự đoán/ }),
      ).not.toBeDisabled(),
    );
    fireEvent.click(screen.getByRole('button', { name: /Tính dự đoán/ }));
    await screen.findByText('0.7100');
  });

  it('ignores a response received after the form has been unmounted', async () => {
    let resolvePrediction!: (value: unknown) => void;
    const request = vi
      .fn()
      .mockResolvedValueOnce({ data: model })
      .mockImplementationOnce(
        () =>
          new Promise((resolve) => {
            resolvePrediction = resolve;
          }),
      );
    const view = render(<DoctorPretermPrediction request={request} />);
    await screen.findByRole('spinbutton', { name: /Tuổi mẹ/ });
    fillForm();
    fireEvent.click(screen.getByRole('button', { name: /Tính dự đoán/ }));
    await waitFor(() => expect(request).toHaveBeenCalledTimes(2));
    const signal = request.mock.calls[1][1].signal as AbortSignal;
    view.unmount();
    expect(signal.aborted).toBe(true);
    await act(async () => resolvePrediction({ data: prediction }));
    expect(screen.queryByText('0.7100')).not.toBeInTheDocument();
  });

  it('collapses the form while calculating and reveals the centered result without losing inputs', async () => {
    let resolvePrediction!: (value: unknown) => void;
    const request = vi
      .fn()
      .mockResolvedValueOnce({ data: model })
      .mockImplementationOnce(
        () =>
          new Promise((resolve) => {
            resolvePrediction = resolve;
          }),
      );
    const view = render(<DoctorPretermPrediction request={request} />);
    await screen.findByRole('spinbutton', { name: /Tuổi mẹ/ });
    expect(
      screen.queryByRole('region', { name: 'Kết quả đánh giá' }),
    ).not.toBeInTheDocument();
    fillForm();
    fireEvent.click(screen.getByRole('button', { name: /Tính dự đoán/ }));
    await screen.findByText('Đang tính kết quả đánh giá');
    expect(
      view.container.querySelector('.preterm-form-collapse'),
    ).toHaveAttribute('aria-hidden', 'true');
    expect(
      screen.queryByRole('spinbutton', { name: /Tuổi mẹ/ }),
    ).not.toBeInTheDocument();
    expect(screen.getByText('1 biến đã biết · 1 biến chưa biết')).toBeVisible();
    await act(async () => resolvePrediction({ data: prediction }));
    await screen.findByText('0.7100');
    expect(
      screen.getByRole('heading', { name: 'Kết quả đánh giá' }),
    ).toHaveFocus();
    expect(
      screen.queryByText('Đang tính kết quả đánh giá'),
    ).not.toBeInTheDocument();
    expect(view.container.querySelector('aside.preterm-result')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Chỉnh sửa dữ liệu' }));
    expect(screen.getByRole('spinbutton', { name: /Tuổi mẹ/ })).toHaveValue(
      '30',
    );
    expect(
      screen.getByRole('checkbox', { name: 'feduc: Chưa biết' }),
    ).toBeChecked();
    expect(screen.queryByText('0.7100')).not.toBeInTheDocument();
  });

  it('cancels processing and ignores a late response after returning to the form', async () => {
    let resolvePrediction!: (value: unknown) => void;
    const request = vi
      .fn()
      .mockResolvedValueOnce({ data: model })
      .mockImplementationOnce(
        () =>
          new Promise((resolve) => {
            resolvePrediction = resolve;
          }),
      );
    render(<DoctorPretermPrediction request={request} />);
    await screen.findByRole('spinbutton', { name: /Tuổi mẹ/ });
    fillForm();
    fireEvent.click(screen.getByRole('button', { name: /Tính dự đoán/ }));
    await screen.findByText('Đang tính kết quả đánh giá');
    const signal = request.mock.calls[1][1].signal as AbortSignal;
    fireEvent.click(screen.getByRole('button', { name: 'Hủy và chỉnh sửa' }));
    expect(signal.aborted).toBe(true);
    expect(screen.getByRole('spinbutton', { name: /Tuổi mẹ/ })).toHaveValue(
      '30',
    );
    await act(async () => resolvePrediction({ data: prediction }));
    expect(screen.queryByText('0.7100')).not.toBeInTheDocument();
  });

  it('starts a new assessment by clearing both the result and the previous inputs', async () => {
    const request = vi
      .fn()
      .mockResolvedValueOnce({ data: model })
      .mockResolvedValueOnce({ data: prediction });
    render(<DoctorPretermPrediction request={request} />);
    await screen.findByRole('spinbutton', { name: /Tuổi mẹ/ });
    fillForm();
    fireEvent.click(screen.getByRole('button', { name: /Tính dự đoán/ }));
    await screen.findByText('0.7100');
    fireEvent.click(screen.getByRole('button', { name: 'Đánh giá mới' }));
    expect(screen.getByRole('spinbutton', { name: /Tuổi mẹ/ })).toHaveValue('');
    expect(
      screen.getByRole('checkbox', { name: 'feduc: Chưa biết' }),
    ).not.toBeChecked();
    expect(screen.queryByText('0.7100')).not.toBeInTheDocument();
  });
});
