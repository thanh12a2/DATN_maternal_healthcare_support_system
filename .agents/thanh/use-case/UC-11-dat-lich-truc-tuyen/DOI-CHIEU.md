# Đối chiếu UC-11

- Nhánh `mvp`, HEAD `7de6ba1`; workspace có thay đổi chưa commit. [Trang đặt lịch](../../../../../../frontend/src/modules/patient/pages/PatientBookingPage.tsx), đặc biệt `handleSelectSlot`, `handleNextToStep2`, `handleNextToStep3` và `handleConfirmBooking`; [API lịch](../../../../../../frontend/src/services/appointment.ts); [dịch vụ lịch](../../../../../../services/apps/appointment-service/src/appointments/appointment.service.ts).
- Khi chọn giờ, `handleSelectSlot` chỉ đặt bộ đếm 300 giây trên giao diện. `createSlotHold` chỉ được gọi khi xác nhận; không kết luận đã giữ chỗ thực trên máy chủ trước thời điểm đó. Bảng UC-05 cũ mô tả bước giữ chỗ sớm hơn so với code.
- Hồ sơ mới yêu cầu họ tên, ngày sinh, điện thoại, CCCD/định danh; địa chỉ tùy chọn trong nhánh tạo hồ sơ. Nhánh sửa hồ sơ có quy tắc riêng. Đóng phiếu thành công điều hướng tới `/lich-hen`.
- Chưa chạy luồng trình duyệt hoặc xác minh request/response trong lần này: Docker Engine không kết nối được. Những nhận định trên dựa trên mã nguồn, không khẳng định đã kiểm thử đầu cuối.
