# Đối chiếu UC-08 – Quản lý lịch làm việc của bác sĩ

## Căn cứ

- [Không gian lịch của quản lý](../../../../../../frontend/src/modules/clinic-manager/components/ClinicManagerScheduleWorkspace.tsx) hiển thị lịch theo tuần và mở phần xếp ca theo bác sĩ.
- [Màn hình xếp ca](../../../../../../frontend/src/modules/clinic-manager/components/DoctorScheduling.tsx) có thao tác tạo, sửa, hủy ca định kỳ và tạo, hủy khoảng điều chỉnh lịch. Nút sửa chỉ có với ca có ngày bắt đầu hiệu lực trong tương lai.
- [Điều khiển doctor-service](../../../../../../services/apps/doctor-service/src/doctors/doctor.controller.ts) và [xử lý nghiệp vụ](../../../../../../services/apps/doctor-service/src/doctors/doctor.service.ts) quy định quyền và kiểm tra dữ liệu, trùng lịch, phiên bản, điều kiện hủy. API một số thao tác cũng cho phép `ADMIN`; bảng mô tả giao diện quản lý phòng khám với tác nhân `CLINIC_MANAGER`.
- Đối chiếu phạm vi cũ: UC-37 trong [đặc tả tổng thể](../../DAC-TA-USE-CASE.md). Mã UC-08 chỉ thuộc danh mục mới tại `thanh/use-case`.

## Kiểm thử và giới hạn

- Đã chạy `DoctorScheduling.test.tsx`, `ClinicManagerScheduleWorkspace.test.tsx`, `DoctorProfileSchedule.test.ts` và `clinicManager.test.ts`: 4 tệp, 12 kiểm thử đạt. Đây là kiểm thử tự động có giả lập, không thay thế kiểm thử giao diện xuyên suốt.
- Chưa kiểm thử xuyên suốt việc tạo, sửa, hủy ca trên môi trường đang chạy; các bước được đối chiếu với mã nguồn và không xác nhận bằng dữ liệu thật.
