import type { PredictionFeature } from '../../../services/prediction';

export function predictionFieldError(field: PredictionFeature, value: number | null): string | undefined {
  if (value === null) return undefined;
  if (!Number.isFinite(value) || !Number.isInteger(value)) return 'Nhập số nguyên, không nhập số thập phân.';
  if (field.valueType === 'binary' && value !== 0 && value !== 1) return 'Chọn một câu trả lời trong danh sách.';
  const guide = field.guide;
  if (guide?.specialValues?.some((option) => option.value === value)) return undefined;
  if (guide?.options && !guide.options.some((option) => option.value === value)) return 'Chọn một mục trong danh sách.';
  const minimum = guide?.minimum ?? 0;
  const maximum = guide?.maximum ?? 1_000_000;
  if (value < minimum || value > maximum) return `Nhập giá trị từ ${minimum} đến ${maximum}${guide?.unit ? ` (${guide.unit})` : ''}.`;
  return undefined;
}
