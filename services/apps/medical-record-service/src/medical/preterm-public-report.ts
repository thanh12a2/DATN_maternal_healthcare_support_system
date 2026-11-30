// A separate response contract: no score, threshold, classification, masked score,
// effect or contribution is ever copied into the patient-facing representation.
export function patientPretermReport(report: any) {
  const count = (value: unknown) =>
    Number.isInteger(value) && Number(value) >= 0 ? Number(value) : 0;
  const text = (value: unknown) => (typeof value === 'string' ? value : '');
  const number = (value: unknown) =>
    typeof value === 'number' && Number.isFinite(value) ? value : null;
  const rows = (value: unknown): any[] => (Array.isArray(value) ? value : []);
  const statuses = new Set([
    'missing',
    'not_comparable',
    'needs_verification',
    'outlier',
    'above_median',
    'below_median',
    'at_median',
  ]);
  return {
    version: 'patient-input-report-v1',
    referencePopulation: text(report?.referencePopulation),
    referenceMethod: text(report?.referenceMethod),
    summary: {
      knownCount: count(report?.summary?.knownCount),
      totalCount: count(report?.summary?.totalCount),
      outlierCount: count(report?.summary?.outlierCount),
      aboveMedianCount: count(report?.summary?.aboveMedianCount),
      qualityIssueCount: count(report?.summary?.qualityIssueCount),
    },
    fields: rows(report?.fields).map((field) => ({
      key: text(field?.key),
      label: text(field?.label),
      value: number(field?.value),
      displayValue: text(field?.displayValue),
      status: statuses.has(field?.status) ? field.status : 'not_comparable',
      reference: field?.reference
        ? {
            median: number(field.reference.median),
            iqr: number(field.reference.iqr),
            difference: number(field.reference.difference),
            scaledDistance: number(field.reference.scaledDistance),
          }
        : null,
      comparisonNote: text(field?.comparisonNote),
      reviewHint: text(field?.reviewHint),
    })),
    qualityFindings: rows(report?.qualityFindings).map((item) => ({
      code: text(item?.code),
      featureKeys: rows(item?.featureKeys).filter(
        (key) => typeof key === 'string',
      ),
      message: text(item?.message),
    })),
    clinicalObservations: rows(report?.clinicalObservations).map((item) => ({
      featureKeys: rows(item?.featureKeys).filter(
        (key) => typeof key === 'string',
      ),
      observation: text(item?.observation),
      review: text(item?.review),
      sourceTitle: text(item?.sourceTitle),
      sourceUrl: text(item?.sourceUrl),
    })),
  };
}
