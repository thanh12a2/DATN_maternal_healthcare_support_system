---
name: datn-vp-sequence
description: Tạo sequence diagram UML cho một hoặc nhiều use case ở mục 4.5 báo cáo đồ án theo kiểu Visual Paradigm, có actor, lifeline, số thứ tự, thanh kích hoạt và thông điệp phản hồi.
---

# Biểu đồ tuần tự cho mục 4.5

**TÔN CHỈ LÀ MAP 100% GIỐNG CODE!**

1. Đọc enum/guard để lấy đúng role của actor, sau đó truy thao tác qua component, API client, gateway, controller/handler, service, repository và hệ thống ngoài thực sự tham gia. Hiện đúng identifier của component, class, method, route, Prisma model, bảng hoặc mã lỗi mà hình đang chỉ đến. Ví dụ, dùng `PATIENT`, `PatientProfilePage`, `PatientsController.me` và `PatientsService.getMe` nếu đó là luồng đã truy vết. Giữ thứ tự call, điều kiện nhánh và kết quả theo implementation. Áp dụng [quy tắc đối chiếu mã](../datn-chapter4/references/map-code.md).
2. Dựa trên [mẫu PlantUML](assets/sequence.puml) để chọn biểu tượng, màu, lifeline và `autonumber "0:"`. Xếp theo luồng đã truy, dùng `boundary`, `control`, `entity` hoặc ký hiệu phù hợp vai trò thực tế. Đặt các thông điệp ở các hàng riêng theo [quy tắc bố cục](../datn-chapter4/references/render.md#bố-cục-đường-nối). Với luồng dài, chia theo giai đoạn có cùng mã use case để giữ định danh đầy đủ.
3. Dùng mũi tên liền cho gọi đồng bộ, `-->>` cho phản hồi và `->>` cho gửi bất đồng bộ đã xác nhận. Dùng activation theo thời gian xử lý và self-message cho thao tác nội bộ đáng kể. Đọc phần cài đặt của handler và service để truy các nhánh quyền, phiên bản, giao dịch, idempotency, retry, outbox và worker khi có. Dùng `alt/else`, `opt`, `loop` hoặc `par` theo code. Khi phần chi tiết quá dài, vẽ hình riêng cùng mã use case và dẫn liên kết từ bảng đặc tả. Khi ca đi qua nhiều service, áp dụng [quy ước REST, gRPC và sự kiện](../datn-chapter4/references/microservices.md). Kiểm tra thứ tự theo thời gian, cặp activation và phản hồi đúng nơi nhận, bao gồm nhánh lỗi có ảnh hưởng tới kết quả.
4. Viết nhãn mỗi mũi tên thành một cụm ngắn theo mẫu **động từ + dữ liệu cần biết**. Ví dụ `Gọi POST /auth/staff · { email, password, role }`, `Trả HTTP 201 Created · { user }`, `Trả HTTP 403 Forbidden · Only an administrator can create a clinic manager`. Chọn method, route, tên hàm hoặc tên sự kiện đủ nhận diện thao tác. Với gateway dùng `Chuyển`, với exception nội bộ dùng `Ném` kèm tên exception và lý do. Nếu nhiều nhánh trả cùng mã HTTP, ghi lỗi thực tế của từng nhánh. Giữ nguyên mã lỗi hoặc thông báo theo code và chỉ liệt kê các trường cần hiểu luồng.
5. Giữ tiếng Việt cho caption và lời giải thích. Giữ nguyên mã role, identifier, route, event và trạng thái trong hình. Đối chiếu mục 4.2.2 để dùng chung mã use case và nguồn. Tách sai khác với bảng hiện có dựa trên code và cập nhật phần được yêu cầu.
6. Ghi cặp `.puml` và `.svg` vào thư mục người dùng chọn hoặc `.agents/skills/datn-chapter4/output/sequence/`. Áp dụng [quy trình render và kiểm tra](../datn-chapter4/references/render.md).
