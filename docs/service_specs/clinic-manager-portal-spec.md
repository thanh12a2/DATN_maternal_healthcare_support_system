# Clinic Manager Portal — đề xuất chức năng

**Trạng thái:** đề xuất cho giao diện, không tạo microservice hay database mới. Portal gọi API của các service đang có qua Gateway. **Phạm vi trước mắt:** quản lý lịch làm việc của *tất cả* bác sĩ.

Đây là ca khám và khoảng có thể làm việc để phục vụ đặt lịch, không phải hệ thống chấm công hay quản lý phép nhân sự.

## 1. Clinic Manager cần làm gì?

| Ưu tiên | Chức năng | Kết quả người dùng cần thấy |
| --- | --- | --- |
| P0 | Xem lịch tuần của toàn bộ bác sĩ | Tìm theo tên/chuyên khoa; xem ca, giờ, phòng, trạng thái và khoảng ngày hiệu lực; chuyển tuần. Bác sĩ chưa có ca cũng phải xuất hiện. |
| P0 | Xếp lịch định kỳ | Tạo, sửa, hủy ca theo thứ trong tuần; gán phòng, giờ bắt đầu/kết thúc, số phút mỗi lượt và ngày hiệu lực. Cảnh báo xung đột từ backend. |
| P0 | Quản lý ngoại lệ | Thêm ca làm bổ sung hoặc khoảng không làm việc; xem và hủy ngoại lệ khi còn hợp lệ. |
| P0 | Duyệt đơn xin nghỉ ca | Xem đơn chờ, duyệt/từ chối, xem lịch sử. Nếu ca có lịch hẹn, hiển thị lỗi và các lịch bị ảnh hưởng để xử lý trước khi duyệt. |
| P0 | Kiểm tra giờ bệnh nhân đặt được | Chọn bác sĩ, ngày, dịch vụ và xem `bookable-slots` thực tế sau khi trừ lịch hẹn/giữ chỗ. Không suy ra giờ đặt được chỉ từ ca làm. |
| P1 | Điều phối lịch hẹn bị ảnh hưởng | Phân lại bác sĩ/đổi giờ theo quy tắc Appointment Service, có lý do và bằng chứng xác nhận; liên kết trực tiếp từ đơn nghỉ bị chặn. |
| P1 | Thông báo vận hành | Báo ca thay đổi, đơn nghỉ mới và lịch cần phân công lại khi Notification Service có contract phù hợp. |

**Điều hướng bản đầu:** `Lịch toàn phòng khám` → `Xếp ca bác sĩ` → `Đơn xin nghỉ`. Không đưa quản trị tài khoản, hồ sơ bác sĩ, danh mục dịch vụ/giá, hóa đơn, bệnh nhân, bệnh án hay báo cáo vào portal trong giai đoạn này. Những quyền backend khác không mặc định trở thành chức năng giao diện.

## 2. API và nguồn dữ liệu

| Nhu cầu | API hiện có | Service sở hữu |
| --- | --- | --- |
| Danh sách bác sĩ, phòng | `GET /api/doctors` (đọc hết các trang), `GET /api/doctors/rooms` | Doctor |
| Ca định kỳ của từng bác sĩ | `GET/POST /api/doctors/:id/schedules`, `PATCH /api/doctors/:id/schedules/:scheduleId`, `POST .../:scheduleId/cancel` | Doctor |
| Ca bổ sung/nghỉ trực tiếp, khoảng làm việc hiệu lực | `POST /api/doctors/:id/availability-overrides`, `POST .../:overrideId/cancel`, `GET /api/doctors/:id/availability?from&to` | Doctor |
| Đơn xin nghỉ ca | `GET /api/doctors/leave-requests`, `POST /api/doctors/leave-requests/:id/approve|reject|cancel` | Doctor |
| Lịch hẹn bị ảnh hưởng, giờ đặt được | `GET /api/appointment/appointments?doctorId&from&to`, `GET /api/appointment/bookable-slots` | Appointment |

Tạo ca/ngoại lệ dùng `idempotency-key`; sửa/hủy ca và ngoại lệ dùng `if-match` theo `version`; duyệt đơn dùng `expectedVersion`. Giờ lưu/truyền UTC, hiển thị theo `Asia/Ho_Chi_Minh`. Ca làm/availability không phải slot còn trống: chỉ Appointment Service biết lịch đã đặt và hold. Đơn nghỉ được duyệt mới chặn giờ đặt; ca đã có lịch hẹn phải giải quyết theo quy tắc backend trước khi duyệt.

## 3. Tiêu chí hoàn thành bản đầu

1. Manager nhìn thấy mọi bác sĩ, kể cả người không có ca; lọc và chuyển tuần không làm mất dữ liệu.
2. Tạo/sửa/hủy ca và ngoại lệ phản ánh ngay trên lịch sau khi server xác nhận; lỗi trùng ca, quyền và version được báo rõ.
3. Duyệt/từ chối đơn nghỉ qua API thật; không báo thành công nếu backend từ chối vì có lịch hẹn.
4. Giờ hiển thị cho bệnh nhân lấy từ Appointment API; không hiển thị ca làm như slot còn đặt được.
5. Các route cũ giống Admin chuyển về portal lịch làm việc, không tiếp tục mở các màn ngoài phạm vi.

**Nguồn đối chiếu:** [tóm tắt backend](../clinic-manager-summary.md), [Doctor Service](./doctor-service-specification.md), [Appointment Service](./appointment-service-spec.md), [thiết kế hệ thống](../system_design.md), [quyết định nghiệp vụ](../decisions/private-clinic-service-decisions.md). Spec Doctor cũ mô tả quyền `ADMIN` cho vài thao tác; controller hiện tại đã cấp thêm `CLINIC_MANAGER`, nên quyền runtime phải được kiểm thử với backend khi triển khai.
