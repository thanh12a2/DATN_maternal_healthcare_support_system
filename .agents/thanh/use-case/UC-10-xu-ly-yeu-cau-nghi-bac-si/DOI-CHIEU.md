# Đối chiếu UC-10 – Quản lý xử lý yêu cầu nghỉ

## Căn cứ

- [Danh sách và thao tác xử lý đơn](../../../../../../frontend/src/modules/clinic-manager/components/DoctorLeaveApprovals.tsx) hỗ trợ duyệt, từ chối, xem lịch sử và hủy duyệt; từ chối và hủy cần lý do tối thiểu ba ký tự.
- [Xử lý doctor-service](../../../../../../services/apps/doctor-service/src/doctors/doctor.service.ts) kiểm tra trạng thái yêu cầu, ca và các lịch hẹn liên quan trước khi duyệt; từ chối duyệt nếu không kiểm tra được lịch hẹn hoặc còn lịch hẹn hợp lệ trùng giờ. Khi duyệt, dịch vụ tạo khoảng không khả dụng; khi hủy quyết định hợp lệ, dịch vụ hủy khoảng tương ứng.
- [Điều khiển doctor-service](../../../../../../services/apps/doctor-service/src/doctors/doctor.controller.ts) cho phép `CLINIC_MANAGER` hoặc `ADMIN` xử lý; bảng mô tả giao diện quản lý phòng khám với tác nhân `CLINIC_MANAGER`.
- Đối chiếu phạm vi cũ: phần quản lý xử lý đơn của UC-07 trong [đặc tả tổng thể](../../DAC-TA-USE-CASE.md). Mã UC-10 chỉ thuộc danh mục mới tại `thanh/use-case`.

## Kiểm thử và giới hạn

- Đã chạy [doctor.leave.spec.ts](../../../../../../services/apps/doctor-service/src/doctors/doctor.leave.spec.ts): 4 kiểm thử đạt, bao gồm lịch hẹn trùng, không lấy được dữ liệu, không trùng và kiểm tra phân trang. Kiểm thử giả lập dữ liệu lịch hẹn.
- Chưa kiểm thử xuyên suốt thao tác duyệt, từ chối hoặc hủy duyệt trên môi trường đang chạy; các bước còn lại được đối chiếu với mã nguồn.
