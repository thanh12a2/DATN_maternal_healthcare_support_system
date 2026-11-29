CREATE TABLE "mobile_push_devices" (
  "installation_id" UUID PRIMARY KEY,
  "recipient_account_id" UUID NOT NULL,
  "token" VARCHAR(4096) NOT NULL UNIQUE,
  "platform" VARCHAR(10) NOT NULL,
  "binding_id" UUID NOT NULL,
  "active" BOOLEAN NOT NULL DEFAULT true,
  "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT now()
);
CREATE INDEX "mobile_push_devices_recipient_account_id_active_idx" ON "mobile_push_devices"("recipient_account_id", "active");
CREATE TABLE "mobile_push_jobs" (
  "id" UUID PRIMARY KEY,
  "notification_id" UUID NOT NULL REFERENCES "notifications"("id") ON DELETE CASCADE,
  "installation_id" UUID NOT NULL REFERENCES "mobile_push_devices"("installation_id") ON DELETE CASCADE,
  "binding_id" UUID NOT NULL,
  "status" VARCHAR(20) NOT NULL DEFAULT 'PENDING',
  "attempts" INTEGER NOT NULL DEFAULT 0,
  "next_attempt_at" TIMESTAMPTZ(6) NOT NULL DEFAULT now(),
  "last_error" VARCHAR(100),
  "provider_id" VARCHAR(250),
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT now(),
  CONSTRAINT "mobile_push_jobs_notification_id_installation_id_key" UNIQUE("notification_id", "installation_id")
);
CREATE INDEX "mobile_push_jobs_status_next_attempt_at_idx" ON "mobile_push_jobs"("status", "next_attempt_at");
