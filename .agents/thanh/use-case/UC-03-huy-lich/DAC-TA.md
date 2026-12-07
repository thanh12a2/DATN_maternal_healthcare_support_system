### UC-03 – Lễ tân hủy lịch khám

**Bảng UC-03. Đặc tả trường hợp lễ tân hủy lịch khám**

| Trường | Nội dung |
| --- | --- |
| Tên | Lễ tân hủy lịch khám |
| Mô tả | Lễ tân hủy một lịch hẹn theo yêu cầu của người bệnh. Lịch sau khi hủy được hiển thị với trạng thái đã hủy. |
| Tác nhân | Lễ tân (`RECEPTIONIST`). |
| Điều kiện tiên quyết | Lễ tân đã đăng nhập, có quyền xử lý và đã tìm được lịch đang ở trạng thái `BOOKED` hoặc `REASSIGNMENT_REQUIRED`. |
| Kết quả sau | Lịch chuyển sang `CANCELLED`, lễ tân nhận thông báo và có thể xem trạng thái lịch đã hủy. |
| Luồng sự kiện chính | 1. Lễ tân mở chi tiết lịch hẹn cần hủy.<br>2. Hệ thống hiển thị mã lịch, trạng thái và nút “Hủy lịch”.<br>3. Lễ tân chọn “Hủy lịch”.<br>4. Hệ thống hiển thị câu hỏi “Hủy lịch hẹn này?” cùng lựa chọn “Hủy lịch” và “Không”.<br>5. Lễ tân chọn “Hủy lịch” để xác nhận.<br>6. Hệ thống hủy lịch và hiển thị thông báo “Đã hủy lịch hẹn”.<br>7. Hệ thống làm mới thông tin lịch để hiển thị trạng thái đã hủy. |
| Ngoại lệ | **5a.** Nếu lễ tân chọn “Không”, hộp xác nhận đóng và trạng thái lịch giữ nguyên.<br>**6a.** Nếu lịch đã thay đổi trạng thái hoặc phiên bản, hệ thống báo lỗi, chưa xác nhận hủy và lễ tân cần kiểm tra lại lịch.<br>**6b.** Nếu hồ sơ tiếp đón do người khác xử lý hoặc đang có thao tác khác, hệ thống có thể hiển thị “Không thể thao tác”. Lễ tân kiểm tra việc phân công trước khi thử lại. |

[Đối chiếu mã nguồn](DOI-CHIEU.md)
