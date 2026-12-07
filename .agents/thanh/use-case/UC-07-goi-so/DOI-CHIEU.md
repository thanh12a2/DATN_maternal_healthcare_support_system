# Đối chiếu UC-07 – Bác sĩ gọi số tiếp theo

Nhánh `mvp`, commit `2144b7a`.

- [Bàn khám và thông báo](../../../../../../frontend/src/modules/doctor/pages/DoctorWorkspacePage.tsx#L340), [nút gọi số](../../../../../../frontend/src/modules/doctor/pages/DoctorWorkspacePage.tsx#L461) và [request](../../../../../../frontend/src/services/operations.ts#L366).
- [Controller](../../../../../../services/apps/queue-service/src/queue/queue.controller.ts#L23) cho phép `DOCTOR`, `NURSE`, `ADMIN` với thao tác gọi. Bảng mô tả giao diện bác sĩ.
- [Chọn lượt](../../../../../../services/apps/queue-service/src/queue/queue.service.ts) tìm `WAITING` theo công đoạn, sắp theo độ ưu tiên, mức hạ ưu tiên do đến muộn và thứ tự xếp hàng, chuyển `CALLED` và lưu lần gọi. Nếu hai thao tác cạnh tranh cùng lượt có thể trả `QUEUE_RACE`. Lời gọi của giao diện chọn công đoạn theo logic trong `DoctorWorkspacePage`, bảng không giả định thêm điều kiện lọc phòng hoặc phân công ngoài code.
- [Hình tuần tự cũ](../../../output/sequence/4-5-12-goi-so.svg) và [hình chi tiết](../../../output/sequence/4-5-12-goi-so--uu-tien-va-canh-tranh-hang-cho.svg) chưa được cập nhật trong lần này.

## Kiểm thử

Chưa chạy luồng gọi số trên trình duyệt bằng một lượt chờ giả lập và chưa xác nhận trạng thái `CALLED` sau tải lại. Chi tiết môi trường trong báo cáo kiểm thử chung.

[Báo cáo kiểm thử chung](../BAO-CAO-KIEM-THU.md)
