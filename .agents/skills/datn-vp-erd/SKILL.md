---
name: datn-vp-erd
description: Tạo ERD vật lý mục 4.6 theo Báo cáo DATN từ schema và migration của hệ thống, giữ tên bảng, cột, kiểu, khóa và bội số đúng với database đã khai báo.
---

# Sơ đồ cơ sở dữ liệu cho mục 4.6

**TÔN CHỈ LÀ MAP 100% GIỐNG CODE!**

Áp dụng [phạm vi báo cáo Chương 4](../datn-chapter4/SKILL.md#phạm-vi-báo-cáo) trước khi đối chiếu mã nguồn.

1. Xác định datasource theo cấu hình được sử dụng. Đọc schema ORM và trạng thái cuối của chuỗi migrations/DDL. Giữ tên bảng/cột vật lý qua `@@map`/`@map`, kiểu database chính xác, nullability và giá trị mặc định đã khai báo. Ghi rõ chỗ ORM và migration lệch nhau theo [quy tắc đối chiếu mã](../datn-chapter4/references/map-code.md).
2. Với ERD báo cáo, chọn bảng có [điểm sử dụng trong luồng đang hoạt động](../datn-chapter4/references/map-code.md#phạm-vi-model-và-bảng-trong-hình-báo-cáo). Trong phạm vi đã chọn, hiện đủ bảng và cột, PK, FK, UNIQUE, khóa ghép và bảng nối thực tế. Dùng `<<PK>>`, `<<FK>>`, `<<PK, FK>>` hoặc `<<UK>>` theo ràng buộc thật. Khi bảng nhiều cột, chia hình chi tiết hoặc để metadata dài trong ghi chú đi kèm. Với yêu cầu hình tổng quan, đặt link đến hình chi tiết hoặc dữ liệu nguồn.
3. Tính bội số crow’s foot theo FK thật, `NOT NULL`, `MATCH` và tính duy nhất của cột/bộ cột FK. Khi đặt cha bên trái, `||` là đúng một và `|o` là không hoặc một. Ở đầu con, `o|` là không hoặc một và `o{` là không hoặc nhiều. Giữ đúng tên ràng buộc, bộ cột nguồn/đích và quy tắc `ON DELETE`/`ON UPDATE` trong hình hoặc ghi chú theo phạm vi. Ghi `UNIQUE` ghép cho cả bộ cột.
4. Nhóm theo [database sở hữu](../datn-chapter4/references/microservices.md). Vẽ chân quạ cho ràng buộc đã có trong DDL. Vẽ tham chiếu ứng dụng, trigger và luồng dữ liệu đã kiểm chứng bằng mũi tên nét đứt. Giải nghĩa ký hiệu trong danh mục hình hoặc bảng đối chiếu, bỏ hộp chú giải trong ERD. Rà bảng đứng riêng và giữ đích của đường nối xuyên service theo [quy tắc đối chiếu mã](../datn-chapter4/references/map-code.md). Ghi tình trạng sử dụng của bảng đứng riêng trong tài liệu đối chiếu, bỏ ghi chú trực tiếp trên hình nếu ghi chú chỉ xác nhận bảng có trong schema và migration.
5. Dựa trên [mẫu PlantUML](assets/erd.puml). Giữ nền trắng, tiêu đề xanh đậm `#326896` chữ trắng, thân bảng xám rất nhạt, đường nối mảnh và rõ. Mỗi đường quan hệ, kể cả FK chân quạ, nét đứt và đường tự nối, phải có lối đi riêng theo góc 90° và tránh giao cắt theo [quy tắc bố cục](../datn-chapter4/references/render.md#bố-cục-đường-nối).
6. Ghi cặp `.puml` và `.svg` vào thư mục người dùng chọn hoặc `.agents/skills/datn-chapter4/output/erd/`. Caption gợi ý là “Sơ đồ thiết kế cơ sở dữ liệu”. Áp dụng [quy trình render và kiểm tra](../datn-chapter4/references/render.md).
