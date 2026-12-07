# Đối chiếu UC-09 – Bác sĩ xem lịch và gửi yêu cầu nghỉ

## Căn cứ

- [Màn hình hồ sơ và lịch bác sĩ](../../../../../../frontend/src/modules/doctor/components/DoctorProfileSchedule.tsx) tải hồ sơ, lịch khả dụng và thời gian bận; cho phép chọn ngày và phạm vi xem.
- [Bảng yêu cầu nghỉ của bác sĩ](../../../../../../frontend/src/modules/doctor/components/DoctorLeaveRequestPanel.tsx) lọc ca theo ngày, gửi đơn và rút đơn đang chờ; đơn chờ duyệt chưa chặn giờ đặt lịch.
- [Điều khiển doctor-service](../../../../../../services/apps/doctor-service/src/doctors/doctor.controller.ts) và [xử lý nghiệp vụ](../../../../../../services/apps/doctor-service/src/doctors/doctor.service.ts) kiểm tra bác sĩ, ca, thời gian, đơn trùng và quyền rút đơn. Điều kiện bác sĩ hoạt động áp dụng khi gửi yêu cầu nghỉ; việc xem hồ sơ của chính bác sĩ không buộc điều kiện này.
- Đối chiếu phạm vi cũ: UC-39 và phần bác sĩ gửi đơn của UC-07 trong [đặc tả tổng thể](../../DAC-TA-USE-CASE.md). Mã UC-09 chỉ thuộc danh mục mới tại `thanh/use-case`.

## Kiểm thử và giới hạn

- Đã chạy `DoctorScheduling.test.tsx`, `ClinicManagerScheduleWorkspace.test.tsx`, `DoctorProfileSchedule.test.ts` và `clinicManager.test.ts`: 4 tệp, 12 kiểm thử đạt. Các kiểm thử dùng giả lập và không xác nhận toàn bộ quy trình gửi, rút yêu cầu.
- Chưa kiểm thử xuyên suốt việc gửi hoặc rút yêu cầu trên môi trường đang chạy; các bước được đối chiếu với mã nguồn.
