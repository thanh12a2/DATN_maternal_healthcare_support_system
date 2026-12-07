# Đối chiếu UC-01 – Lễ tân đặt lịch khám tại quầy

- Nhánh `mvp`, commit `2144b7a`. Bảng được lập từ mã nguồn hiện có, chưa quan sát được hành trình thực tế trên trình duyệt.
- [Bàn tiếp đón, mở cửa sổ và xử lý kết quả](../../../../../../frontend/src/modules/receptionist/pages/ReceptionistWorkspacePage.tsx#L724). Hàm `handleCreateWalkIn` hiển thị thông báo thành công hoặc cảnh báo, đóng cửa sổ và tải lại dữ liệu. Nút mở cửa sổ ở dòng 971.
- [Biểu mẫu đặt lịch](../../../../../../frontend/src/modules/receptionist/components/WalkInModal.tsx#L120). Kiểm tra khởi tạo ngày, ca, bác sĩ và dịch vụ, chọn giờ tự động, tìm hồ sơ từ dòng 279, xử lý gửi từ dòng 382, lựa chọn đối tượng từ dòng 488 và các trường từ dòng 857. Trường ngày sinh và địa chỉ của người bệnh mới không có quy tắc bắt buộc.
- [Chỉnh sửa hồ sơ người bệnh](../../../../../../frontend/src/modules/receptionist/components/EditPatientModal.tsx#L123). Nút lưu có nhãn “Lưu thay đổi”.
- [Luồng tạo lịch tại quầy](../../../../../../frontend/src/services/receptionDesk.ts#L1111). Hồ sơ mới được tạo trước khi giữ chỗ. Sau đó frontend tạo slot hold, tạo lịch với `channel: 'WALK_IN'` và gọi mở case. Thất bại khi mở case trả cảnh báo riêng sau khi lịch được tạo. Nếu để trống ngày sinh hoặc địa chỉ trong biểu mẫu mới, frontend gửi giá trị mặc định `1995-01-01` hoặc `Hà Nội`.
- [Điểm vào đặt lịch](../../../../../../services/apps/appointment-service/src/appointments/appointment.controller.ts#L152) và [kiểm tra giữ chỗ](../../../../../../services/apps/appointment-service/src/appointments/appointment.service.ts#L445). Backend có thể trả `SLOT_NOT_AVAILABLE`, cùng các lỗi điều kiện khác. [Tạo lịch](../../../../../../services/apps/appointment-service/src/appointments/appointment.service.ts#L745) kiểm tra hold, bệnh nhân và bác sĩ trước khi tạo lịch.
- [Phân quyền giao diện](../../../../../../frontend/src/app/AppRouter.tsx) và [điều hướng theo vai trò](../../../../../../frontend/src/shared/pages/AuthPage.tsx#L19).
- [Đặc tả UC-08 trong tài liệu gốc](../../../output/use-case/DAC-TA-USE-CASE.md#uc-08). [Hình tuần tự đã có](../../../output/sequence/4-5-08-dat-lich-tai-quay.svg). Hình này là đầu ra trước đó, chưa được kiểm tra lại trong lần lập bảng này.

## Tình trạng kiểm thử

Đã kiểm tra trạng thái Docker Compose trong sandbox và ngoài sandbox. Docker Engine không có named pipe đang chạy nên chưa thể khởi chạy các dịch vụ phụ thuộc qua Compose. Chưa có bằng chứng trình duyệt, request/response hay ảnh chụp cho kịch bản này. Các thao tác thành công, nhánh người bệnh mới, lỗi giữ chỗ và cảnh báo mở case cần được kiểm thử khi môi trường phát triển hoạt động. Nội dung bảng hiện dựa trên code, không khẳng định đã kiểm thử thành công.
