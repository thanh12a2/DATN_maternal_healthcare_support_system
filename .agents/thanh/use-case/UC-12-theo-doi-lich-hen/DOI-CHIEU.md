# Đối chiếu UC-12

- Nhánh `mvp`, HEAD `7de6ba1`; workspace có thay đổi chưa commit. [Danh sách và chi tiết lịch](../../../../../../frontend/src/modules/patient/pages/PatientAppointmentsPage.tsx), [phiếu hẹn](../../../../../../frontend/src/shared/components/portal/AppointmentTicketModal.tsx), [API lịch](../../../../../../frontend/src/services/appointment.ts).
- `fetchAppointmentsQueueMap` và `fetchAppointmentQueueInfo` lấy thông tin hàng chờ gắn với lịch; kết quả lỗi được xử lý bằng dữ liệu rỗng hoặc `null`. `QueueTicketBadge` hiển thị số và phòng khi có. Bộ lọc thực tế gồm lịch sắp tới, lịch sử khám, đã hủy và tất cả.
- Màn hình có xử lý sự kiện cập nhật lịch/hàng chờ; không khẳng định thời gian cập nhật tức thời trong mọi trường hợp.
- Chưa chạy kiểm thử trình duyệt trong lần này vì Docker Engine không kết nối được; nội dung dựa trên mã nguồn.
