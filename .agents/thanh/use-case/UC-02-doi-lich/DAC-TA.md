### UC-02 – Lễ tân dời lịch khám

**Bảng UC-02. Đặc tả trường hợp lễ tân dời lịch khám**

| Trường | Nội dung |
| --- | --- |
| Tên | Lễ tân dời lịch khám |
| Mô tả | Lễ tân thay đổi thời gian khám của lịch hẹn đã có. Khi dời lịch, lễ tân có thể chọn bác sĩ khác phù hợp với lịch mới. |
| Tác nhân | Lễ tân (`RECEPTIONIST`). |
| Điều kiện tiên quyết | Lễ tân đã đăng nhập, có quyền xử lý lịch hẹn và tìm được lịch đang ở trạng thái `BOOKED` hoặc `REASSIGNMENT_REQUIRED`. |
| Kết quả sau | Lịch hẹn được cập nhật ngày hoặc giờ khám mới, bác sĩ được chọn và trạng thái `BOOKED`. Lễ tân có thể xem lại lịch đã cập nhật. |
| Luồng sự kiện chính | 1. Lễ tân tìm người bệnh và chọn “Dời lịch / Đổi bác sĩ” tại lịch cần thay đổi.<br>2. Hệ thống mở cửa sổ “Dời lịch khám & Điều phối bác sĩ”, hiển thị mã lịch, dịch vụ, thời gian hiện tại, bác sĩ hiện tại, ngày khám mới, bác sĩ và phòng khám phụ trách, khung giờ khám, lý do thay đổi lịch hẹn.<br>3. Lễ tân chọn ngày khám mới và bác sĩ phụ trách.<br>4. Hệ thống hiển thị các khung giờ của bác sĩ, đánh dấu giờ khả dụng, giờ đang chọn và giờ đã kín lịch.<br>5. Lễ tân chọn khung giờ khác với lịch hiện tại, chọn lý do thay đổi và nhấn “Xác nhận dời lịch”.<br>6. Hệ thống kiểm tra thông tin và cập nhật lịch hẹn.<br>7. Hệ thống đóng cửa sổ, thông báo “Đã dời lịch khám thành công!” và làm mới thông tin lịch. |
| Ngoại lệ | **3a.** Lễ tân có thể giữ bác sĩ cũ hoặc chọn bác sĩ khác khi thay đổi ngày, giờ khám.<br>**5a.** Nếu thiếu ngày, bác sĩ, khung giờ hoặc lý do, hệ thống hiển thị lỗi tại trường tương ứng để lễ tân bổ sung.<br>**5b.** Nếu giữ nguyên cả bác sĩ và thời gian, hệ thống đóng cửa sổ và có thể hiển thị thông báo thành công dù lịch không thay đổi. Lễ tân kiểm tra lại lựa chọn nếu cần dời lịch.<br>**6a.** Nếu khung giờ mới không còn khả dụng, lượt giữ chỗ không hợp lệ hoặc lịch đã thay đổi, yêu cầu không hoàn tất. Lễ tân xem thông báo lỗi và kiểm tra lịch trước khi thao tác lại.<br>**6b.** Nếu hồ sơ tiếp đón đang do người khác xử lý hoặc đang thực hiện thao tác khác, hệ thống có thể hiển thị “Không thể thay đổi lịch”. Lễ tân xử lý việc phân công hồ sơ trước khi thử lại. |

[Đối chiếu mã nguồn](DOI-CHIEU.md)
