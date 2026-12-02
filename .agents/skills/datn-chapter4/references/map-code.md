# Đối chiếu bảng và hình với code

**TÔN CHỈ LÀ MAP 100% GIỐNG CODE!**

**CODE LÀ TIÊN QUYẾT.** Xác minh nguồn trước khi vẽ từng hộp, mũi tên, bội số và nhánh xử lý. Chỉ thể hiện nội dung có bằng chứng trực tiếp trong đúng phiên bản đang mô tả. Dùng báo cáo mẫu cho bố cục, màu và ký hiệu.

## Phạm vi model và bảng trong hình báo cáo

- Với Class và ERD báo cáo, đưa model hoặc bảng vào hình khi truy được tới một luồng đang hoạt động có đọc, ghi, dùng quan hệ lồng nhau trong ORM, chạy SQL, chạy trigger hoặc xử lý dữ liệu bằng worker. Đối chiếu cả nơi đăng ký handler hoặc worker và cấu hình thực thi khi cần.
- Dùng Prisma, DDL và trạng thái cuối sau migrations để xác nhận tên, cột và ràng buộc của các bảng trong phạm vi. Nếu chỉ thấy khai báo cấu trúc và chưa tìm được điểm sử dụng, đưa bảng vào tài liệu đối chiếu schema và lược khỏi hình báo cáo cùng các đường nối hoặc trường quan hệ dẫn tới bảng đó.
- Nếu yêu cầu là kiểm kê toàn bộ cấu trúc vật lý, dùng trạng thái cuối sau migrations và ghi rõ phạm vi kiểm kê.

| Nội dung | Chỗ đối chiếu |
| --- | --- |
| Actor | Role thực thi trong enum, policy hoặc guard của luồng. Ví dụ `PATIENT`, `DOCTOR`, `RECEPTIONIST`. Với luồng public, đối chiếu điểm vào và guard để mô tả tác nhân vô danh. |
| Class và model | Khai báo trong code. Giữ nguyên namespace khi cần phân biệt tên trùng, tên, thành viên, kiểu và chữ ký. Dùng `extends`, `implements`, khai báo field, `@relation` hoặc lời gọi thật để chứng minh từng loại liên kết. |
| Database vật lý | Tên database/schema và tên vật lý của bảng/cột theo datasource, `@@map`, `@map` và migrations cuối cùng. Đối chiếu cả thay đổi, đổi tên hoặc xóa qua chuỗi migrations. Tính bội số từ khóa và nullability. |
| Luồng triển khai | Component hoặc hàm gọi, route và method, handler, lời gọi giữa service, giao dịch, sự kiện và nhánh thực sự được xử lý. Đối chiếu cả mã lỗi và trạng thái trả về cho người dùng. |

Tên Prisma và tên SQL có thể khác nhau đúng theo mapping. Ví dụ, `Account` và `Account.id: String` xuất hiện ở mức Prisma, còn `accounts` và `accounts.id: UUID` xuất hiện ở mức vật lý. `Credential.accountId` ánh xạ thành `credentials.account_id`. Bội số giữa hai model lấy từ `Credential?` và `Account`. Bội số vật lý lấy từ khóa ngoại `credentials_account_id_fkey` và tính duy nhất của `credentials.account_id`.

Dẫn đường dẫn tệp cùng symbol, route hoặc constraint trong comment nguồn sơ đồ hoặc ghi chú bên dưới bảng. Khi tài liệu, schema ORM và migration lệch nhau, ghi nguồn nào đang được biểu diễn và chỗ khác biệt. Ghi mục thiếu bằng chứng bên ngoài hình khi cần giải thích phạm vi. Với hình lớn, chia theo module hoặc service để giữ định danh và quan hệ trong phạm vi, rồi dẫn từ hình tổng quan sang hình chi tiết.

Khi một model hoặc bảng đứng riêng, truy cả nơi ghi và nơi đọc trong service, kể cả raw SQL, trigger, khóa tra theo mã nghiệp vụ, phép gán ID, hợp đồng gRPC và cặp producer/consumer của cùng sự kiện. Với trigger, kiểm tra cả các migration tạo, thay thế hoặc gỡ trigger theo đúng thứ tự. Với ID đa hình hoặc cột dùng lại cho nhiều mục đích, ghi điều kiện áp dụng của từng đường nối theo nhánh code.

Vẽ tham chiếu hoặc luồng dữ liệu đã xác nhận bằng mũi tên nét đứt. Dùng tên trường nguồn, trường đích hoặc mô tả quan hệ làm nhãn. Bỏ mã tra cứu tự đặt khỏi hình và bảng đối chiếu. Nếu cần dẫn nguồn, dùng tên model, bảng hoặc cặp trường để dẫn trực tiếp tới nơi ghi, nơi đọc hoặc migration trong `DOI-CHIEU-QUAN-HE.md`. Khi phụ thuộc xuyên service, đưa model hoặc bảng đích và các trường liên quan vào hình. Nếu hình có nhiều liên kết, thêm hình theo luồng nghiệp vụ để nhìn được các đầu nối qua ranh giới service. Ghi lý do cho từng model hoặc bảng còn đứng riêng trong phạm vi đã chọn.

## Thành phần đã ngừng sử dụng

- Lấy trạng thái cuối của chuỗi migration và các đường đọc, ghi đang hoạt động trong đúng service. Gỡ khỏi sơ đồ đường nối của trigger hoặc luồng đã bị loại khỏi phiên bản đang mô tả.
- Khi có bằng chứng model hoặc bảng chỉ còn để lưu bản ghi cũ, bỏ cả ô và ghi chú lịch sử khỏi sơ đồ báo cáo. Nếu một đường đọc hoặc ghi nghiệp vụ vẫn hoạt động, giữ thành phần đó và vẽ các quan hệ còn hiệu lực. Việc thiếu mũi tên trên hình tự nó chưa xác nhận thành phần đã ngừng sử dụng.
- Với bảng còn tồn tại vật lý, lưu tên, trạng thái và nguồn migration trong bảng đối chiếu schema. Nếu người dùng yêu cầu ERD kiểm kê toàn bộ cấu trúc vật lý, thể hiện cả các bảng lưu dữ liệu cũ trong phạm vi kiểm kê.
