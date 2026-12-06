---
name: datn-use-case-spec
description: Tạo hoặc cập nhật bảng đặc tả use case hai cột cho mục 4.2.2 hoặc Phụ lục A của báo cáo DATN, gồm tác nhân, điều kiện, kết quả, luồng chính và ngoại lệ dựa trên hệ thống đích.
---

# Đặc tả use case cho mục 4.2.2

**TÔN CHỈ LÀ MAP 100% GIỐNG CODE!**

Áp dụng [phạm vi báo cáo Chương 4](../datn-chapter4/SKILL.md#phạm-vi-báo-cáo) trước khi đối chiếu mã nguồn.

1. Kiểm kê theo mục tiêu của từng tác nhân. Khi rà độ bao phủ, đi từ tuyến giao diện đang mở, các nút và biểu mẫu có xử lý thực, đối chiếu tới phân quyền, hành vi và kết quả trong code. Dùng [danh mục hình](../datn-chapter4/output/DANH-MUC-HINH.md) để tìm nguồn và luồng đã đặc tả. Gộp các bước phục vụ cùng mục tiêu, kể cả khi luồng đi qua nhiều endpoint hoặc dịch vụ. Ghi rõ phạm vi kiểm kê và đánh dấu use case chỉ có điểm vào API. Giữ mã đã có khi bổ sung mục tiêu còn thiếu.
2. Tìm thao tác thực tế từ UI và API rồi kiểm tra phân quyền, điều kiện, nhánh và trạng thái trong implementation. Dùng đúng role từ enum/guard trong hàng Tác nhân và giữ nguyên mã trạng thái, lỗi, service và endpoint khi đề cập. Nội dung thiết kế dự kiến được ghi riêng nếu người dùng yêu cầu. Áp dụng [quy tắc đối chiếu mã](../datn-chapter4/references/map-code.md) và [hướng dẫn microservice](../datn-chapter4/references/microservices.md).
3. Viết một bảng hai cột cho mỗi use case theo [mẫu tiếp nhận](references/bang-mau.md). Giữ bảy dòng của mẫu gốc theo thứ tự **Tên trường hợp**, **Mô tả**, **Tác nhân**, **Điều kiện tiên quyết**, **Kết quả sau**, **Luồng sự kiện chính**, **Ngoại lệ**. Điều kiện tiên quyết là trạng thái có sẵn trước bước đầu. Kết quả sau là dữ liệu hoặc trạng thái quan sát được khi luồng hoàn tất.
4. Viết **Luồng sự kiện chính** bằng ngôn ngữ tự nhiên ở mức từng màn hình, nút, lựa chọn, thao tác nhập, xác nhận, kiểm tra và phản hồi có ý nghĩa. Tách thao tác của tác nhân và phản hồi tương ứng của hệ thống thành các bước riêng. Theo dõi tiếp các màn hình con và chi tiết thực sự được mở trong luồng. Dùng `1, 2, 3` cho các bước, `a, b, c` cho các nhóm dữ liệu và `i, ii, iii` cho từng trường trong nhóm. Ghi rõ trường nào bắt buộc, tùy chọn, chỉ đọc hoặc chỉ hiện khi có điều kiện nếu code thể hiện điều đó. Dựa vào biểu mẫu và màn hình đang hoạt động để xác định dữ liệu người dùng thực sự nhập hoặc nhìn thấy. Với nghiệp vụ chỉ có API, dùng dữ liệu đầu vào, kết quả và điều kiện đã được khai báo để mô tả bằng ngôn ngữ nghiệp vụ. Dành tên hàm, lớp, endpoint, DTO, mã lỗi và chi tiết phối hợp dịch vụ cho phần đối chiếu bên dưới bảng.
5. Gắn mỗi ngoại lệ với bước xảy ra theo dạng `5a`, `5b`. Nêu điều kiện, phản hồi thực tế và hành động tiếp theo khi có. Trình bày các nhánh thành công có cách thao tác khác trong bước tương ứng hoặc trong hàng **Luồng thay thế** trước **Ngoại lệ**. Giữ số bước liên tục trong một use case.
6. Lưu các bảng vào `.agents/skills/datn-chapter4/output/use-case/DAC-TA-USE-CASE.md` hoặc vị trí người dùng chọn. Với Markdown, dùng bảng HTML để danh sách phân cấp nằm trong ô và hiển thị đúng trong bản xem trước. Dùng caption **Bảng … Đặc tả trường hợp …** theo số của tài liệu đích hoặc mã use case khi số bảng chưa được chốt. Giữ mã khi chuyển sang Phụ lục A. Xuất Word khi người dùng yêu cầu `.docx`.
7. Rà lần lượt tác nhân, trạng thái, điều kiện, các mục trong biểu mẫu, thông tin hiển thị và phản hồi theo nguồn. Đối chiếu số bước của các nhánh ngoại lệ sau khi thêm hoặc tách bước. Kiểm tra danh sách phân cấp trong bản xem trước và liên kết biểu đồ tuần tự theo mã use case nếu đã có hình.
