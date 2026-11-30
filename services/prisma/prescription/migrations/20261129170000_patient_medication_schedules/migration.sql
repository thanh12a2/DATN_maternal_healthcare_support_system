CREATE TABLE "patient_medication_schedules" (
  "id" UUID NOT NULL,
  "patient_id" UUID NOT NULL,
  "prescription_item_id" UUID NOT NULL,
  "start_date" DATE NOT NULL,
  "end_date" DATE NOT NULL,
  "times" TEXT[] NOT NULL,
  "version" INTEGER NOT NULL DEFAULT 1,
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL,
  CONSTRAINT "patient_medication_schedules_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "patient_medication_schedules_dates_check" CHECK ("end_date" >= "start_date"),
  CONSTRAINT "patient_medication_schedules_times_check" CHECK (cardinality("times") BETWEEN 1 AND 12),
  CONSTRAINT "patient_medication_schedules_item_fkey" FOREIGN KEY ("prescription_item_id") REFERENCES "prescription_items"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE UNIQUE INDEX "patient_medication_schedules_prescription_item_id_key" ON "patient_medication_schedules"("prescription_item_id");
CREATE INDEX "patient_medication_schedules_patient_id_start_date_end_date_idx" ON "patient_medication_schedules"("patient_id", "start_date", "end_date");
