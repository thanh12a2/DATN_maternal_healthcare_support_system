# Sơ đồ tuần tự xuất từ Visual Paradigm

Mở [sequence-nam.vpp](sequence-nam.vpp) bằng **Project → Open**. Các tệp PNG trong thư mục được xuất bằng Visual Paradigm Community Edition 18.1. Các tệp PlantUML và SVG dùng cùng mã UC với [bản đặc tả](dacta-nam.md).

## API Gateway

Sáu sơ đồ UC-02, UC-03, UC-11, UC-12, UC-13 và UC-14 thể hiện luồng HTTP của cấu hình triển khai qua Kong. Frontend gửi yêu cầu đến **API Gateway (Kong)**, Kong chuyển đến controller và chuyển phản hồi về frontend. Từng tệp PlantUML ghi cả đường dẫn công khai và đường dẫn được chuyển tiếp. [Cấu hình Kong](../../../docs/api-specs/kong.yml) · [Cấu hình proxy frontend](../../../frontend/vite.config.ts)

Trong UC-13, dịch vụ bệnh án gọi API dự đoán qua kết nối nội bộ. Trong UC-15, frontend gọi FastAPI qua `VITE_CHATBOT_BASE_URL`, mặc định là `http://localhost:8000`. Cấu hình Kong trong repository chưa khai báo `/api/chat`. [Mã gọi API dự đoán](../../../services/apps/medical-record-service/src/medical/encounter-preterm.service.ts#L95) · [Mã gọi API chatbot](../../../frontend/src/services/chatbot.ts#L150)

## Nhập lại khi sửa PlantUML

1. Trong Visual Paradigm, mở **Help → Install Plugin**, chọn [Sequence-Nam-PUML.zip](Sequence-Nam-PUML.zip) và khởi động lại ứng dụng nếu được yêu cầu.
2. Chọn **Project → Import → Sequence Nam PUML...** rồi chọn tệp `.puml` trong thư mục này.
3. Lưu project rồi xuất ảnh qua **Project → Export**.

Bộ nhập tạo đường đời, thanh kích hoạt và thông điệp tự thân bằng Open API của Visual Paradigm.
