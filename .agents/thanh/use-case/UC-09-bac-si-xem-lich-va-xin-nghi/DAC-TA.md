### UC-09 – Bác sĩ xem lịch làm việc và gửi yêu cầu nghỉ

**Bảng UC-09. Đặc tả trường hợp bác sĩ xem lịch làm việc và gửi yêu cầu nghỉ**

| Trường | Nội dung |
| --- | --- |
| Tên | Bác sĩ xem lịch làm việc và gửi yêu cầu nghỉ |
| Mô tả | Bác sĩ xem lịch và thời gian bận trong phạm vi ngày hoặc tuần. Bác sĩ có thể gửi yêu cầu nghỉ cho ca đã được xếp hoặc rút yêu cầu đang chờ duyệt. |
| Tác nhân | Bác sĩ (`DOCTOR`). |
| Điều kiện tiên quyết | Bác sĩ đã đăng nhập và có hồ sơ bác sĩ. |
| Kết quả sau | Lịch và thời gian bận được hiển thị. Nếu gửi thành công, yêu cầu nghỉ được ghi nhận ở trạng thái chờ duyệt; nếu rút thành công, yêu cầu chuyển sang đã hủy. |
| Luồng sự kiện chính | 1. Bác sĩ mở mục “Lịch làm việc”.<br>2. Hệ thống hiển thị bộ lọc “Ngày bắt đầu”, “Phạm vi”, danh sách “Lịch và thời gian bận” và mục “Xin nghỉ ca làm”.<br>3. Bác sĩ chọn ngày bắt đầu và phạm vi ngày hoặc tuần cần xem.<br>4. Hệ thống hiển thị các khoảng thời gian, trạng thái “Bận” hoặc “Khả dụng” và phòng tương ứng nếu có.<br>5. Khi cần xử lý yêu cầu nghỉ, bác sĩ thực hiện một trong các trường hợp sau.<br><br>&emsp;**5a. Gửi yêu cầu nghỉ**<br>&emsp;1. Bác sĩ chọn ngày nghỉ.<br>&emsp;2. Hệ thống hiển thị các ca đã xếp phù hợp trong ngày để chọn.<br>&emsp;3. Bác sĩ chọn ca làm, lý do, có thể nhập ghi chú và nhấn “Gửi yêu cầu”.<br>&emsp;4. Hệ thống ghi nhận yêu cầu chờ duyệt, cập nhật danh sách “Yêu cầu của tôi” và thông báo ca vẫn khả dụng đến khi quản lý duyệt.<br><br>&emsp;**5b. Rút yêu cầu nghỉ**<br>&emsp;1. Bác sĩ chọn “Rút đơn” tại yêu cầu đang chờ duyệt.<br>&emsp;2. Hệ thống cập nhật danh sách yêu cầu và thông báo “Đã rút yêu cầu nghỉ ca.”. |
| Ngoại lệ | **2a.** Nếu không tải được dữ liệu lịch, hệ thống hiển thị lỗi và nút “Thử lại”.<br>**4a.** Nếu không có khoảng khả dụng trong thời gian đã chọn, hệ thống thông báo và bác sĩ có thể chọn ngày khác.<br>**5a.2a.** Nếu ngày đã chọn không có ca hợp lệ, danh sách không có ca để chọn và nút “Gửi yêu cầu” chưa được bật.<br>**5a.3a.** Nếu bác sĩ không còn hoạt động, ca đã bắt đầu, không còn hợp lệ hoặc đã có yêu cầu chờ duyệt hay đã duyệt cho cùng ca, hệ thống từ chối và hiển thị lỗi.<br>**5b.1a.** Nếu yêu cầu đã thay đổi trạng thái, ca đã kết thúc hoặc bác sĩ không còn quyền rút, hệ thống báo lỗi và chưa ghi nhận thao tác. |

**Trường hợp liên quan.** UC-08 mô tả quản lý xếp ca. UC-10 mô tả quản lý xử lý yêu cầu nghỉ. [Đối chiếu](DOI-CHIEU.md)
