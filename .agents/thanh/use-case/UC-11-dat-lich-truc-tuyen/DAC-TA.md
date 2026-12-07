### UC-11 – Thai phụ đặt lịch khám trực tuyến

**Bảng UC-11. Đặc tả trường hợp thai phụ đặt lịch khám trực tuyến**

| Trường | Nội dung |
| --- | --- |
| Tên | Thai phụ đặt lịch khám trực tuyến |
| Mô tả | Thai phụ chọn dịch vụ, cách sắp xếp bác sĩ và thời gian khám trên cổng bệnh nhân. Sau khi xác nhận thành công, thai phụ nhận được phiếu hẹn điện tử. |
| Tác nhân | Thai phụ (`PATIENT`). |
| Điều kiện tiên quyết | Thai phụ truy cập được trang đặt lịch; luồng chính áp dụng khi thai phụ đã đăng nhập và có hồ sơ người bệnh. |
| Kết quả sau | Lịch hẹn trực tuyến được tạo và phiếu hẹn được hiển thị. Thai phụ có thể đóng phiếu để chuyển sang trang lịch hẹn. |
| Luồng sự kiện chính | 1. Thai phụ chọn “Đặt lịch khám” để mở trang đặt lịch.<br>2. Hệ thống hiển thị danh sách dịch vụ, chuyên khoa và ô tìm kiếm dịch vụ.<br>3. Thai phụ chọn dịch vụ khám và chọn “Tiếp tục sang bước 2”.<br>4. Hệ thống hiển thị lựa chọn bác sĩ, ngày khám và các khung giờ.<br>5. Thai phụ chọn bệnh viện tự động sắp xếp hoặc chỉ định bác sĩ theo yêu cầu, sau đó chọn ngày và khung giờ khám.<br>6. Hệ thống hiển thị khung giờ đã chọn và thời gian còn lại để xác nhận.<br>7. Thai phụ chọn “Tiếp tục sang bước 3”.<br>8. Hệ thống hiển thị thông tin người khám, dịch vụ, bác sĩ hoặc cách sắp xếp, ngày giờ, nơi tiếp nhận, chi phí tạm tính và ô lý do khám tùy chọn.<br>9. Thai phụ kiểm tra thông tin, có thể nhập lý do khám và chọn “Xác Nhận Đặt Lịch Khám”.<br>10. Hệ thống kiểm tra điều kiện đặt lịch và tạo lịch hẹn nếu khung giờ vẫn khả dụng.<br>11. Hệ thống mở phiếu hẹn điện tử để thai phụ xem thông tin lịch vừa tạo. |
| Ngoại lệ | **3a.** Nếu chưa chọn dịch vụ, hệ thống yêu cầu thai phụ chọn dịch vụ trước khi tiếp tục.<br>**5a.** Nếu không có khung giờ phù hợp, thai phụ chọn ngày hoặc cách sắp xếp bác sĩ khác.<br>**7a.** Nếu chưa chọn giờ hoặc thời gian xác nhận đã hết, hệ thống yêu cầu chọn lại khung giờ.<br>**8a.** Nếu chưa đăng nhập, thai phụ đăng nhập hoặc tạo tài khoản ngay trên bước thông tin trước khi xác nhận.<br>**8b.** Nếu hồ sơ người bệnh chưa hoàn thiện, hệ thống hiển thị biểu mẫu; thai phụ nhập họ tên, ngày sinh, số điện thoại và CCCD/định danh, có thể nhập địa chỉ trước khi xác nhận. Nếu thông tin bắt buộc không hợp lệ, hệ thống báo lỗi tại trường tương ứng.<br>**9a.** Nếu cần sửa thông tin hồ sơ đã có, thai phụ chọn chỉnh sửa, cập nhật và lưu thông tin trước khi xác nhận.<br>**10a.** Nếu khung giờ vừa hết hạn hoặc không còn khả dụng, hệ thống thông báo và đưa thai phụ về bước chọn giờ để chọn lại.<br>**10b.** Nếu không lưu được hồ sơ hoặc đặt lịch thất bại, hệ thống hiển thị lỗi để thai phụ kiểm tra và thử lại. |

[Bằng chứng đối chiếu UC-11](DOI-CHIEU.md)
