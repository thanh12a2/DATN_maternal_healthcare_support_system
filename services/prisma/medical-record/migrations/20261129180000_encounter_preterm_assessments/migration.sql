CREATE TABLE "encounter_preterm_assessments" (
  "id" UUID NOT NULL,
  "encounter_id" UUID NOT NULL,
  "doctor_id" UUID NOT NULL,
  "service_id" UUID NOT NULL,
  "input_values" JSONB NOT NULL,
  "prediction" JSONB NOT NULL,
  "patient_report" JSONB NOT NULL,
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "encounter_preterm_assessments_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "encounter_preterm_assessments_encounter_id_fkey" FOREIGN KEY ("encounter_id") REFERENCES "clinical_encounters"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE INDEX "encounter_preterm_assessments_encounter_id_created_at_idx" ON "encounter_preterm_assessments"("encounter_id", "created_at");
