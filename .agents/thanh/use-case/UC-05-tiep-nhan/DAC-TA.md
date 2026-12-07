### UC-05 – Lễ tân tiếp nhận người bệnh và xử lý công việc tiếp đón

**Bảng UC-05. Đặc tả trường hợp lễ tân xử lý công việc tiếp đón**

| Trường | Nội dung |
| --- | --- |
| Tên | Lễ tân tiếp nhận người bệnh và xử lý công việc tiếp đón |
| Mô tả | Lễ tân ghi nhận người bệnh đã đến theo lịch hẹn. Sau đó, lễ tân mở công việc tiếp đón và tiếp tục xử lý hồ sơ người bệnh. |
| Tác nhân | Lễ tân (`RECEPTIONIST`). |
| Điều kiện tiên quyết | Lễ tân đã đăng nhập và người bệnh có lịch hẹn trong hệ thống. |
| Kết quả sau | Người bệnh được ghi nhận đã đến; hồ sơ tiếp đón thuộc quyền xử lý của lễ tân và thông tin người bệnh, lịch hẹn liên kết được mở để tiếp tục công việc. |
| Luồng sự kiện chính | 1. Lễ tân tìm người bệnh đến khám theo thông tin tìm kiếm.<br>2. Hệ thống hiển thị thông tin người bệnh và các lịch hẹn tương ứng, gồm dịch vụ, bác sĩ, thời gian và trạng thái lịch.<br>3. Lễ tân chọn “Ghi nhận đến” tại lịch hẹn cần tiếp nhận.<br>4. Hệ thống ghi nhận người bệnh đến và hiển thị thông báo “Đã ghi nhận bệnh nhân đến. Mở case ở chuông công việc để tiếp tục.”<br>5. Lễ tân mở chuông công việc tiếp nhận.<br>6. Hệ thống hiển thị danh sách “Tiếp nhận cần xử lý”, gồm tên người bệnh, mã case, loại tiếp nhận, thời điểm đến, tình trạng hồ sơ và trạng thái xử lý.<br>7. Nếu hồ sơ hiển thị “Chưa nhận”, lễ tân chọn “Nhận xử lý”. Nếu hồ sơ đã hiển thị “Bạn đang xử lý”, lễ tân tiếp tục từ bước 9.<br>8. Hệ thống cập nhật hồ sơ thành “Bạn đang xử lý” và hiển thị “Tiếp tục xử lý”, “Trả lại”.<br>9. Lễ tân chọn “Tiếp tục xử lý”.<br>10. Hệ thống mở thông tin người bệnh và lịch hẹn liên kết để lễ tân tiếp tục công việc. |
| Ngoại lệ | **3a.** Nếu chưa đến ngày hẹn, nút “Ghi nhận đến” tại thẻ người bệnh chưa được bật; lễ tân kiểm tra ngày hẹn.<br>**3b.** Nếu lịch không hợp lệ, hồ sơ đang do người khác xử lý hoặc có thao tác khác đang thực hiện, hệ thống thông báo lỗi; lễ tân kiểm tra lại thông tin trước khi tiếp tục.<br>**6a.** Nếu không tải được danh sách công việc, hệ thống hiển thị lỗi; lễ tân chọn “Làm mới” để tải lại.<br>**7a.** Nếu hồ sơ đã có người khác nhận hoặc đang được xử lý, hệ thống báo lỗi; lễ tân kiểm tra lại trạng thái công việc.<br>**10a.** Nếu không tải được dữ liệu tiếp đón hoặc hồ sơ người bệnh, hệ thống thông báo lỗi; lễ tân kiểm tra và thử lại.<br>**10b.** Nếu không tìm thấy lịch hẹn liên kết, hệ thống cảnh báo và lễ tân kiểm tra hồ sơ người bệnh trước khi tiếp tục. |

**Trường hợp liên quan.** [UC-06](../UC-06-thanh-toan-vien-phi/DAC-TA.md) mô tả xử lý thanh toán viện phí. [Đối chiếu mã nguồn](DOI-CHIEU.md)
