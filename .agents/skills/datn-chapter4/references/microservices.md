# Đối chiếu kiến trúc microservice của dự án chăm sóc thai sản

## Nguồn trong repository

| Cần xác định | Nguồn ưu tiên |
| --- | --- |
| Service triển khai và database theo phân hệ | `docker-compose.yml`, cấu hình kết nối, `services/prisma/` và migrations |
| Tác nhân, thao tác và quyền truy cập | `frontend/src/modules/`, `frontend/src/services/`, controller, guard và logic nghiệp vụ |
| REST qua API Gateway | Cấu hình Kong được nạp, `gateway/init-kong.sh`, controller và HTTP client. Đối chiếu cách Kong giữ hoặc bỏ tiền tố khi ghi route. |
| Gọi trực tiếp giữa service | Implementation ở `services/apps/`, client dùng chung và hợp đồng trong `services/proto/` |
| Sự kiện nghiệp vụ | Producer, outbox/relay và consumer. Dùng `docs/integration/rabbitmq-event-catalog.md` để định vị mã cần đọc. |
| Tích hợp ngoài repository | HTTP client và hợp đồng quan sát được. Ví dụ, chatbot và cổng thanh toán. |

`docs/private-clinic-end-to-end-flow.md` và `docs/system_design.md` mô tả mục tiêu cùng ranh giới nghiệp vụ. Khi thiết kế và mã hiện hành lệch nhau, xác định rõ phiên bản cần mô tả và ghi sai khác ảnh hưởng đến bảng hoặc hình. Chẳng hạn, kiểm tra trực tiếp mã Billing và frontend khi viết VNPAY vì tài liệu luồng phòng khám còn mô tả phạm vi thanh toán cũ.

## Áp dụng vào bảng và biểu đồ

- **Đặc tả use case.** Dùng mã role thực tế hoặc tên tích hợp ngoài ở hàng Tác nhân. Giữ định danh của service sở hữu dữ liệu hoặc trạng thái ở ghi chú phối hợp. Với kết quả đến sau, ghi trạng thái trả ngay cho tác nhân và điều kiện dẫn đến cập nhật tiếp theo.
- **Biểu đồ tuần tự.** Giữ ranh giới giữa bên gọi và service xử lý. Thể hiện Kong khi hành vi định tuyến hoặc xác thực có ý nghĩa với ca sử dụng. Ghi HTTP/gRPC khi xác nhận đó là lời gọi đồng bộ. Vẽ sự kiện qua RabbitMQ sau khi giao dịch hoặc outbox được ghi, và thể hiện consumer riêng khi có trong mã. Phản hồi HTTP và kết quả xử lý sự kiện là hai mốc khác nhau.
- **Biểu đồ lớp và ERD.** Nhóm thực thể theo service hoặc database sở hữu. Trong sơ đồ vật lý, chỉ biểu diễn khóa ngoại có thật ở schema tương ứng. Dùng nét đứt cho tham chiếu qua UUID, API hoặc sự kiện đã truy vết từ code. Giải nghĩa ký hiệu và dẫn nguồn trong danh mục hình hoặc bảng đối chiếu quan hệ. Bố cục tổng quan dẫn tới hình chi tiết theo phân hệ.
- **Thất bại giữa các bước.** Đọc trạng thái thực sau mỗi lần ghi. Mô tả retry, idempotency, xử lý lặp, khôi phục hoặc bù trừ theo điều kiện thực thi trong mã. Khi timeout chưa cho biết kết quả lệnh trước, biểu diễn trạng thái chưa xác định hoặc trạng thái chờ phục hồi theo nguồn.
