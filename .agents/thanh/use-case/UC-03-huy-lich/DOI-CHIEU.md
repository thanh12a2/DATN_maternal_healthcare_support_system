# Đối chiếu UC-03 – Hủy lịch khám

Nhánh `mvp`, commit `2144b7a`. Trong tài liệu trước đây, phần hủy được tách từ UC-06 và mang mã tạm UC-54.

- [Chi tiết lịch](../../../../../../frontend/src/modules/receptionist/components/AppointmentDrawer.tsx#L72) hiển thị hộp xác nhận hủy và nút xác nhận. [Thẻ người bệnh](../../../../../../frontend/src/modules/receptionist/components/PatientCard.tsx#L1151) có thêm lối vào hủy đối với lịch `BOOKED`, với câu hỏi xác nhận khác đôi chút.
- [Bàn tiếp đón](../../../../../../frontend/src/modules/receptionist/pages/ReceptionistWorkspacePage.tsx#L608) xử lý lỗi qua `run`, thông báo “Đã hủy lịch hẹn” và tải lại lịch. Lý do hủy cố định được frontend gửi là “Lễ tân hủy lịch theo yêu cầu bệnh nhân”.
- [Frontend gửi yêu cầu](../../../../../../frontend/src/services/receptionDesk.ts#L959) tới `POST /api/appointment/appointments/:id/cancel` với phiên bản lịch và khóa idempotency.
- [Controller](../../../../../../services/apps/appointment-service/src/appointments/appointment.controller.ts#L196) dùng `receptionWork.run`. [Service](../../../../../../services/apps/appointment-service/src/appointments/appointment.service.ts#L1004) chỉ cho phép chuyển từ `BOOKED` hoặc `REASSIGNMENT_REQUIRED` sang `CANCELLED`. [Hàm transition](../../../../../../services/apps/appointment-service/src/appointments/appointment.service.ts#L1282) kiểm tra phiên bản và trả `INVALID_STATE_TRANSITION` nếu không cập nhật được.
- [Đặc tả UC-06 cũ](../../DAC-TA-USE-CASE.md#uc-06) và [hình tuần tự hiện có](../../../output/sequence/4-5-06-doi-huy-lich-kham.svg) gộp dời và hủy. Hình chưa được cập nhật theo bảng tách này.

## Kiểm thử

Đối chiếu trên đây dựa vào mã nguồn tại commit đã nêu. Đã khởi động các dịch vụ Compose sau khi khắc phục RabbitMQ và thử lại migration bác sĩ, giao diện trả HTTP 200 tại localhost:3000. Các dịch vụ sử dụng image có sẵn chưa được xác nhận cùng commit đang đối chiếu. Chưa thực hiện kịch bản thành công, kiểm tra ngoại lệ, xác nhận trạng thái sau thao tác hay thu thập ảnh và request/response trên trình duyệt. Các nội dung này cần được kiểm chứng với image đúng phiên bản và dữ liệu thử riêng.
