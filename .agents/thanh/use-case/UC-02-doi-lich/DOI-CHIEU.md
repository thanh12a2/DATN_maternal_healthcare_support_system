# Đối chiếu UC-02 – Dời lịch khám

Nhánh `mvp`, commit `2144b7a`. Trong tài liệu trước đây, phần này thuộc UC-06. Phạm vi bảng này là thay đổi thời gian, có thể đổi đồng thời bác sĩ.

- [Nút trên thẻ lịch và xử lý kết quả](../../../../../../frontend/src/modules/receptionist/components/PatientCard.tsx#L1086) chỉ hiện nút dời lịch cho `BOOKED` và `REASSIGNMENT_REQUIRED`. [Bàn tiếp đón](../../../../../../frontend/src/modules/receptionist/pages/ReceptionistWorkspacePage.tsx#L1060) phát thông báo thành công và thay dữ liệu trên màn hình.
- [Biểu mẫu dời lịch](../../../../../../frontend/src/modules/receptionist/components/RescheduleModal.tsx#L98) khởi tạo thời gian, bác sĩ và lý do, tự chọn giờ khi cần, rồi gửi tại dòng 181. Ngày, bác sĩ, giờ, lý do được khai báo bắt buộc. Ô nhập lý do nằm trong một `div` bên trong `Form.Item`; lựa chọn lý do nhanh gọi `form.setFieldValue`. Việc nhập tự do có cập nhật giá trị gửi hay không cần kiểm chứng trên trình duyệt.
- [Luồng frontend](../../../../../../frontend/src/services/receptionDesk.ts#L1417) tạo slot hold trước khi gọi `POST /api/appointment/appointments/:id/reschedule` và cố giải phóng hold nếu yêu cầu thất bại. Khi ngày giờ và bác sĩ đều giữ nguyên, hàm trả lại lịch mà không gửi yêu cầu thay đổi.
- [Controller](../../../../../../services/apps/appointment-service/src/appointments/appointment.controller.ts#L208) chạy thao tác qua `receptionWork.run`. [Service](../../../../../../services/apps/appointment-service/src/appointments/appointment.service.ts#L1023) kiểm tra hold, trạng thái và phiên bản, lưu thời gian mới, chuyển trạng thái về `BOOKED` và tiêu thụ hold. Hold không hợp lệ có thể trả `INVALID_HOLD_STATE`; xung đột cập nhật trả `VERSION_CONFLICT`.
- [Đặc tả cũ](../../DAC-TA-USE-CASE.md#uc-06) và [hình tuần tự hiện có](../../../output/sequence/4-5-06-doi-huy-lich-kham.svg) cùng gộp dời và hủy. Hình chưa được cập nhật theo bảng tách này.

## Kiểm thử

Đối chiếu trên đây dựa vào mã nguồn tại commit đã nêu. Đã khởi động các dịch vụ Compose sau khi khắc phục RabbitMQ và thử lại migration bác sĩ, giao diện trả HTTP 200 tại localhost:3000. Các dịch vụ sử dụng image có sẵn chưa được xác nhận cùng commit đang đối chiếu. Chưa thực hiện kịch bản thành công, kiểm tra ngoại lệ, xác nhận trạng thái sau thao tác hay thu thập ảnh và request/response trên trình duyệt. Các nội dung này cần được kiểm chứng với image đúng phiên bản và dữ liệu thử riêng.
