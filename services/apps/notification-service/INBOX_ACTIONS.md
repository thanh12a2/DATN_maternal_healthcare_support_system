# Inbox bulk actions

All actions require the current authenticated account and return only aggregate counts or success. They never alter another account's inbox.

## Personal inbox (patient and doctor)

- `POST /api/notifications/in-app/read-all` marks visible, non-deleted notifications created through the request time as read; response: `{ "updated": number }`.
- `POST /api/notifications/in-app/delete-all` hides visible notifications created through the request time; response: `{ "deleted": number }`. Notifications are soft-deleted, retaining delivery history and event deduplication. New notifications remain visible. The doctor's existing appointment filter also applies to both actions.

## Reception work inbox

- `POST /api/reception/work/read-all` marks current work notifications as read; response: `{ "success": true }`.
- `POST /api/reception/work/hide-all` hides current work notifications for the current account; response: `{ "success": true }`.
- `POST /api/reception/work/restore-all` restores that account's hidden work notifications; response: `{ "success": true }`.

Reception work remains a shared case, not a personal message. Hiding it does not change its status, ownership, payment or queue. A case or its admission updated after hiding becomes visible again. `GET /api/reception/work` adds `unreadCount`, `hasHidden`, and `items[].isRead`; `availableCount` retains its existing meaning for visible work. Marking all read and hiding all apply across pages, as of the operation time.

The notification and receptionist Prisma migrations must be deployed before starting the updated services.
