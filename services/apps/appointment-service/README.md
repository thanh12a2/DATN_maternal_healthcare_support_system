# Appointment Service — giải thích nhanh

## 1. Service này làm gì?

Appointment Service quản lý lịch hẹn: tìm khung giờ, giữ chỗ, đặt/hủy/đổi lịch, phân công bác sĩ và cập nhật trạng thái khám. Service lưu dữ liệu bằng Prisma, gọi các service khác qua gRPC, phát sự kiện qua RabbitMQ và gửi cập nhật trực tiếp qua SSE.

## 2. Các module chính

- [`src/main.ts`](src/main.ts#L8-L24): khởi động HTTP ở cổng `5008`, gRPC ở cổng `6008`, pipe và exception filter toàn cục.
- [`src/appointment-service.module.ts`](src/appointment-service.module.ts#L9-L19): module gốc, ghép config, platform, RabbitMQ, database và appointments.
- [`src/appointments/appointments.module.ts`](src/appointments/appointments.module.ts#L9-L18): đăng ký HTTP/gRPC controllers và provider nghiệp vụ.
- [`src/appointments/appointment.service.ts`](src/appointments/appointment.service.ts#L37-L55): service nghiệp vụ; các method chính được liệt kê ở mục 4.
- [`src/appointments/dependency.gateway.ts`](src/appointments/dependency.gateway.ts#L6-L20): gọi Patient, Doctor, Catalog, Queue và Billing bằng gRPC.
- [`src/database/prisma.service.ts`](src/database/prisma.service.ts#L3-L11): kết nối Prisma với database appointment.
- [`src/appointments/notification-outbox.service.ts`](src/appointments/notification-outbox.service.ts#L9-L27): chuyển sự kiện trong outbox sang RabbitMQ.
- [`src/appointments/appointment-realtime.service.ts`](src/appointments/appointment-realtime.service.ts#L37-L79): gửi sự kiện SSE đến màn hình lễ tân/bệnh nhân.

## 3. Đối chiếu luồng 1–8 trong hình

Luồng HTTP thường là: **Request → Middleware → Guard → Interceptor → Pipe → Controller → Interceptor → Response**. Nếu có lỗi, exception filter xử lý thay cho phản hồi bình thường.

| Số trong hình | Thành phần | Appointment Service thực tế |
|---|---|---|
| **1** | Request | HTTP/gRPC được bật ở [`src/main.ts`](src/main.ts#L18-L24). |
| **2** | Middleware | Không thấy middleware riêng (`app.use()`/`MiddlewareConsumer`) trong bootstrap/module. Bootstrap bắt đầu tại [`src/main.ts`](src/main.ts#L8-L17); đây là bước tổng quát của NestJS, không phải guard hay pipe. |
| **3** | Guards | `PublicJwtGuard` được đăng ký tại [`appointment-service.module.ts`](src/appointment-service.module.ts#L18) và gắn vào HTTP controller tại [`appointment.controller.ts`](src/appointments/appointment.controller.ts#L34-L36). `/health`, `/ready` đánh dấu `@PublicHttp()` tại [`appointment-service.controller.ts`](src/appointment-service.controller.ts#L8-L11). Guard JWT: [`public-jwt.guard.ts`](../../libs/platform/src/http/public-jwt.guard.ts#L23-L45). gRPC dùng `ServiceJwtGuard` tại [`appointment-grpc.controller.ts`](src/appointments/appointment-grpc.controller.ts#L11-L12), kiểm tra caller/scope ở [`service-jwt.guard.ts`](../../libs/platform/src/grpc/service-jwt.guard.ts#L22-L54). |
| **4** | Pipes | `ValidationPipe` được cấu hình tại [`main.ts`](src/main.ts#L9-L15). Ví dụ DTO kiểm tra query đặt lịch ở [`dto.ts`](src/appointments/dto.ts#L18-L27); DTO tạo hold ở [`dto.ts`](src/appointments/dto.ts#L29-L36). `transform` đổi kiểu đầu vào; `whitelist` kết hợp `forbidNonWhitelisted` khiến trường không khai báo bị từ chối. |
| **5** | Controller handler | HTTP routes: [`appointment.controller.ts`](src/appointments/appointment.controller.ts#L34-L40), ví dụ tìm slot/đặt lịch/hủy/đổi lịch tại [`appointment.controller.ts`](src/appointments/appointment.controller.ts#L147-L240). gRPC handlers và quyền từng method: [`appointment-grpc.controller.ts`](src/appointments/appointment-grpc.controller.ts#L16-L114). Controller gọi nghiệp vụ như `listBookableSlots()` tại [`appointment.service.ts`](src/appointments/appointment.service.ts#L98), `createHold()` tại [`appointment.service.ts`](src/appointments/appointment.service.ts#L442) và `createAppointment()` tại [`appointment.service.ts`](src/appointments/appointment.service.ts#L741-L867). |
| **6** | Interceptors (chiều trả về) | Không thấy interceptor riêng được đăng ký trong bootstrap hoặc providers của [`appointments.module.ts`](src/appointments/appointments.module.ts#L9-L18). |
| **7** | Exception Filters | Đăng ký tại [`main.ts`](src/main.ts#L16). Filter bắt lỗi và tạo response chuẩn tại [`http-exception.filter.ts`](src/common/http-exception.filter.ts#L11-L46). |
| **8** | Response | HTTP presenter: [`presenter.ts`](src/appointments/presenter.ts#L1-L78). SSE stream: [`appointment.controller.ts`](src/appointments/appointment.controller.ts#L43-L74); gRPC response mapping: [`appointment-grpc.controller.ts`](src/appointments/appointment-grpc.controller.ts#L120-L180). |

### Guard và kiểm tra quyền

- `PublicJwtGuard` được đăng ký toàn cục bằng `APP_GUARD`; `AppointmentController` cũng có `@UseGuards(PublicJwtGuard)`. Vì vậy guard có thể được chạy ở cả hai cấp trên controller này.
- `@PublicHttp()` bỏ qua kiểm tra JWT cho health/ready, không làm các route nghiệp vụ thành public.
- Một số quyền theo vai trò được kiểm tra trực tiếp trong controller/service, ví dụ stream dành cho nhân viên hoặc bệnh nhân. Đây là kiểm tra quyền nghiệp vụ, không phải middleware.
- gRPC dùng `@ServiceCallers()` và `@ServiceScopes()` để khai báo service nào được gọi từng method và cần scope nào; `ServiceJwtGuard` thực thi các điều kiện đó.

## 4. Nhóm chức năng và vị trí code

- **Tìm slot/giữ chỗ/đặt lịch:** routes ở [`appointment.controller.ts`](src/appointments/appointment.controller.ts#L147-L182); nghiệp vụ `listBookableSlots()` bắt đầu tại [`appointment.service.ts`](src/appointments/appointment.service.ts#L98), `createHold()` tại [`appointment.service.ts`](src/appointments/appointment.service.ts#L442), `createAppointment()` tại [`appointment.service.ts`](src/appointments/appointment.service.ts#L741-L867).
- **Tra cứu/thay đổi lịch:** routes ở [`appointment.controller.ts`](src/appointments/appointment.controller.ts#L184-L240); nghiệp vụ `get()`/`list()` tại [`appointment.service.ts`](src/appointments/appointment.service.ts#L908-L1001), `cancel()` tại [`appointment.service.ts`](src/appointments/appointment.service.ts#L1002-L1020), `reschedule()` tại [`appointment.service.ts`](src/appointments/appointment.service.ts#L1021-L1102), `reassign()` tại [`appointment.service.ts`](src/appointments/appointment.service.ts#L1103-L1184).
- **gRPC nội bộ:** khai báo method/quyền tại [`appointment-grpc.controller.ts`](src/appointments/appointment-grpc.controller.ts#L16-L114); xử lý check-in và trạng thái khám tại [`appointment.service.ts`](src/appointments/appointment.service.ts#L1185-L1280).
- **Gọi service khác:** các lời gọi Patient/Doctor/Catalog/Queue/Billing được gom trong [`dependency.gateway.ts`](src/appointments/dependency.gateway.ts#L29-L191). Nếu Queue không sẵn sàng, ước tính có thể bỏ qua; lỗi dependency khác được chuyển thành `503`.
- **Thông báo:** SSE tạo subscriber ở [`appointment.controller.ts`](src/appointments/appointment.controller.ts#L43-L145) và gửi sự kiện tại [`appointment-realtime.service.ts`](src/appointments/appointment-realtime.service.ts#L45-L91). Outbox relay RabbitMQ chạy tại [`notification-outbox.service.ts`](src/appointments/notification-outbox.service.ts#L16-L27); đây là cơ chế khác với interceptor.

Tóm lại: controller **nhận và định tuyến request**; guards **xác thực/kiểm soát truy cập**; pipes **kiểm tra dữ liệu đầu vào**; domain service **thực hiện nghiệp vụ**; Prisma/gRPC/RabbitMQ **kết nối dữ liệu và hệ thống khác**; filter **chuẩn hóa lỗi**.
