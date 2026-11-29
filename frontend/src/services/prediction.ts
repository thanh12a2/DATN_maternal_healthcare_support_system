import type { Requester } from './catalog';

export interface PredictionFeatureGuide {
  question: string;
  instruction: string;
  inputKind: 'number' | 'select' | 'code';
  unit?: string;
  minimum?: number;
  maximum?: number;
  options?: Array<{ value: number; label: string }>;
  specialValues?: Array<{ value: number; label: string }>;
  sourceUrl?: string;
}

export interface PredictionFeature {
  key: string;
  label: string;
  group: string;
  valueType: 'binary' | 'number';
  encoding: 'training_numeric_code';
  nullable: boolean;
  guide?: PredictionFeatureGuide | null;
}

export interface PredictionModel {
  modelId: string;
  modelSha256: string;
  ready: boolean;
  status: string;
  reason: string | null;
  threshold: number;
  scoreMeaning: 'uncalibrated_model_score';
  note: string;
  features: PredictionFeature[];
}

export interface PretermPrediction {
  predictionId: string;
  modelId: string;
  modelSha256: string;
  score: number;
  threshold: number;
  classification: 'ABOVE_THRESHOLD' | 'BELOW_THRESHOLD';
  scoreMeaning: 'uncalibrated_model_score';
  unknownFeatures: string[];
  note: string;
  createdAt: string;
  report?: PredictionReport;
}

export interface PredictionEffect {
  key: string;
  label: string;
  featureKeys: string[];
  scoreWhenHidden: number;
  delta: number;
  direction: 'increase' | 'decrease' | 'negligible';
}

export interface PredictionReportField {
  key: string;
  label: string;
  value: number | null;
  displayValue: string;
  status: 'missing' | 'not_comparable' | 'needs_verification' | 'outlier' | 'above_median' | 'below_median' | 'at_median';
  reference: { median: number; iqr: number; mean: null; difference?: number; scaledDistance?: number } | null;
  comparisonNote: string;
  reviewHint: string | null;
  effect: PredictionEffect | null;
}

export interface PredictionReport {
  version: string;
  referencePopulation: string;
  referenceMethod: string;
  meanAvailable: boolean;
  explanationMethod: string;
  explanationSourceUrl: string;
  limitations: string[];
  summary: { knownCount: number; totalCount: number; outlierCount: number; aboveMedianCount: number; qualityIssueCount: number };
  fields: PredictionReportField[];
  groupEffects: PredictionEffect[];
  qualityFindings: Array<{ code: string; featureKeys: string[]; message: string }>;
  clinicalObservations: Array<{ featureKeys: string[]; observation: string; review: string; sourceTitle: string; sourceUrl: string }>;
}

const base = '/api/doctors/me/preterm-prediction';

export async function getPredictionModel(request: Requester) {
  const result = await request<{ data: PredictionModel }>(`${base}/model`);
  return result.data;
}

export async function predictPreterm(
  request: Requester,
  modelSha256: string,
  features: Record<string, number | null>,
  signal?: AbortSignal,
) {
  const result = await request<{ data: PretermPrediction }>(`${base}/predict`, {
    method: 'POST', body: JSON.stringify({ modelSha256, features }), signal,
  });
  return result.data;
}
