### UC-12 – Thai phụ theo dõi lịch hẹn, phiếu hẹn và lượt chờ

**Bảng UC-12. Đặc tả trường hợp thai phụ theo dõi lịch hẹn, phiếu hẹn và lượt chờ**

| Trường | Nội dung |
| --- | --- |
| Tên | Thai phụ theo dõi lịch hẹn, phiếu hẹn và lượt chờ |
| Mô tả | Thai phụ xem các lịch hẹn của mình và mở phiếu hẹn để theo dõi thông tin khám. Khi đã có dữ liệu lượt chờ, số thứ tự và trạng thái liên quan cũng được hiển thị cùng lịch. |
| Tác nhân | Thai phụ (`PATIENT`). |
| Điều kiện tiên quyết | Thai phụ đã đăng nhập và có lịch hẹn để theo dõi trong luồng chính. |
| Kết quả sau | Thai phụ xem được thông tin lịch, phiếu hẹn và thông tin lượt chờ khi dữ liệu đã được ghi nhận. |
| Luồng sự kiện chính | 1. Thai phụ chọn “Lịch hẹn của tôi”.<br>2. Hệ thống hiển thị danh sách lịch hẹn và các mục “Lịch hẹn sắp tới”, “Lịch sử khám”, “Đã hủy”, “Tất cả”, cùng ô tìm kiếm.<br>3. Thai phụ chọn nhóm lịch hoặc nhập từ khóa để tìm lịch cần xem.<br>4. Hệ thống hiển thị các lịch phù hợp, gồm thông tin tóm tắt, trạng thái và số thứ tự khi đã có.<br>5. Thai phụ chọn “Phiếu hẹn” hoặc “Xem Chi Tiết Phiếu Hẹn” tại lịch cần theo dõi.<br>6. Hệ thống hiển thị phiếu hẹn điện tử, gồm mã lịch, dịch vụ, ngày giờ, bác sĩ, phòng, trạng thái, thông tin thanh toán và thông tin lượt chờ khi có dữ liệu.<br>7. Thai phụ xem thông tin và có thể sao chép mã hoặc chọn “In phiếu hẹn”. |
| Ngoại lệ | **2a.** Nếu không tải được lịch, hệ thống hiển thị lỗi để thai phụ kiểm tra và thử lại.<br>**4a.** Nếu không có lịch phù hợp, hệ thống hiển thị trạng thái không có kết quả.<br>**6a.** Nếu chưa có thông tin lượt chờ hoặc hóa đơn, phiếu vẫn có thể hiển thị thông tin lịch đã tải; không kết luận đã cấp số.<br>**6b.** Nếu phiếu không tồn tại hoặc không thuộc quyền truy cập, hệ thống thông báo không tìm thấy phiếu hẹn. |

[Bằng chứng đối chiếu UC-12](DOI-CHIEU.md)
