---
name: datn-vp-class
description: Tạo class diagram UML mục 4.4 theo phong cách Visual Paradigm từ class, interface hoặc model đang được khai báo trong mã, giữ nguyên tên, thành viên và quan hệ.
---

# Biểu đồ lớp cho mục 4.4

**TÔN CHỈ LÀ MAP 100% GIỐNG CODE!**

Áp dụng [phạm vi báo cáo Chương 4](../datn-chapter4/SKILL.md#phạm-vi-báo-cáo) trước khi đối chiếu mã nguồn.

1. Đọc khai báo trong phạm vi cần vẽ. Với biểu đồ thực thể, chọn model có [điểm sử dụng trong luồng đang hoạt động](../datn-chapter4/references/map-code.md#phạm-vi-model-và-bảng-trong-hình-báo-cáo). Với biểu đồ lớp phần mềm, lấy class/interface cùng các thành viên và chữ ký đã khai báo. Giữ nguyên tên, kiểu, dấu tùy chọn, kiểu mảng, visibility và chữ ký áp dụng trong code. Ví dụ, Prisma khai báo `Account.id` là `String` với `@db.Uuid`. `accounts.id` có kiểu vật lý `UUID` ở ERD.
2. Vẽ `extends`, `implements`, dependency, association và bội số dựa trên khai báo hoặc lời gọi có thật. Với Prisma, đọc hai phía của quan hệ, dấu `?`/`[]`, `@relation`, các trường khóa và ràng buộc. Dùng model `Account` làm tên trên class diagram và `@@map("accounts")` để đối chiếu ERD. Tên trường `...Id` chỉ xác nhận một quan hệ khi code chứng minh đích của tham chiếu. Ký hiệu aggregation/composition cần bằng chứng về quan hệ toàn thể-bộ phận trong mô hình.
3. Nhóm lớp theo service thực sự chứa khai báo. Giữ đích của mỗi liên kết đã kiểm chứng trên hình chi tiết hoặc trong hình theo luồng. Rà các lớp đang đứng riêng theo [quy tắc đối chiếu mã](../datn-chapter4/references/map-code.md). Dùng [mẫu PlantUML](assets/class.puml) cho nền trắng và hộp lam nhạt. Mỗi đường quan hệ, kể cả nét đứt và đường tự nối, phải có lối đi riêng theo góc 90° và tránh giao cắt theo [quy tắc bố cục](../datn-chapter4/references/render.md#bố-cục-đường-nối).
4. Bỏ ô chú giải khỏi mọi biểu đồ lớp, kể cả hình tổng quan và hình tách theo luồng. Loại khối `legend … endlegend` khỏi nguồn PlantUML trước khi render. Giải nghĩa nét liền, nét đứt và dẫn nguồn quan hệ trong `DANH-MUC-HINH.md` hoặc `DOI-CHIEU-QUAN-HE.md`. Giữ ký hiệu và nhãn trên từng đường nối.
5. Ghi cặp `.puml` và `.svg` vào thư mục người dùng chọn hoặc `.agents/skills/datn-chapter4/output/class/`. Dẫn nguồn cho khai báo và quan hệ rồi áp dụng [quy tắc đối chiếu mã](../datn-chapter4/references/map-code.md) và [quy trình render](../datn-chapter4/references/render.md). Kiểm tra SVG sau render để xác nhận đã bỏ ô chú giải.
