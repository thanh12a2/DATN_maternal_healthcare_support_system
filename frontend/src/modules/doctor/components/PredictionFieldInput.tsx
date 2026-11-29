import { useEffect, useRef, useState } from 'react';
import { Button, Checkbox, Input } from 'antd';
import { MinusOutlined, PlusOutlined } from '@ant-design/icons';
import type { PredictionFeature } from '../../../services/prediction';
import { predictionFieldError } from './predictionInputs';

interface FieldInputProps {
  field: PredictionFeature;
  value: number | null;
  disabled: boolean;
  invalid: boolean;
  onChange(value: number | null): void;
}

export function PredictionFieldInput({ field, value, disabled, onChange, invalid }: FieldInputProps) {
  const id = `preterm-${field.key}`;
  const guide = field.guide;
  const choices = guide?.options ?? (field.valueType === 'binary'
    ? [{ value: 0, label: 'Không' }, { value: 1, label: 'Có' }] : undefined);
  const shared = { id, disabled, 'aria-describedby': `${id}-question ${id}-help`, 'aria-invalid': invalid };

  if (choices) return <div id={id} className={`preterm-checkbox-options${choices.length > 4 ? ' has-many' : ''}${invalid ? ' is-invalid' : ''}`}
    role="group" aria-label={field.label} aria-describedby={shared['aria-describedby']} aria-invalid={invalid}>
    {choices.map((option) => <Checkbox key={option.value} id={`${id}-choice-${option.value}`}
      checked={value === option.value} disabled={disabled}
      onChange={(event) => onChange(event.target.checked ? option.value : null)}>
      {option.label}
    </Checkbox>)}
  </div>;

  // A category code is not a quantity: increment/decrement would create invalid
  // or misinterpreted categories. Unverified mappings stay explicit manual codes.
  if (guide?.inputKind === 'code') return <Input {...shared} value={value === null ? '' : String(value)}
    inputMode="numeric" placeholder="Mã số từ hồ sơ đã chuẩn hóa" status={invalid ? 'error' : undefined}
    onChange={(event) => {
      const raw = event.target.value;
      if (/^\d*$/.test(raw)) onChange(raw === '' ? null : Number(raw));
    }} />;

  return <PredictionNumberInput field={field} value={value} disabled={disabled} onChange={onChange} invalid={invalid} />;
}

function PredictionNumberInput({ field, value, disabled, onChange, invalid }: FieldInputProps) {
  const id = `preterm-${field.key}`;
  const guide = field.guide;
  const minimum = guide?.minimum ?? 0;
  const maximum = guide?.maximum ?? 1_000_000;
  const special = guide?.specialValues?.some((option) => option.value === value) ?? false;
  // Preserve the typed text until it is valid; never let a numeric library
  // clamp/round a patient's input on blur or overwrite a subsequent button click.
  const [draft, setDraft] = useState(value === null || special ? '' : String(value));
  const emitted = useRef(value);
  useEffect(() => {
    if (!Object.is(value, emitted.current)) setDraft(value === null || special ? '' : String(value));
    emitted.current = value;
  }, [value, special]);
  const numericDisabled = disabled || special;
  const invalidValue = !!predictionFieldError(field, value);
  const canDecrease = !numericDisabled && !invalidValue && value !== null && value > minimum;
  const canIncrease = !numericDisabled && !invalidValue && (value === null || value < maximum);
  const step = (direction: -1 | 1) => {
    if (direction === -1 ? !canDecrease : !canIncrease) return;
    const next = value === null ? minimum : value + direction;
    setDraft(String(next));
    emitted.current = next;
    onChange(next);
  };

  return <>
    {guide?.specialValues && <div className="preterm-special-value" role="group" aria-label={`Trạng thái ${field.label}`}>
      {guide.specialValues.map((option) => <Checkbox key={option.value} disabled={disabled}
        checked={value === option.value} onChange={(event) => onChange(event.target.checked ? option.value : null)}>
        {option.label}
      </Checkbox>)}
    </div>}
    <div className="preterm-number-control">
      <Button htmlType="button" aria-label={`Giảm ${field.label}`} disabled={!canDecrease}
        icon={<MinusOutlined />} onClick={() => step(-1)} />
      <Input id={id} disabled={numericDisabled} value={special ? '' : draft} role="spinbutton"
        aria-valuemin={minimum} aria-valuemax={maximum}
        aria-valuenow={value !== null && Number.isFinite(value) && !special ? value : undefined}
        aria-describedby={`${id}-question ${id}-help`} aria-invalid={invalid}
        inputMode="numeric" status={invalid ? 'error' : undefined}
        placeholder={special ? 'Không áp dụng' : 'Nhập số nguyên'}
        onChange={(event) => {
          const raw = event.target.value;
          setDraft(raw);
          const trimmed = raw.trim();
          const next = trimmed === '' ? null : /^-?\d+(?:[.,]\d+)?$/.test(trimmed)
            ? Number(trimmed.replace(',', '.')) : Number.NaN;
          emitted.current = next;
          onChange(next);
        }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
            event.preventDefault();
            step(event.key === 'ArrowUp' ? 1 : -1);
          }
        }} />
      <Button htmlType="button" aria-label={`Tăng ${field.label}`} disabled={!canIncrease}
        icon={<PlusOutlined />} onClick={() => step(1)} />
    </div>
    {guide?.unit && <span className="preterm-input-unit">Đơn vị: {guide.unit}</span>}
  </>;
}
