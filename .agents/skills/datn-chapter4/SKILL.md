---
name: datn-chapter4
description: Tạo bảng đặc tả use case, biểu đồ lớp, biểu đồ tuần tự và ERD chương 4 từ mã nguồn thực tế, giữ nguyên actor, class, dữ liệu và quan hệ của hệ thống. Dùng bố cục Báo cáo DATN, hỗ trợ kiến trúc microservice.
---

# Tạo bảng đặc tả và biểu đồ chương 4

**TÔN CHỈ LÀ MAP 100% GIỐNG CODE!**

**CODE LÀ TIÊN QUYẾT.** Chỉ đưa vào bảng và sơ đồ những gì có bằng chứng trực tiếp trong code của phiên bản đang mô tả. Với Class và ERD báo cáo, mỗi model hoặc bảng dữ liệu cần có điểm sử dụng trong luồng đang hoạt động.

## Phạm vi báo cáo

Loại vai trò `NURSE` (điều dưỡng) khỏi toàn bộ phần tổng quan, đặc tả, biểu đồ và bản xuất của dự án. Bỏ các luồng, lớp, bảng và quan hệ chỉ phục vụ vai trò này. Với chức năng dùng chung, chỉ mô tả tác nhân và nhánh còn thuộc phạm vi, giữ đúng tên, dữ liệu và hành vi của mã nguồn. Rà cả tài liệu nguồn lẫn bản xuất trước khi bàn giao.

## Quy trình

1. Áp dụng [quy tắc đối chiếu mã](references/map-code.md) cho mọi bảng và hình. Dùng [báo cáo mẫu](references/bao-cao-mau.md) để lấy ký hiệu, bố cục, màu và cách đặt caption. Lấy tên, mô hình, quan hệ và hành vi từ code của repository đích. Áp dụng [quy tắc microservice](references/microservices.md) theo ranh giới thực tế.
2. Xác định phạm vi từ yêu cầu và danh sách use case của báo cáo đích. Nếu chỉ có repository, kiểm kê các mục tiêu nghiệp vụ có điểm vào truy được đến implementation, nhóm theo vai trò hoặc phân hệ. Giữ mã use case và số bảng/hình đã có. Tách hình theo phân hệ khi cần để thể hiện đủ chi tiết trong phạm vi.
3. Thực hiện các hạng mục thuộc phạm vi bằng các skill bên dưới. Với yêu cầu trọn bộ, làm bảng đặc tả trước rồi dùng cùng mã use case, tên thành phần và nguồn để vẽ hình. Đọc trực tiếp các `SKILL.md` sibling nếu chúng chưa được nạp.

   - Mục 4.2.2 theo [datn-use-case-spec](../datn-use-case-spec/SKILL.md). Kiểm kê theo mục tiêu tác nhân. Viết luồng chính theo từng thao tác và phản hồi, liệt kê các nhóm thông tin và trường thực tế ngay dưới bước tương ứng. Lưu bảng tại `use-case/DAC-TA-USE-CASE.md`.
   - Mục 4.4 theo [datn-vp-class](../datn-vp-class/SKILL.md). Dùng tên class hoặc model và các khai báo của chúng trong code.
   - Mục 4.5 theo [datn-vp-sequence](../datn-vp-sequence/SKILL.md). Đối chiếu actor, điều kiện, nhánh và kết quả với bảng mục 4.2.2. Gắn mã use case vào danh mục hình, kể cả khi bảng và hình nằm ở phụ lục khác nhau.
   - Mục 4.6 theo [datn-vp-erd](../datn-vp-erd/SKILL.md). Dùng tên vật lý và ràng buộc của từng database. Đối chiếu lớp/model với bảng qua mapping đã khai báo, ví dụ `Account` → `accounts`.

4. Ghi vào thư mục `output/` của skill này (`.agents/skills/datn-chapter4/output/` trong repository) hoặc đường dẫn người dùng chọn. Dùng `class/`, `sequence/`, `erd/` và `appendix-b/` khi có phụ lục. Đặt cặp tệp cùng basename, ví dụ `hinh-18-dang-nhap.puml` và `hinh-18-dang-nhap.svg` khi số hình 18 đúng với báo cáo đích. Nếu chưa có số hình của báo cáo đích, dùng slug theo mục, ví dụ `4-5-dang-nhap.puml`. Giữ các số hình đã chốt trong báo cáo đích.
5. Tạo `DANH-MUC-HINH.md` nếu có hình. Mỗi dòng có mục, caption, link ảnh và nguồn dự án. Liên kết bảng ↔ biểu đồ tuần tự theo mã use case nếu tạo cả hai. Ghi mục thiếu bằng chứng bên ngoài hình khi cần giải thích phạm vi.
6. Đối chiếu từng actor, model, bảng, quan hệ và nhánh với nguồn. Sửa chênh lệch giữa bảng, hình và code trong phạm vi yêu cầu. Ghi rõ phần thiếu nguồn hoặc khác phiên bản. Áp dụng [quy tắc bố cục và kiểm tra SVG](references/render.md#bố-cục-đường-nối) cho toàn bộ hình trước khi bàn giao.
