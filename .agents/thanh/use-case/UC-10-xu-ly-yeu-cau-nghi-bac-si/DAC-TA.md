### UC-10 – Quản lý phòng khám xử lý yêu cầu nghỉ của bác sĩ

**Bảng UC-10. Đặc tả trường hợp xử lý yêu cầu nghỉ của bác sĩ**

| Trường | Nội dung |
| --- | --- |
| Tên | Quản lý phòng khám xử lý yêu cầu nghỉ của bác sĩ |
| Mô tả | Quản lý xem các yêu cầu nghỉ ca do bác sĩ gửi. Quản lý duyệt, từ chối hoặc hủy quyết định nghỉ đã duyệt theo trạng thái yêu cầu. |
| Tác nhân | Quản lý phòng khám (`CLINIC_MANAGER`). |
| Điều kiện tiên quyết | Quản lý đã đăng nhập và có quyền truy cập mục “Đơn xin nghỉ ca”. |
| Kết quả sau | Yêu cầu được duyệt, từ chối hoặc hủy theo thao tác hợp lệ. Khi duyệt thành công, khoảng nghỉ được ghi nhận và giờ của ca không còn cho người bệnh đặt. |
| Luồng sự kiện chính | 1. Quản lý mở mục “Đơn xin nghỉ ca”.<br>2. Hệ thống hiển thị danh sách “Yêu cầu nghỉ ca”, gồm bác sĩ, ngày và giờ ca, lý do, ghi chú, trạng thái và các thao tác phù hợp.<br>3. Quản lý xem thông tin yêu cầu cần xử lý.<br>4. Quản lý thực hiện một trong các trường hợp sau.<br><br>&emsp;**4a. Duyệt yêu cầu đang chờ**<br>&emsp;1. Quản lý chọn “Duyệt nghỉ” trên yêu cầu chờ duyệt.<br>&emsp;2. Hệ thống kiểm tra yêu cầu, ca và lịch hẹn liên quan.<br><br>&emsp;**4b. Từ chối yêu cầu đang chờ**<br>&emsp;1. Quản lý nhập lý do từ chối và chọn “Từ chối”.<br><br>&emsp;**4c. Hủy quyết định nghỉ đã duyệt**<br>&emsp;1. Quản lý chọn “Xem lịch sử” và tìm yêu cầu đã duyệt.<br>&emsp;2. Hệ thống hiển thị yêu cầu cùng thao tác “Hủy duyệt”.<br>&emsp;3. Quản lý nhập lý do hủy và chọn “Hủy duyệt”.<br><br>5. Hệ thống lưu quyết định hợp lệ, tải lại danh sách yêu cầu và dữ liệu lịch làm việc, sau đó hiển thị thông báo tương ứng. |
| Ngoại lệ | **2a.** Nếu không tải được yêu cầu, hệ thống hiển thị lỗi; quản lý có thể chọn “Làm mới”.<br>**4a.2a.** Nếu ca đã có lịch hẹn còn hiệu lực trùng thời gian, hệ thống chưa duyệt nghỉ, thông báo cần xử lý lịch hẹn và hiển thị danh sách liên quan khi tải được. Quản lý phối hợp xử lý lịch rồi thử duyệt lại.<br>**4a.2b.** Nếu không kiểm tra được lịch hẹn hoặc ca không còn hợp lệ, hệ thống báo lỗi và chưa duyệt yêu cầu.<br>**4b.1a, 4c.3a.** Nếu lý do từ chối hoặc hủy ít hơn ba ký tự sau khi bỏ khoảng trắng, hệ thống yêu cầu nhập lại lý do.<br>**5a.** Nếu yêu cầu đã thay đổi trạng thái hoặc phiên bản, hệ thống báo lỗi và tải lại danh sách. |

**Trường hợp liên quan.** UC-09 mô tả bác sĩ gửi hoặc rút yêu cầu. UC-08 mô tả quản lý lịch và ca làm việc. [Đối chiếu](DOI-CHIEU.md)
