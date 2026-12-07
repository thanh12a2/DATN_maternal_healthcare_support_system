### UC-13 – Thai phụ xem và quản lý thông báo

**Bảng UC-13. Đặc tả trường hợp thai phụ xem và quản lý thông báo**

| Trường | Nội dung |
| --- | --- |
| Tên | Thai phụ xem và quản lý thông báo |
| Mô tả | Thai phụ mở hộp thư để xem các cập nhật trong hệ thống. Thai phụ có thể đánh dấu thông báo đã đọc hoặc xóa toàn bộ thông báo trong hộp thư. |
| Tác nhân | Thai phụ (`PATIENT`). |
| Điều kiện tiên quyết | Thai phụ đã đăng nhập. |
| Kết quả sau | Hộp thư được hiển thị; khi thao tác cập nhật thành công, trạng thái đã đọc hoặc danh sách thông báo được cập nhật theo lựa chọn. |
| Luồng sự kiện chính | 1. Thai phụ chọn chuông “Thông báo” hoặc mở mục “Thông báo & Hóa đơn”.<br>2. Hệ thống hiển thị hộp thư gồm tiêu đề, nội dung, thời gian, dấu “Mới” đối với mục chưa đọc và các thao tác phù hợp.<br>3. Thai phụ xem thông báo và chọn một trong các trường hợp dưới đây.<br><br>&emsp;**3a. Đánh dấu hoặc mở một thông báo**<br>&emsp;1. Thai phụ chọn “Đánh dấu đã đọc” hoặc “Xem lịch hẹn” tại thông báo tương ứng.<br>&emsp;2. Hệ thống cập nhật trạng thái đã đọc nếu mục chưa đọc và chuyển tới lịch hẹn đối với thông báo lịch hẹn hoặc hàng chờ.<br><br>&emsp;**3b. Đánh dấu tất cả đã đọc**<br>&emsp;1. Thai phụ chọn “Đánh dấu tất cả đã đọc”.<br>&emsp;2. Hệ thống cập nhật trạng thái và tải lại hộp thư.<br><br>&emsp;**3c. Xóa tất cả thông báo**<br>&emsp;1. Thai phụ chọn “Xóa tất cả”.<br>&emsp;2. Hệ thống hiển thị câu hỏi “Xóa tất cả thông báo?” và thông báo thao tác áp dụng cho mọi trang.<br>&emsp;3. Thai phụ xác nhận “Xóa tất cả”.<br>&emsp;4. Hệ thống xóa thông báo trong hộp thư và tải lại dữ liệu, số chưa đọc. |
| Ngoại lệ | **2a.** Nếu tải không thành công, hệ thống hiển thị “Không thể tải thông báo. Vui lòng thử lại.” và nút “Thử lại”.<br>**2b.** Nếu hộp thư trống, hệ thống hiển thị “Chưa có thông báo”.<br>**3a.1a, 3b.1a.** Nếu cập nhật trạng thái thất bại, hệ thống hiển thị lỗi để thai phụ thử lại.<br>**3c.3a.** Nếu chọn “Hủy”, hệ thống đóng xác nhận và giữ nguyên các thông báo.<br>**3c.3b.** Nếu xóa thất bại, hệ thống thông báo không thể xóa để thai phụ thử lại. |

[Bằng chứng đối chiếu UC-13](DOI-CHIEU.md)
