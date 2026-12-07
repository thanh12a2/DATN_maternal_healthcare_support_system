# Đối chiếu UC-04 – Đổi bác sĩ cho lịch hẹn

Nhánh `mvp`, commit `2144b7a`. Trong tài liệu trước đây thao tác này được đánh dấu UC-55. Thao tác đổi bác sĩ được thực hiện từ màn hình “Dời lịch / Đổi bác sĩ”.

- [Thẻ lịch](../../../../../../frontend/src/modules/receptionist/components/PatientCard.tsx#L1086), [biểu mẫu](../../../../../../frontend/src/modules/receptionist/components/RescheduleModal.tsx#L98) và [xử lý thông báo](../../../../../../frontend/src/modules/receptionist/pages/ReceptionistWorkspacePage.tsx#L1060). Biểu mẫu tự chọn giờ khác nếu giờ cũ không nằm trong danh sách hoặc đã kín. Thông báo khi thành công vẫn ghi “Đã dời lịch khám thành công!”.
- [Frontend chọn nhánh](../../../../../../frontend/src/services/receptionDesk.ts#L1417). Nếu thời gian giữ nguyên và bác sĩ khác, frontend gửi `POST /api/appointment/appointments/:id/reassign`; nếu thời gian thay đổi, frontend thực hiện nhánh dời lịch qua slot hold. Nếu cả bác sĩ và giờ giữ nguyên, frontend trả lại lịch không thay đổi.
- [Controller](../../../../../../services/apps/appointment-service/src/appointments/appointment.controller.ts#L220) chạy qua `receptionWork.run`. [Service](../../../../../../services/apps/appointment-service/src/appointments/appointment.service.ts#L1105) kiểm tra điều kiện bác sĩ, phiên bản và trạng thái, lưu bác sĩ mới, đưa trạng thái về `BOOKED` và ghi lịch sử phân công. Service thử lấy thông tin khả dụng/phòng, nhưng bắt lỗi và tiếp tục nếu lời gọi đó thất bại, do đó bảng không khẳng định backend luôn chặn bác sĩ bận.
- [Biểu mẫu lý do](../../../../../../frontend/src/modules/receptionist/components/RescheduleModal.tsx#L710) khai báo bắt buộc nhưng ô nhập nằm trong `div` bên trong `Form.Item`; lựa chọn nhanh gọi `form.setFieldValue`. Cần kiểm chứng nhập tự do và dữ liệu gửi qua trình duyệt.

## Kiểm thử

Đối chiếu trên đây dựa vào mã nguồn tại commit đã nêu. Đã khởi động các dịch vụ Compose sau khi khắc phục RabbitMQ và thử lại migration bác sĩ, giao diện trả HTTP 200 tại localhost:3000. Các dịch vụ sử dụng image có sẵn chưa được xác nhận cùng commit đang đối chiếu. Chưa thực hiện kịch bản thành công, kiểm tra ngoại lệ, xác nhận trạng thái sau thao tác hay thu thập ảnh và request/response trên trình duyệt. Các nội dung này cần được kiểm chứng với image đúng phiên bản và dữ liệu thử riêng.
