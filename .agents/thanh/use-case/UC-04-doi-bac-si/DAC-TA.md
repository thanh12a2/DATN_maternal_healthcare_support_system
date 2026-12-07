### UC-04 – Lễ tân đổi bác sĩ cho lịch hẹn

**Bảng UC-04. Đặc tả trường hợp lễ tân đổi bác sĩ cho lịch hẹn**

| Trường | Nội dung |
| --- | --- |
| Tên | Lễ tân đổi bác sĩ cho lịch hẹn |
| Mô tả | Lễ tân chọn bác sĩ khác phụ trách lịch hẹn trong cùng khung giờ. Sau khi lưu, lịch thể hiện bác sĩ được phân công mới. |
| Tác nhân | Lễ tân (`RECEPTIONIST`). |
| Điều kiện tiên quyết | Lễ tân đã đăng nhập, có quyền xử lý và đã tìm được lịch ở trạng thái `BOOKED` hoặc `REASSIGNMENT_REQUIRED`. |
| Kết quả sau | Lịch được gán cho bác sĩ mới, giữ thời gian khám và có trạng thái `BOOKED`. Lễ tân có thể xem lại thông tin lịch. |
| Luồng sự kiện chính | 1. Lễ tân tìm người bệnh và chọn “Dời lịch / Đổi bác sĩ” tại lịch cần điều phối.<br>2. Hệ thống mở cửa sổ “Dời lịch khám & Điều phối bác sĩ”, hiển thị mã lịch, dịch vụ, thời gian hiện tại, bác sĩ hiện tại, ngày khám mới, bác sĩ và phòng khám phụ trách, khung giờ khám, lý do thay đổi lịch hẹn.<br>3. Lễ tân chọn bác sĩ khác trong mục “Bác sĩ & Phòng khám phụ trách”.<br>4. Hệ thống hiển thị các khung giờ theo bác sĩ được chọn, gồm giờ khả dụng, giờ đang chọn và giờ đã kín lịch.<br>5. Lễ tân giữ ngày và khung giờ hiện tại, chọn lý do thay đổi và nhấn “Xác nhận dời lịch”.<br>6. Hệ thống kiểm tra điều kiện xử lý và cập nhật bác sĩ phụ trách.<br>7. Hệ thống đóng cửa sổ, hiển thị thông báo “Đã dời lịch khám thành công!” và làm mới thông tin lịch. |
| Ngoại lệ | **4a.** Nếu giờ hiện tại không thuộc các khung giờ của bác sĩ mới hoặc đã kín theo dữ liệu đang hiển thị, hệ thống có thể tự chọn giờ khả dụng đầu tiên. Lễ tân cần kiểm tra lại giờ trước khi xác nhận.<br>**5a.** Nếu lễ tân thay đổi ngày hoặc khung giờ, hệ thống xử lý theo use case dời lịch UC-02.<br>**5b.** Nếu giữ nguyên cả bác sĩ và thời gian, hệ thống đóng cửa sổ và có thể hiển thị thông báo thành công dù lịch không thay đổi.<br>**5c.** Nếu thiếu ngày, bác sĩ, giờ hoặc lý do, hệ thống hiển thị lỗi tại trường tương ứng để lễ tân bổ sung.<br>**6a.** Nếu bác sĩ không đủ điều kiện chuyên khoa, lịch đã thay đổi hoặc hồ sơ tiếp đón đang được xử lý bởi người khác, yêu cầu có thể bị từ chối. Lễ tân xem thông báo và kiểm tra lại lịch trước khi thử lại. |

[Đối chiếu mã nguồn](DOI-CHIEU.md)
