### UC-07 – Bác sĩ gọi số tiếp theo

**Bảng UC-07. Đặc tả trường hợp bác sĩ gọi số tiếp theo**

| Trường | Nội dung |
| --- | --- |
| Tên | Bác sĩ gọi số tiếp theo |
| Mô tả | Bác sĩ gọi lượt người bệnh tiếp theo từ hàng chờ khám. Hệ thống chọn một lượt đủ điều kiện và hiển thị thông báo gọi số. |
| Tác nhân | Bác sĩ (`DOCTOR`). |
| Điều kiện tiên quyết | Bác sĩ đã đăng nhập và có thể truy cập bàn khám. Hệ thống có công đoạn hàng chờ được chọn để gọi lượt. |
| Kết quả sau | Một lượt chờ được chọn chuyển sang `CALLED` và thông tin số vừa gọi được hiển thị. |
| Luồng sự kiện chính | 1. Bác sĩ mở bàn khám và xem thông tin hàng chờ.<br>2. Hệ thống hiển thị các lượt khám và nút “Gọi số tiếp theo”.<br>3. Bác sĩ chọn “Gọi số tiếp theo”.<br>4. Hệ thống chọn một lượt đang chờ, ghi nhận lần gọi và chuyển lượt sang trạng thái đã gọi.<br>5. Hệ thống thông báo số phiếu được mời vào phòng khám và tải lại dữ liệu bàn khám. |
| Ngoại lệ | **3a.** Nếu chưa cấu hình công đoạn hàng đợi, màn hình cảnh báo “Chưa cấu hình hàng đợi cho phòng khám này.”<br>**4a.** Nếu không còn lượt đủ điều kiện, màn hình thông báo “Hàng đợi hiện tại không còn bệnh nhân nào đang chờ.”<br>**4b.** Nếu lượt vừa được người khác xử lý hoặc việc gọi số thất bại, màn hình hiển thị lỗi và bác sĩ kiểm tra lại hàng chờ. |

**Trường hợp liên quan.** Sau khi gọi, bác sĩ có thể mở ca khám và bắt đầu khám theo UC-13 của tài liệu use case tổng thể trước đây. [Đối chiếu](DOI-CHIEU.md)
