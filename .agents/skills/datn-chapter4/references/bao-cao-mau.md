# Chương 4 trong Báo cáo DATN

Nguồn là chương “Phân tích yêu cầu và thiết kế hệ thống” trong `Báo cáo DATN.docx` về IELTS. Dùng các mục dưới đây để tham khảo bố cục, ký hiệu, màu và caption. Để chọn actor, tên, thuộc tính, quan hệ và mức chi tiết của dự án đích, áp dụng [quy tắc đối chiếu mã](map-code.md).

## Mục 4.2.2 · Đặc tả use case

Bảng 2 và Bảng 3 dùng hai cột, với tên trường hợp, mô tả, tác nhân, điều kiện tiên quyết, kết quả sau, luồng sự kiện chính và ngoại lệ. Các nhánh ngoại lệ thường tham chiếu bước chính, ví dụ `4a`. Caption đặt phía trên bảng. Các bảng chi tiết dẫn sang Phụ lục A khi báo cáo sắp xếp như vậy. [Mẫu bảng tiếp nhận](../../datn-use-case-spec/references/bang-mau.md)

## Mục 4.4–4.6 · Biểu đồ

| Mục | Hình | Nội dung trong mẫu |
| --- | --- | --- |
| 4.4 | 15 | Biểu đồ lớp tổng quan, có tên lớp, khóa chính và quan hệ |
| 4.5.1 | 16 | Người học đăng ký tài khoản |
| 4.5.2 | 17 | Người dạy đăng ký tài khoản |
| 4.5.3 | 18 | Đăng nhập |
| 4.5.4 | 19 | Quản trị viên xem chi tiết học viên |
| 4.5.5 | 20 | Quản trị viên cập nhật thông tin học viên |
| 4.5.6 | 21 | Quản trị viên xem chi tiết giáo viên |
| 4.5.13 | 22 | Quản trị viên xem chi tiết khóa học |
| 4.5.14 | 23 | Quản trị viên tạo khóa học |
| 4.5.21 | 24 | Quản trị viên xem chi tiết bài thi |
| 4.5.22 | 25 | Quản trị viên tạo bài thi |
| 4.5.23 | 26 | Học viên đăng ký gói khóa học |
| 4.5.24 | 27 | Học viên học khóa học |
| 4.5.25 | 28 | Học viên làm bài kiểm tra đọc hoặc nghe |
| 4.5.26 | 29 | Học viên làm bài kiểm tra nói hoặc viết |
| 4.5.31 | 30 | Học viên sử dụng AI Assistant |
| 4.5.34 | 31 | Giáo viên chấm điểm bài thi |
| 4.6 | 32 | ERD tổng quan có tên bảng, khóa chính, khóa ngoại, kiểu và quan hệ |

Chương có 18 hình thuộc ba loại trên. Mục 4.2 có Hình 14 là use case tổng quan và các bảng đặc tả. Mục 4.5 có thêm 19 mục dẫn sang Hình B.1–B.19 ở Phụ lục B. Những tham chiếu này giải thích các khoảng trống trong số tiểu mục. Mục 4.6 đặt ERD trước các bảng mô tả cột chi tiết.

## Dấu hiệu nhận biết khi duyệt hình

- Hình 15 dùng các hộp chữ nhật lam nhạt, tên đậm, ngăn khóa chính và đường liên kết chủ yếu ngang/dọc. Bội số nằm sát đầu nối.
- Hình 18 và Hình 30 cho thấy bộ ký hiệu actor, boundary, control và entity. Các hình tuần tự có biểu tượng và activation lam nhạt, lifeline nét đứt, thông điệp đánh số từ trên xuống và phản hồi có nét đứt.
- Hình 32 dùng tiêu đề bảng xanh đậm chữ trắng, thân bảng xám nhạt và đường nối crow’s foot. Các khóa và kiểu dữ liệu vẫn đọc được khi chèn vào báo cáo.
- Caption nằm dưới hình trong Word. Đặt caption trong danh mục hình để cùng một ảnh có thể dùng ở các tài liệu khác nhau.

## Kiến trúc mô tả trong mẫu

Mục 4.3.2 và Hình 33 ở mục 5.1.1 mô tả hệ thống IELTS với Next.js, backend nghiệp vụ NestJS tập trung và dịch vụ AI FastAPI. Đoạn về Account Service, Diagram Service và Chatbot Service ở chương 6 thuộc đề tài thiết kế ERD có công nghệ và nghiệp vụ khác. Khi áp dụng mẫu cho dự án chăm sóc thai sản, lấy ranh giới, giao tiếp và quyền sở hữu dữ liệu theo [kiến trúc thực tế của repository](microservices.md).
