# Đối chiếu UC-13

- Nhánh `mvp`, HEAD `7de6ba1`; workspace có thay đổi chưa commit. [Hộp thư](../../../../../../frontend/src/shared/components/notifications/NotificationInbox.tsx), [chuông](../../../../../../frontend/src/shared/components/notifications/NotificationBell.tsx), [trang thông báo](../../../../../../frontend/src/modules/patient/pages/PatientNotificationsBillingPage.tsx), [API](../../../../../../services/apps/notification-service/src/notification.controller.ts), [xử lý hộp thư](../../../../../../services/apps/notification-service/src/inbox.service.ts).
- Màn hình hỗ trợ đánh dấu từng mục, đánh dấu tất cả, xóa tất cả có xác nhận và phân trang; không mô tả thao tác xóa từng mục. Mục lịch hẹn hoặc hàng chờ chuyển thai phụ tới `/lich-hen`.
- Chưa kiểm thử trình duyệt trong lần này vì Docker Engine không kết nối được; nội dung dựa trên mã nguồn.
