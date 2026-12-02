# Bộ skill làm bảng đặc tả và biểu đồ chương 4

**TÔN CHỈ LÀ MAP 100% GIỐNG CODE!** Lấy actor, tên class/model, bảng, cột và quan hệ từ phiên bản code đang làm báo cáo. Dùng báo cáo mẫu cho cách trình bày.

Mở Codex tại thư mục gốc repository và dán một trong các lệnh dưới đây vào chat. Codex tìm các skill trong `.agents/skills/`. Trong CLI có thể gõ `$` hoặc `/skills` để chọn. Nếu danh sách chưa cập nhật, mở lại Codex. [Tài liệu Codex](https://learn.chatgpt.com/docs/build-skills)

## Thư mục kết quả

Các skill mặc định lưu vào `.agents/skills/datn-chapter4/output/`. Mở [DANH-MUC-HINH.md](datn-chapter4/output/DANH-MUC-HINH.md) để xem bộ biểu đồ của dự án này. Mỗi biểu đồ có ảnh `.svg` và mã `.puml` cùng tên.

| Thư mục | Nội dung |
| --- | --- |
| `use-case/` | Bảng đặc tả mục 4.2.2 trong `DAC-TA-USE-CASE.md` khi chạy skill. [Xem mẫu bảng tiếp nhận](datn-use-case-spec/references/bang-mau.md) |
| [class/](datn-chapter4/output/class/) | Biểu đồ lớp mục 4.4 |
| [sequence/](datn-chapter4/output/sequence/) | Biểu đồ tuần tự mục 4.5 |
| [erd/](datn-chapter4/output/erd/) | Sơ đồ cơ sở dữ liệu mục 4.6 |

## Tạo trọn bộ

```text
$datn-chapter4 Tạo bảng đặc tả use case, biểu đồ lớp, biểu đồ tuần tự và ERD cho chương 4. Giữ nguyên role, class/model, bảng, cột và quan hệ từ code hiện tại. Dùng Báo cáo DATN cho cách trình bày. Lưu vào thư mục output của skill.
```

Agent dùng cùng mã use case để đối chiếu bảng và biểu đồ tuần tự. Nếu chương 4 đã có danh sách use case, đính kèm hoặc chỉ đường dẫn trong prompt. Muốn làm cả phụ lục, thêm “Tạo cả bảng được dẫn sang Phụ lục A và biểu đồ tuần tự được dẫn sang Phụ lục B”.

## Tạo từng loại

| Lệnh dán vào Codex | Kết quả |
| --- | --- |
| `$datn-use-case-spec Viết bảng đặc tả mục 4.2.2 theo từng thao tác, màn hình, nhóm dữ liệu và trường thực tế. Gắn ngoại lệ với số bước.` | Bảng hai cột có luồng chi tiết bằng ngôn ngữ nghiệp vụ. |
| `$datn-vp-class Tạo biểu đồ lớp phân hệ lịch hẹn theo code.` | Class/model, thành viên và liên kết đúng với khai báo. |
| `$datn-vp-sequence Tạo biểu đồ tuần tự cho luồng đặt lịch khám.` | Role, component, handler, route, thông điệp và nhánh theo code. |
| `$datn-vp-erd Tạo ERD từ Prisma và migrations của repository này.` | Tên bảng/cột vật lý, kiểu dữ liệu, khóa và bội số đúng với DDL. |

## Dùng kết quả

- Mở bản xem trước của `DAC-TA-USE-CASE.md` để đọc các bảng và danh sách phân cấp. Thêm “Xuất thêm DOCX” nếu cần tệp Word.
- `.svg` để chèn vào Word. Thêm “Xuất thêm PNG” nếu cần ảnh raster.
- `.puml` để sửa và render lại. Có thể mở mã trong VPasCode của Visual Paradigm. [VPasCode](https://www.visual-paradigm.com/features/vpascode/)
- Nếu cần file project `.vpp`, thêm “Xuất project Visual Paradigm Desktop .vpp” vào prompt. Bước nhập và lưu project cần Visual Paradigm Desktop. [Quy trình VPasCode → Desktop](https://s.visual-paradigm.com/features/export-diagrams-from-vpascode-to-vp-desktop/)
