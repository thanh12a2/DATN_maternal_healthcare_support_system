# Đối chiếu Prisma và cấu trúc PostgreSQL

Phiên bản code `9057d4d`. Cấu trúc vật lý được lấy từ PostgreSQL 16 sau khi chạy toàn bộ migration của từng phân hệ trên database tạm. Hai bộ hình dùng cùng phiên bản nguồn.

Số liệu bên dưới gồm hai bảng `reception_work_signal_outbox` của Appointment và Queue. Hai bảng chỉ còn để giữ bản ghi cũ nên được lược khỏi các hình báo cáo. Số liệu cũng bao gồm tám bảng có khai báo cấu trúc nhưng chưa tìm thấy điểm sử dụng trong luồng đang hoạt động. [Danh sách bảng ngoài phạm vi hình](../DOI-CHIEU-QUAN-HE.md#các-bảng-ngoài-phạm-vi-hình-báo-cáo) [Migration Appointment](../../../../../services/prisma/appointment/migrations/20261109160000_remove_reception_work_signals/migration.sql) · [Migration Queue](../../../../../services/prisma/queue/migrations/20261109160000_remove_reception_work_signals/migration.sql)

| Phân hệ | Prisma model | Bảng SQL | Quan hệ Prisma | FK SQL |
| --- | ---: | ---: | ---: | ---: |
| appointment | 7 | 9 | 2 | 3 |
| audit-log | 1 | 1 | 0 | 0 |
| auth | 7 | 7 | 6 | 6 |
| billing | 9 | 11 | 4 | 5 |
| catalog | 5 | 5 | 3 | 3 |
| consultation | 6 | 8 | 4 | 5 |
| doctor | 12 | 12 | 14 | 14 |
| document | 4 | 4 | 2 | 2 |
| medical-record | 15 | 17 | 10 | 11 |
| notification | 8 | 8 | 3 | 3 |
| patient | 4 | 4 | 2 | 2 |
| prescription | 5 | 5 | 2 | 2 |
| queue | 8 | 10 | 3 | 4 |
| receptionist | 11 | 11 | 4 | 4 |
| reporting | 3 | 3 | 0 | 0 |
| treatment-plan | 5 | 5 | 2 | 2 |

## appointment

[Prisma schema](../../../../../services/prisma/appointment/schema.prisma) · [ERD](4-6-appointment.svg) · [Class diagram](../class/4-4-appointment.svg)

Bảng hiện diện trong migrations: `notification_relay_published`, `notification_relay_settings`.
FK được khai báo trong PostgreSQL và vẽ ở ERD: `notification_relay_published_event_id_fkey`.

| Khóa ngoại | Khai báo PostgreSQL |
| --- | --- |
| `appointment_assignment_history.appointment_assignment_history_appointment_id_fkey` | `FOREIGN KEY (appointment_id) REFERENCES appointments(id) ON UPDATE CASCADE ON DELETE CASCADE` |
| `notification_relay_published.notification_relay_published_event_id_fkey` | `FOREIGN KEY (event_id) REFERENCES appointment_outbox_events(id)` |
| `slot_holds.slot_holds_consumed_by_appointment_id_fkey` | `FOREIGN KEY (consumed_by_appointment_id) REFERENCES appointments(id) ON UPDATE CASCADE ON DELETE SET NULL` |

| Bảng | UNIQUE ngoài PK | Giá trị mặc định |
| --- | --- | --- |
| `appointment_assignment_history` | — | `created_at = CURRENT_TIMESTAMP` |
| `appointment_audit_logs` | — | `created_at = CURRENT_TIMESTAMP` |
| `appointment_idempotency_records` | `scope, key` | `created_at = CURRENT_TIMESTAMP` |
| `appointment_outbox_events` | — | `status = 'PENDING'::character varying`<br>`attempts = 0`<br>`occurred_at = CURRENT_TIMESTAMP` |
| `appointments` | `appointment_code` | `status = 'BOOKED'::"AppointmentStatus"`<br>`currency = 'VND'::bpchar`<br>`reschedule_count = 0`<br>`version = 1`<br>`created_at = CURRENT_TIMESTAMP` |
| `notification_relay_published` | — | `published_at = CURRENT_TIMESTAMP` |
| `notification_relay_settings` | — | `id = 1`<br>`enabled_from = CURRENT_TIMESTAMP` |
| `reception_work_signal_outbox` | — | `id = gen_random_uuid()`<br>`occurred_at = now()`<br>`available_at = now()` |
| `slot_holds` | — | `status = 'ACTIVE'::"SlotHoldStatus"`<br>`created_at = CURRENT_TIMESTAMP` |

## audit-log

[Prisma schema](../../../../../services/prisma/audit-log/schema.prisma) · [ERD](4-6-audit-log.svg) · [Class diagram](../class/4-4-audit-log.svg)

| Khóa ngoại | Khai báo PostgreSQL |
| --- | --- |
| — | — |

| Bảng | UNIQUE ngoài PK | Giá trị mặc định |
| --- | --- | --- |
| `audit_entries` | `event_id` | `changed_fields = ARRAY[]::text[]`<br>`sensitivity = 'STANDARD'::character varying`<br>`ingested_at = CURRENT_TIMESTAMP` |

## auth

[Prisma schema](../../../../../services/prisma/schema.prisma) · [ERD](4-6-auth.svg) · [Class diagram](../class/4-4-auth.svg)

| Khóa ngoại | Khai báo PostgreSQL |
| --- | --- |
| `account_roles.account_roles_account_id_fkey` | `FOREIGN KEY (account_id) REFERENCES accounts(id) ON UPDATE CASCADE ON DELETE CASCADE` |
| `account_roles.account_roles_role_id_fkey` | `FOREIGN KEY (role_id) REFERENCES roles(id) ON UPDATE CASCADE ON DELETE RESTRICT` |
| `auth_sessions.auth_sessions_account_id_fkey` | `FOREIGN KEY (account_id) REFERENCES accounts(id) ON UPDATE CASCADE ON DELETE CASCADE` |
| `credentials.credentials_account_id_fkey` | `FOREIGN KEY (account_id) REFERENCES accounts(id) ON UPDATE CASCADE ON DELETE CASCADE` |
| `email_verification_tokens.email_verification_tokens_account_id_fkey` | `FOREIGN KEY (account_id) REFERENCES accounts(id) ON DELETE CASCADE` |
| `password_reset_tokens.password_reset_tokens_account_id_fkey` | `FOREIGN KEY (account_id) REFERENCES accounts(id) ON UPDATE CASCADE ON DELETE CASCADE` |

| Bảng | UNIQUE ngoài PK | Giá trị mặc định |
| --- | --- | --- |
| `account_roles` | — | — |
| `accounts` | `email` | `id = gen_random_uuid()`<br>`status = 'ACTIVE'::"AccountStatus"`<br>`created_at = CURRENT_TIMESTAMP` |
| `auth_sessions` | `refresh_token_hash` | `id = gen_random_uuid()`<br>`created_at = CURRENT_TIMESTAMP` |
| `credentials` | — | `password_updated_at = CURRENT_TIMESTAMP`<br>`failed_login_count = 0` |
| `email_verification_tokens` | `token_hash` | `created_at = now()` |
| `password_reset_tokens` | `token_hash` | `created_at = CURRENT_TIMESTAMP` |
| `roles` | `code` | `id = gen_random_uuid()` |

## billing

[Prisma schema](../../../../../services/prisma/billing/schema.prisma) · [ERD](4-6-billing.svg) · [Class diagram](../class/4-4-billing.svg)

Bảng hiện diện trong migrations: `notification_relay_published`, `notification_relay_settings`.
FK được khai báo trong PostgreSQL và vẽ ở ERD: `notification_relay_published_event_id_fkey`.

| Khóa ngoại | Khai báo PostgreSQL |
| --- | --- |
| `credit_approvals.credit_approvals_invoice_id_fkey` | `FOREIGN KEY (invoice_id) REFERENCES invoices(id) ON UPDATE CASCADE ON DELETE RESTRICT` |
| `invoice_lines.invoice_lines_invoice_id_fkey` | `FOREIGN KEY (invoice_id) REFERENCES invoices(id) ON UPDATE CASCADE ON DELETE RESTRICT` |
| `notification_relay_published.notification_relay_published_event_id_fkey` | `FOREIGN KEY (event_id) REFERENCES billing_outbox_events(id)` |
| `payment_attempts.payment_attempts_invoice_id_fkey` | `FOREIGN KEY (invoice_id) REFERENCES invoices(id) ON UPDATE CASCADE ON DELETE RESTRICT` |
| `payments.payments_invoice_id_fkey` | `FOREIGN KEY (invoice_id) REFERENCES invoices(id) ON UPDATE CASCADE ON DELETE RESTRICT` |

| Bảng | UNIQUE ngoài PK | Giá trị mặc định |
| --- | --- | --- |
| `billing_audit_logs` | — | `created_at = CURRENT_TIMESTAMP` |
| `billing_idempotency_records` | `scope, key` | `created_at = CURRENT_TIMESTAMP` |
| `billing_outbox_events` | — | `status = 'PENDING'::character varying`<br>`attempts = 0`<br>`occurred_at = CURRENT_TIMESTAMP` |
| `credit_approvals` | — | `status = 'APPROVED'::"CreditApprovalStatus"`<br>`approved_at = CURRENT_TIMESTAMP`<br>`version = 1` |
| `invoice_lines` | `invoice_id, line_no`<br>`source, source_reference_id` | `created_at = CURRENT_TIMESTAMP` |
| `invoices` | `invoice_number`<br>`appointment_id, type` | `status = 'OPEN'::"InvoiceStatus"`<br>`currency = 'VND'::bpchar`<br>`subtotal_minor = 0`<br>`total_minor = 0`<br>`paid_minor = 0`<br>`balance_minor = 0`<br>`version = 1`<br>`created_at = CURRENT_TIMESTAMP` |
| `notification_relay_published` | — | `published_at = CURRENT_TIMESTAMP` |
| `notification_relay_settings` | — | `id = 1`<br>`enabled_from = CURRENT_TIMESTAMP` |
| `payment_attempts` | `txn_ref` | `currency = 'VND'::bpchar`<br>`status = 'PENDING'::"PaymentAttemptStatus"`<br>`created_at = CURRENT_TIMESTAMP` |
| `payments` | `invoice_id`<br>`reference` | `currency = 'VND'::bpchar`<br>`version = 1`<br>`created_at = CURRENT_TIMESTAMP` |
| `reception_work_signal_outbox` | — | `id = gen_random_uuid()`<br>`occurred_at = now()`<br>`available_at = now()` |

## catalog

[Prisma schema](../../../../../services/prisma/catalog/schema.prisma) · [ERD](4-6-catalog.svg) · [Class diagram](../class/4-4-catalog.svg)

| Khóa ngoại | Khai báo PostgreSQL |
| --- | --- |
| `base_prices.base_prices_medical_service_id_fkey` | `FOREIGN KEY (medical_service_id) REFERENCES medical_services(id) ON UPDATE CASCADE ON DELETE CASCADE` |
| `medical_service_tags.medical_service_tags_medical_service_id_fkey` | `FOREIGN KEY (medical_service_id) REFERENCES medical_services(id) ON UPDATE CASCADE ON DELETE CASCADE` |
| `medical_service_tags.medical_service_tags_tag_id_fkey` | `FOREIGN KEY (tag_id) REFERENCES catalog_tags(id) ON UPDATE CASCADE ON DELETE RESTRICT` |

| Bảng | UNIQUE ngoài PK | Giá trị mặc định |
| --- | --- | --- |
| `base_prices` | — | `id = gen_random_uuid()`<br>`currency = 'VND'::bpchar`<br>`status = 'SCHEDULED'::"PriceStatus"`<br>`version = 1`<br>`created_at = CURRENT_TIMESTAMP` |
| `catalog_tags` | `code`<br>`slug` | `id = gen_random_uuid()`<br>`status = 'DRAFT'::"CatalogStatus"`<br>`sort_order = 0`<br>`created_at = CURRENT_TIMESTAMP` |
| `doctor_rank_surcharges` | — | `id = gen_random_uuid()`<br>`currency = 'VND'::bpchar`<br>`status = 'SCHEDULED'::"PriceStatus"`<br>`version = 1`<br>`created_at = CURRENT_TIMESTAMP` |
| `medical_service_tags` | — | `created_at = CURRENT_TIMESTAMP` |
| `medical_services` | `code`<br>`slug` | `id = gen_random_uuid()`<br>`booking_enabled = true`<br>`doctor_rank_selection_policy = 'NOT_REQUIRED'::"DoctorRankSelectionPolicy"`<br>`status = 'DRAFT'::"CatalogStatus"`<br>`version = 1`<br>`created_at = CURRENT_TIMESTAMP`<br>`preterm_prediction_enabled = false` |

## consultation

[Prisma schema](../../../../../services/prisma/consultation/schema.prisma) · [ERD](4-6-consultation.svg) · [Class diagram](../class/4-4-consultation.svg)

Bảng hiện diện trong migrations: `notification_relay_published`, `notification_relay_settings`.
FK được khai báo trong PostgreSQL và vẽ ở ERD: `notification_relay_published_event_id_fkey`.

| Khóa ngoại | Khai báo PostgreSQL |
| --- | --- |
| `consultation_assignments.consultation_assignments_thread_id_fkey` | `FOREIGN KEY (thread_id) REFERENCES consultation_threads(id) ON UPDATE CASCADE ON DELETE CASCADE` |
| `consultation_escalations.consultation_escalations_thread_id_fkey` | `FOREIGN KEY (thread_id) REFERENCES consultation_threads(id) ON UPDATE CASCADE ON DELETE CASCADE` |
| `consultation_messages.consultation_messages_thread_id_fkey` | `FOREIGN KEY (thread_id) REFERENCES consultation_threads(id) ON UPDATE CASCADE ON DELETE CASCADE` |
| `consultation_read_receipts.consultation_read_receipts_thread_id_fkey` | `FOREIGN KEY (thread_id) REFERENCES consultation_threads(id) ON UPDATE CASCADE ON DELETE CASCADE` |
| `notification_relay_published.notification_relay_published_event_id_fkey` | `FOREIGN KEY (event_id) REFERENCES consultation_outbox(id)` |

| Bảng | UNIQUE ngoài PK | Giá trị mặc định |
| --- | --- | --- |
| `consultation_assignments` | — | `status = 'ACTIVE'::"AssignmentStatus"`<br>`assigned_at = CURRENT_TIMESTAMP` |
| `consultation_escalations` | — | `status = 'OPEN'::"EscalationStatus"`<br>`raised_at = CURRENT_TIMESTAMP`<br>`version = 1`<br>`created_at = CURRENT_TIMESTAMP` |
| `consultation_messages` | `thread_id, sequence_no`<br>`thread_id, sender_account_id, client_message_id` | `sent_at = CURRENT_TIMESTAMP` |
| `consultation_outbox` | — | `status = 'PENDING'::character varying`<br>`occurred_at = CURRENT_TIMESTAMP` |
| `consultation_read_receipts` | — | `last_read_sequence = 0`<br>`updated_at = CURRENT_TIMESTAMP` |
| `consultation_threads` | — | `status = 'OPEN'::"ConsultationStatus"`<br>`last_sequence_no = 0`<br>`version = 1`<br>`created_at = CURRENT_TIMESTAMP` |
| `notification_relay_published` | — | `published_at = CURRENT_TIMESTAMP` |
| `notification_relay_settings` | — | `id = 1`<br>`enabled_from = CURRENT_TIMESTAMP` |

## doctor

[Prisma schema](../../../../../services/prisma/doctor/schema.prisma) · [ERD](4-6-doctor.svg) · [Class diagram](../class/4-4-doctor.svg)

| Khóa ngoại | Khai báo PostgreSQL |
| --- | --- |
| `audit_records.audit_records_doctor_id_fkey` | `FOREIGN KEY (doctor_id) REFERENCES doctors(id) ON UPDATE CASCADE ON DELETE SET NULL` |
| `doctor_availabilities.doctor_availabilities_doctor_id_fkey` | `FOREIGN KEY (doctor_id) REFERENCES doctors(id) ON UPDATE CASCADE ON DELETE CASCADE` |
| `doctor_availabilities.doctor_availabilities_room_id_fkey` | `FOREIGN KEY (room_id) REFERENCES clinic_rooms(id) ON UPDATE CASCADE ON DELETE SET NULL` |
| `doctor_leave_requests.doctor_leave_requests_availability_id_fkey` | `FOREIGN KEY (availability_id) REFERENCES doctor_availabilities(id) ON UPDATE CASCADE ON DELETE SET NULL` |
| `doctor_leave_requests.doctor_leave_requests_doctor_id_fkey` | `FOREIGN KEY (doctor_id) REFERENCES doctors(id) ON UPDATE CASCADE ON DELETE CASCADE` |
| `doctor_leave_requests.doctor_leave_requests_schedule_id_fkey` | `FOREIGN KEY (schedule_id) REFERENCES doctor_schedules(id) ON UPDATE CASCADE ON DELETE RESTRICT` |
| `doctor_profiles.doctor_profiles_doctor_id_fkey` | `FOREIGN KEY (doctor_id) REFERENCES doctors(id) ON UPDATE CASCADE ON DELETE CASCADE` |
| `doctor_schedules.doctor_schedules_doctor_id_fkey` | `FOREIGN KEY (doctor_id) REFERENCES doctors(id) ON UPDATE CASCADE ON DELETE CASCADE` |
| `doctor_schedules.doctor_schedules_room_id_fkey` | `FOREIGN KEY (room_id) REFERENCES clinic_rooms(id) ON UPDATE CASCADE ON DELETE SET NULL` |
| `doctor_specialties.doctor_specialties_doctor_id_fkey` | `FOREIGN KEY (doctor_id) REFERENCES doctors(id) ON UPDATE CASCADE ON DELETE CASCADE` |
| `doctor_specialties.doctor_specialties_specialty_id_fkey` | `FOREIGN KEY (specialty_id) REFERENCES specialties(id) ON UPDATE CASCADE ON DELETE RESTRICT` |
| `doctors.doctors_consultation_rank_fkey` | `FOREIGN KEY (consultation_rank) REFERENCES consultation_ranks(code) ON UPDATE CASCADE ON DELETE RESTRICT` |
| `idempotency_records.idempotency_records_doctor_id_fkey` | `FOREIGN KEY (doctor_id) REFERENCES doctors(id) ON UPDATE CASCADE ON DELETE SET NULL` |
| `outbox_events.outbox_events_aggregate_id_fkey` | `FOREIGN KEY (aggregate_id) REFERENCES doctors(id) ON UPDATE CASCADE ON DELETE CASCADE` |

| Bảng | UNIQUE ngoài PK | Giá trị mặc định |
| --- | --- | --- |
| `audit_records` | — | `id = gen_random_uuid()`<br>`created_at = CURRENT_TIMESTAMP` |
| `clinic_rooms` | `code` | `id = gen_random_uuid()`<br>`status = 'ACTIVE'::"RoomStatus"`<br>`created_at = CURRENT_TIMESTAMP`<br>`updated_at = CURRENT_TIMESTAMP` |
| `consultation_ranks` | — | `experience_years_min = 0`<br>`sort_order = 0`<br>`status = 'ACTIVE'::character varying`<br>`created_at = CURRENT_TIMESTAMP`<br>`updated_at = CURRENT_TIMESTAMP` |
| `doctor_availabilities` | — | `id = gen_random_uuid()`<br>`status = 'ACTIVE'::"AvailabilityStatus"`<br>`version = 1`<br>`created_at = CURRENT_TIMESTAMP` |
| `doctor_leave_requests` | `availability_id` | `id = gen_random_uuid()`<br>`status = 'PENDING'::"LeaveRequestStatus"`<br>`version = 1`<br>`created_at = CURRENT_TIMESTAMP`<br>`updated_at = CURRENT_TIMESTAMP` |
| `doctor_profiles` | — | `languages = ARRAY[]::text[]`<br>`created_at = CURRENT_TIMESTAMP` |
| `doctor_schedules` | — | `id = gen_random_uuid()`<br>`slot_duration_minutes = 30`<br>`timezone = 'Asia/Ho_Chi_Minh'::character varying`<br>`status = 'ACTIVE'::"ScheduleStatus"`<br>`version = 1`<br>`created_at = CURRENT_TIMESTAMP` |
| `doctor_specialties` | — | `is_primary = false`<br>`created_at = CURRENT_TIMESTAMP` |
| `doctors` | `account_id`<br>`license_number` | `id = gen_random_uuid()`<br>`status = 'DRAFT'::"DoctorStatus"`<br>`version = 1`<br>`created_at = CURRENT_TIMESTAMP`<br>`consultation_rank = 'BASIC'::"DoctorConsultationRank"` |
| `idempotency_records` | `endpoint, key` | `id = gen_random_uuid()`<br>`created_at = CURRENT_TIMESTAMP` |
| `outbox_events` | — | `id = gen_random_uuid()`<br>`status = 'PENDING'::character varying`<br>`attempts = 0`<br>`occurred_at = CURRENT_TIMESTAMP`<br>`created_at = CURRENT_TIMESTAMP` |
| `specialties` | `code`<br>`slug` | `id = gen_random_uuid()`<br>`status = 'ACTIVE'::"SpecialtyStatus"`<br>`created_at = CURRENT_TIMESTAMP` |

## document

[Prisma schema](../../../../../services/prisma/document/schema.prisma) · [ERD](4-6-document.svg) · [Class diagram](../class/4-4-document.svg)

| Khóa ngoại | Khai báo PostgreSQL |
| --- | --- |
| `document_versions.document_versions_document_id_fkey` | `FOREIGN KEY (document_id) REFERENCES documents(id) ON UPDATE CASCADE ON DELETE CASCADE` |
| `upload_sessions.upload_sessions_document_id_fkey` | `FOREIGN KEY (document_id) REFERENCES documents(id) ON UPDATE CASCADE ON DELETE CASCADE` |

| Bảng | UNIQUE ngoài PK | Giá trị mặc định |
| --- | --- | --- |
| `document_outbox` | — | `status = 'PENDING'::character varying`<br>`occurred_at = CURRENT_TIMESTAMP` |
| `document_versions` | `storage_key`<br>`document_id, version` | `scan_status = 'PENDING'::"ScanStatus"` |
| `documents` | — | `status = 'PENDING_UPLOAD'::"DocumentStatus"`<br>`visibility = 'CLINICAL_TEAM'::character varying`<br>`current_version = 1`<br>`created_at = CURRENT_TIMESTAMP` |
| `upload_sessions` | `idempotency_key` | `status = 'OPEN'::"UploadStatus"`<br>`created_at = CURRENT_TIMESTAMP` |

## medical-record

[Prisma schema](../../../../../services/prisma/medical-record/schema.prisma) · [ERD](4-6-medical-record.svg) · [Class diagram](../class/4-4-medical-record.svg)

Bảng hiện diện trong migrations: `clinical_email_relay_published`, `clinical_email_relay_settings`.
FK được khai báo trong PostgreSQL và vẽ ở ERD: `clinical_file_upload_locks_encounter_id_fkey`.

| Khóa ngoại | Khai báo PostgreSQL |
| --- | --- |
| `clinical_encounters.clinical_encounters_pregnancy_episode_id_fkey` | `FOREIGN KEY (pregnancy_episode_id) REFERENCES pregnancy_episodes(id) ON UPDATE CASCADE ON DELETE SET NULL` |
| `clinical_file_upload_locks.clinical_file_upload_locks_encounter_id_fkey` | `FOREIGN KEY (encounter_id) REFERENCES clinical_encounters(id) ON DELETE RESTRICT` |
| `clinical_notes.clinical_notes_encounter_id_fkey` | `FOREIGN KEY (encounter_id) REFERENCES clinical_encounters(id) ON UPDATE CASCADE ON DELETE CASCADE` |
| `clinical_service_orders.clinical_service_orders_encounter_id_fkey` | `FOREIGN KEY (encounter_id) REFERENCES clinical_encounters(id) ON UPDATE CASCADE ON DELETE CASCADE` |
| `diagnoses.diagnoses_encounter_id_fkey` | `FOREIGN KEY (encounter_id) REFERENCES clinical_encounters(id) ON UPDATE CASCADE ON DELETE CASCADE` |
| `encounter_amendments.encounter_amendments_encounter_id_fkey` | `FOREIGN KEY (encounter_id) REFERENCES clinical_encounters(id) ON UPDATE CASCADE ON DELETE RESTRICT` |
| `encounter_appointment_sync.encounter_appointment_sync_encounter_id_fkey` | `FOREIGN KEY (encounter_id) REFERENCES clinical_encounters(id) ON UPDATE CASCADE ON DELETE CASCADE` |
| `encounter_assignments.encounter_assignments_encounter_id_fkey` | `FOREIGN KEY (encounter_id) REFERENCES clinical_encounters(id) ON UPDATE CASCADE ON DELETE CASCADE` |
| `encounter_preterm_assessments.encounter_preterm_assessments_encounter_id_fkey` | `FOREIGN KEY (encounter_id) REFERENCES clinical_encounters(id) ON UPDATE CASCADE ON DELETE CASCADE` |
| `external_clinical_references.external_clinical_references_encounter_id_fkey` | `FOREIGN KEY (encounter_id) REFERENCES clinical_encounters(id) ON UPDATE CASCADE ON DELETE CASCADE` |
| `vital_signs.vital_signs_encounter_id_fkey` | `FOREIGN KEY (encounter_id) REFERENCES clinical_encounters(id) ON UPDATE CASCADE ON DELETE CASCADE` |

| Bảng | UNIQUE ngoài PK | Giá trị mặc định |
| --- | --- | --- |
| `clinical_email_relay_published` | — | `published_at = now()` |
| `clinical_email_relay_settings` | — | `id = 1`<br>`enabled_from = now()` |
| `clinical_encounters` | `appointment_id` | `state = 'DRAFT'::"EncounterState"`<br>`version = 1`<br>`created_at = CURRENT_TIMESTAMP` |
| `clinical_file_upload_locks` | `token` | `started_at = now()` |
| `clinical_notes` | — | `created_at = CURRENT_TIMESTAMP` |
| `clinical_service_orders` | — | `required_result = true`<br>`billable_snapshot = true`<br>`status = 'ORDERED'::"ServiceOrderStatus"`<br>`version = 1`<br>`created_at = CURRENT_TIMESTAMP` |
| `diagnoses` | — | `created_at = CURRENT_TIMESTAMP` |
| `encounter_amendments` | — | `created_at = CURRENT_TIMESTAMP` |
| `encounter_appointment_sync` | `encounter_id, encounter_version` | `status = 'PENDING'::character varying`<br>`attempts = 0`<br>`next_attempt_at = CURRENT_TIMESTAMP`<br>`created_at = CURRENT_TIMESTAMP` |
| `encounter_assignments` | `encounter_id, staff_id, role, status` | `status = 'ACTIVE'::"AssignmentStatus"`<br>`assigned_at = CURRENT_TIMESTAMP` |
| `encounter_preterm_assessments` | — | `created_at = CURRENT_TIMESTAMP` |
| `external_clinical_references` | `resource_type, resource_id` | `created_at = CURRENT_TIMESTAMP` |
| `medical_audit` | — | `created_at = CURRENT_TIMESTAMP` |
| `medical_idempotency` | `scope, key` | `created_at = CURRENT_TIMESTAMP` |
| `medical_outbox` | — | `status = 'PENDING'::character varying`<br>`occurred_at = CURRENT_TIMESTAMP` |
| `pregnancy_episodes` | — | `status = 'ACTIVE'::"PregnancyEpisodeStatus"`<br>`risk_level = 'UNKNOWN'::"PregnancyRiskLevel"`<br>`version = 1`<br>`created_at = CURRENT_TIMESTAMP` |
| `vital_signs` | — | `recorded_at = CURRENT_TIMESTAMP` |

## notification

[Prisma schema](../../../../../services/prisma/notification/schema.prisma) · [ERD](4-6-notification.svg) · [Class diagram](../class/4-4-notification.svg)

| Khóa ngoại | Khai báo PostgreSQL |
| --- | --- |
| `delivery_attempts.delivery_attempts_notification_id_fkey` | `FOREIGN KEY (notification_id) REFERENCES notifications(id) ON UPDATE CASCADE ON DELETE CASCADE` |
| `mobile_push_jobs.mobile_push_jobs_installation_id_fkey` | `FOREIGN KEY (installation_id) REFERENCES mobile_push_devices(installation_id) ON DELETE CASCADE` |
| `mobile_push_jobs.mobile_push_jobs_notification_id_fkey` | `FOREIGN KEY (notification_id) REFERENCES notifications(id) ON DELETE CASCADE` |

| Bảng | UNIQUE ngoài PK | Giá trị mặc định |
| --- | --- | --- |
| `delivery_attempts` | — | `status = 'PENDING'::"DeliveryStatus"`<br>`attempt = 1`<br>`attempted_at = CURRENT_TIMESTAMP` |
| `mobile_push_devices` | `token` | `active = true`<br>`updated_at = now()` |
| `mobile_push_jobs` | `notification_id, installation_id` | `status = 'PENDING'::character varying`<br>`attempts = 0`<br>`next_attempt_at = now()`<br>`created_at = now()` |
| `notification_consumed_events` | — | `processed_at = CURRENT_TIMESTAMP` |
| `notification_email_jobs` | `event_id, kind` | `id = gen_random_uuid()`<br>`status = 'PENDING'::character varying`<br>`attempts = 0`<br>`next_attempt_at = now()`<br>`created_at = now()` |
| `notification_pending_events` | — | `status = 'PENDING'::character varying`<br>`attempts = 0`<br>`next_attempt_at = CURRENT_TIMESTAMP`<br>`received_at = CURRENT_TIMESTAMP` |
| `notifications` | `source_event_id, recipient_account_id, template_code` | `created_at = CURRENT_TIMESTAMP` |
| `personal_inbox_signal_outbox` | — | `id = gen_random_uuid()`<br>`occurred_at = now()` |

## patient

[Prisma schema](../../../../../services/prisma/patient/schema.prisma) · [ERD](4-6-patient.svg) · [Class diagram](../class/4-4-patient.svg)

| Khóa ngoại | Khai báo PostgreSQL |
| --- | --- |
| `emergency_contacts.emergency_contacts_patient_id_fkey` | `FOREIGN KEY (patient_id) REFERENCES patients(id) ON UPDATE CASCADE ON DELETE CASCADE` |
| `patient_audit_logs.patient_audit_logs_patient_id_fkey` | `FOREIGN KEY (patient_id) REFERENCES patients(id) ON UPDATE CASCADE ON DELETE RESTRICT` |

| Bảng | UNIQUE ngoài PK | Giá trị mặc định |
| --- | --- | --- |
| `emergency_contacts` | — | `id = gen_random_uuid()`<br>`is_primary = false`<br>`created_at = CURRENT_TIMESTAMP`<br>`updated_at = CURRENT_TIMESTAMP`<br>`priority = 1` |
| `idempotency_records` | `actor_id, operation, idempotency_key` | `id = gen_random_uuid()`<br>`created_at = CURRENT_TIMESTAMP` |
| `patient_audit_logs` | — | `id = gen_random_uuid()`<br>`changed_fields = ARRAY[]::text[]`<br>`created_at = CURRENT_TIMESTAMP` |
| `patients` | `auth_account_id`<br>`national_id_lookup_hash` | `id = gen_random_uuid()`<br>`version = 1`<br>`created_at = CURRENT_TIMESTAMP`<br>`updated_at = CURRENT_TIMESTAMP` |

## prescription

[Prisma schema](../../../../../services/prisma/prescription/schema.prisma) · [ERD](4-6-prescription.svg) · [Class diagram](../class/4-4-prescription.svg)

| Khóa ngoại | Khai báo PostgreSQL |
| --- | --- |
| `patient_medication_schedules.patient_medication_schedules_item_fkey` | `FOREIGN KEY (prescription_item_id) REFERENCES prescription_items(id) ON UPDATE CASCADE ON DELETE CASCADE` |
| `prescription_items.prescription_items_prescription_id_fkey` | `FOREIGN KEY (prescription_id) REFERENCES prescriptions(id) ON UPDATE CASCADE ON DELETE CASCADE` |

| Bảng | UNIQUE ngoài PK | Giá trị mặc định |
| --- | --- | --- |
| `medication_catalog` | `code` | `is_active = true`<br>`version = 1`<br>`created_at = CURRENT_TIMESTAMP` |
| `patient_medication_schedules` | `prescription_item_id` | `version = 1`<br>`created_at = CURRENT_TIMESTAMP` |
| `prescription_items` | — | `sort_order = 0` |
| `prescription_outbox` | — | `status = 'PENDING'::character varying`<br>`occurred_at = CURRENT_TIMESTAMP` |
| `prescriptions` | — | `status = 'DRAFT'::"PrescriptionStatus"`<br>`version = 1`<br>`created_at = CURRENT_TIMESTAMP` |

## queue

[Prisma schema](../../../../../services/prisma/queue/schema.prisma) · [ERD](4-6-queue.svg) · [Class diagram](../class/4-4-queue.svg)

Bảng hiện diện trong migrations: `notification_relay_published`, `notification_relay_settings`.
FK được khai báo trong PostgreSQL và vẽ ở ERD: `notification_relay_published_event_id_fkey`.

| Khóa ngoại | Khai báo PostgreSQL |
| --- | --- |
| `call_attempts.call_attempts_ticket_id_fkey` | `FOREIGN KEY (ticket_id) REFERENCES stage_tickets(id) ON UPDATE CASCADE ON DELETE CASCADE` |
| `notification_relay_published.notification_relay_published_event_id_fkey` | `FOREIGN KEY (event_id) REFERENCES queue_outbox(id)` |
| `stage_tickets.stage_tickets_journey_id_fkey` | `FOREIGN KEY (journey_id) REFERENCES queue_journeys(id) ON UPDATE CASCADE ON DELETE CASCADE` |
| `stage_tickets.stage_tickets_stage_id_fkey` | `FOREIGN KEY (stage_id) REFERENCES queue_stages(id) ON UPDATE CASCADE ON DELETE RESTRICT` |

| Bảng | UNIQUE ngoài PK | Giá trị mặc định |
| --- | --- | --- |
| `call_attempts` | `ticket_id, attempt_number` | `called_at = CURRENT_TIMESTAMP` |
| `notification_relay_published` | — | `published_at = CURRENT_TIMESTAMP` |
| `notification_relay_settings` | — | `id = 1`<br>`enabled_from = CURRENT_TIMESTAMP` |
| `queue_audit` | — | `created_at = CURRENT_TIMESTAMP` |
| `queue_idempotency` | `scope, key` | `created_at = CURRENT_TIMESTAMP` |
| `queue_journeys` | `appointment_id` | `late_minutes = 0`<br>`late_demoted = false`<br>`state = 'ACTIVE'::"JourneyState"`<br>`version = 1`<br>`created_at = CURRENT_TIMESTAMP` |
| `queue_outbox` | — | `status = 'PENDING'::character varying`<br>`occurred_at = CURRENT_TIMESTAMP` |
| `queue_stages` | `code` | `active = true`<br>`created_at = CURRENT_TIMESTAMP` |
| `reception_work_signal_outbox` | — | `id = gen_random_uuid()`<br>`occurred_at = now()`<br>`available_at = now()` |
| `stage_tickets` | `source_order_id`<br>`stage_id, business_date, ordinal`<br>`stage_id, business_date, ticket_code` | `state = 'WAITING'::"TicketState"`<br>`base_priority = 'ROUTINE'::"BasePriority"`<br>`late_demotion = false`<br>`call_count = 0`<br>`version = 1`<br>`created_at = CURRENT_TIMESTAMP` |

## receptionist

[Prisma schema](../../../../../services/prisma/receptionist/schema.prisma) · [ERD](4-6-receptionist.svg) · [Class diagram](../class/4-4-receptionist.svg)

| Khóa ngoại | Khai báo PostgreSQL |
| --- | --- |
| `admission_status_history.admission_status_history_admission_id_fkey` | `FOREIGN KEY (admission_id) REFERENCES admissions(id) ON UPDATE CASCADE ON DELETE RESTRICT` |
| `admissions.admissions_reception_case_id_fkey` | `FOREIGN KEY (reception_case_id) REFERENCES reception_cases(id) ON UPDATE CASCADE ON DELETE RESTRICT` |
| `identity_verifications.identity_verifications_reception_case_id_fkey` | `FOREIGN KEY (reception_case_id) REFERENCES reception_cases(id) ON UPDATE CASCADE ON DELETE RESTRICT` |
| `receptionist_profiles.receptionist_profiles_receptionist_id_fkey` | `FOREIGN KEY (receptionist_id) REFERENCES receptionists(id) ON UPDATE CASCADE ON DELETE RESTRICT` |

| Bảng | UNIQUE ngoài PK | Giá trị mặc định |
| --- | --- | --- |
| `admission_status_history` | — | `id = gen_random_uuid()`<br>`occurred_at = CURRENT_TIMESTAMP` |
| `admissions` | `reception_case_id` | `id = gen_random_uuid()`<br>`status = 'IN_PROGRESS'::"AdmissionStatus"`<br>`current_step = 'VALIDATE_APPOINTMENT'::"AdmissionStep"`<br>`retry_count = 0`<br>`version = 1`<br>`created_at = CURRENT_TIMESTAMP`<br>`updated_at = CURRENT_TIMESTAMP` |
| `identity_verifications` | — | `id = gen_random_uuid()`<br>`verified_fields = ARRAY[]::text[]`<br>`performed_at = CURRENT_TIMESTAMP` |
| `reception_appointment_operations` | `token` | `started_at = now()` |
| `reception_audit_logs` | — | `id = gen_random_uuid()`<br>`changed_fields = ARRAY[]::text[]`<br>`created_at = CURRENT_TIMESTAMP` |
| `reception_cases` | — | `id = gen_random_uuid()`<br>`type = 'SCHEDULED'::"ReceptionCaseType"`<br>`status = 'OPEN'::"ReceptionCaseStatus"`<br>`version = 1`<br>`created_at = CURRENT_TIMESTAMP`<br>`updated_at = CURRENT_TIMESTAMP` |
| `reception_idempotency_records` | `actor_id, operation, idempotency_key` | `id = gen_random_uuid()`<br>`created_at = CURRENT_TIMESTAMP` |
| `reception_work_inbox` | — | — |
| `reception_work_signal_outbox` | — | `id = gen_random_uuid()`<br>`occurred_at = now()`<br>`available_at = now()` |
| `receptionist_profiles` | `login_email` | `created_at = CURRENT_TIMESTAMP`<br>`updated_at = CURRENT_TIMESTAMP` |
| `receptionists` | `account_id`<br>`employee_code` | `id = gen_random_uuid()`<br>`status = 'DRAFT'::"ReceptionistStatus"`<br>`version = 1`<br>`created_at = CURRENT_TIMESTAMP`<br>`updated_at = CURRENT_TIMESTAMP` |

## reporting

[Prisma schema](../../../../../services/prisma/reporting/schema.prisma) · [ERD](4-6-reporting.svg) · [Class diagram](../class/4-4-reporting.svg)

| Khóa ngoại | Khai báo PostgreSQL |
| --- | --- |
| — | — |

| Bảng | UNIQUE ngoài PK | Giá trị mặc định |
| --- | --- | --- |
| `daily_metrics` | `business_date, report_type, dimension_key` | `version = 1` |
| `report_export_jobs` | — | `status = 'QUEUED'::"ExportStatus"`<br>`created_at = CURRENT_TIMESTAMP` |
| `reporting_consumed_events` | — | `processed_at = CURRENT_TIMESTAMP` |

## treatment-plan

[Prisma schema](../../../../../services/prisma/treatment-plan/schema.prisma) · [ERD](4-6-treatment-plan.svg) · [Class diagram](../class/4-4-treatment-plan.svg)

| Khóa ngoại | Khai báo PostgreSQL |
| --- | --- |
| `treatment_plan_items.treatment_plan_items_plan_id_fkey` | `FOREIGN KEY (plan_id) REFERENCES treatment_plans(id) ON UPDATE CASCADE ON DELETE CASCADE` |
| `treatment_plan_versions.treatment_plan_versions_plan_id_fkey` | `FOREIGN KEY (plan_id) REFERENCES treatment_plans(id) ON UPDATE CASCADE ON DELETE CASCADE` |

| Bảng | UNIQUE ngoài PK | Giá trị mặc định |
| --- | --- | --- |
| `treatment_plan_items` | — | `status = 'PENDING'::"TreatmentPlanItemStatus"`<br>`sort_order = 0` |
| `treatment_plan_outbox` | — | `status = 'PENDING'::character varying`<br>`occurred_at = CURRENT_TIMESTAMP` |
| `treatment_plan_templates` | — | `sort_order = 0`<br>`is_active = true`<br>`created_at = CURRENT_TIMESTAMP` |
| `treatment_plan_versions` | `plan_id, version` | `created_at = CURRENT_TIMESTAMP` |
| `treatment_plans` | — | `status = 'DRAFT'::"TreatmentPlanStatus"`<br>`version = 1`<br>`created_at = CURRENT_TIMESTAMP` |
