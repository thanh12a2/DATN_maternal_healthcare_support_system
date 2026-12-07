# Đối chiếu UC-05 – Tiếp nhận người bệnh và xử lý công việc tiếp đón

Nhánh `mvp`, commit `2144b7a`. Bảng gộp thao tác “Ghi nhận đến” với việc mở và tiếp tục công việc tiếp đón.

- [Thẻ lịch hẹn và nút “Ghi nhận đến”](../../../../../../frontend/src/modules/receptionist/components/PatientCard.tsx#L1052) chỉ hiện nút khi lịch `BOOKED`; nút bị vô hiệu khi lịch thuộc ngày trong tương lai. [Quy tắc ngày](../../../../../../frontend/src/services/receptionDesk.ts#L115).
- [Xử lý của trang lễ tân](../../../../../../frontend/src/modules/receptionist/pages/ReceptionistWorkspacePage.tsx#L610) gọi mở hồ sơ tiếp đón với lịch, người bệnh và thời điểm đến; sau đó hiển thị thông báo. [Request mở hồ sơ](../../../../../../frontend/src/services/operations.ts#L64).
- [Controller](../../../../../../services/apps/receptionist-service/src/admission/admission.controller.ts#L18) cho phép `RECEPTIONIST` và `ADMIN`; bảng mô tả giao diện lễ tân. [Xử lý mở hồ sơ](../../../../../../services/apps/receptionist-service/src/admission/admission.service.ts#L30) xác minh dữ liệu liên quan, tạo hồ sơ `OPEN` và gắn người xử lý khi chưa có hồ sơ, hoặc sử dụng lại hồ sơ và nhận xử lý theo điều kiện.
- [Chuông công việc](../../../../../../frontend/src/modules/receptionist/components/ReceptionWorkBell.tsx#L9) và [danh sách, các nút nhận và mở hồ sơ](../../../../../../frontend/src/modules/receptionist/components/ReceptionCaseWork.tsx#L10). Hồ sơ mới thường đã gắn người ghi nhận đến; chỉ hồ sơ `AVAILABLE` mới có nút “Nhận xử lý”. Hồ sơ `MINE` hiển thị “Tiếp tục xử lý” và “Trả lại”.
- [Mở hồ sơ người bệnh và lịch liên kết](../../../../../../frontend/src/modules/receptionist/pages/ReceptionistWorkspacePage.tsx#L803) có cảnh báo nếu không tìm thấy lịch. [Xử lý nhận công việc](../../../../../../services/apps/receptionist-service/src/admission/reception-work.service.ts#L65) kiểm tra người phụ trách, trạng thái và khóa thao tác.
- “Ghi nhận đến” không tự chứng minh đã check-in, thu tiền hay cấp số; các bước đó không thuộc luồng trong bảng này.
- Tham khảo [bảng tiếp nhận cũ](../../DAC-TA-USE-CASE.md#uc-09) và [bảng công việc tiếp đón cũ](../../DAC-TA-USE-CASE.md#uc-35). [Hình tuần tự cũ](../../../output/sequence/4-5-09-tiep-nhan.svg) mô tả phạm vi rộng hơn và chưa cập nhật theo bảng này.

## Kiểm thử

- Đã chạy [ReceptionCaseWork.test.tsx](../../../../../../frontend/src/modules/receptionist/components/ReceptionCaseWork.test.tsx): 2 kiểm thử đạt với request giả lập, trong đó có thao tác mở hồ sơ đang phụ trách.
- Đã chạy [queue-arrival.spec.ts](../../../../../../services/apps/receptionist-service/src/admission/queue-arrival.spec.ts): 1 kiểm thử đạt, xác nhận trường hợp hồ sơ vãng lai được gắn cho lễ tân ghi nhận đến với dữ liệu giả lập.
- Chưa kiểm thử thành công thao tác ghi nhận đến trên trình duyệt với một lịch hẹn giả lập riêng; nội dung được đối chiếu với mã nguồn. [Báo cáo kiểm thử trước khi gộp](../BAO-CAO-KIEM-THU.md) lưu kết quả của bộ bảng trước đây.
