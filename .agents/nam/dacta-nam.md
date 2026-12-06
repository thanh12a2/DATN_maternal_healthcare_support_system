## UC-02 – Thai phụ xem và cập nhật hồ sơ cá nhân

<table>
<thead><tr><th>Trường</th><th>Nội dung</th></tr></thead>
<tbody>
<tr>
<td>Tên</td>
<td>Thai phụ xem và cập nhật hồ sơ cá nhân</td>
</tr>
<tr>
<td>Mô tả</td>
<td>Thai phụ xem và chỉnh sửa thông tin cá nhân trong  của mình.</td>
</tr>
<tr>
<td>Tác nhân</td>
<td>Thai phụ</td>
</tr>
<tr>
<td>Điều kiện tiên quyết</td>
<td>Thai phụ đã đăng nhập bằng tài khoản của mình.</td>
</tr>
<tr>
<td>Kết quả sau</td>
<td>Thông tin cập nhật thành công được lưu vào hồ sơ của chính thai phụ.</td>
</tr>
<tr>
<td>Luồng sự kiện chính</td>
<td>
1. Thai phụ mở trình đơn tài khoản và chọn “Hồ sơ cá nhân”.<br>
2. Hệ thống hiển thị hồ sơ cá nhân, gồm họ tên, ngày sinh, số điện thoại, giấy tờ định danh, địa chỉ và danh sách người liên hệ khẩn cấp nếu có.<br>
3. Thai phụ chọn “Chỉnh sửa thông tin”.<br>
4. Hệ thống hiển thị biểu mẫu thông tin hành chính với các giá trị hiện có.<br>
5. Thai phụ chỉnh sửa các trường cần thay đổi và chọn “Lưu hồ sơ”.<br>
6. Hệ thống hiển thị thông báo “Hồ sơ bệnh nhân đã được lưu thành công” cùng thông tin đã cập nhật.
</td>
</tr>
<tr>
<td>Ngoại lệ</td>
<td>
<strong>Bước 1</strong> — Nếu thai phụ chưa có hồ sơ, hệ thống hiển thị biểu mẫu hoàn thiện thông tin lần đầu. Thai phụ có thể lưu hồ sơ trước khi thêm người liên hệ khẩn cấp.<br>
<strong>Bước 5</strong> — Nếu thiếu trường bắt buộc hoặc dữ liệu không hợp lệ, thai phụ phải sửa các trường tương ứng mới có thể lưu. Số CCCD/CMND phải gồm 9 hoặc 12 chữ số.<br>
<strong>Bước 5</strong> — Nếu cập nhật hồ sơ thất bại, hệ thống hiển thị lỗi để người dùng kiểm tra và thử lại.
</td>
</tr>
</tbody>
</table>

## UC-03 – Người dùng tra cứu chuyên khoa, bác sĩ, dịch vụ và bảng giá

<table>
<thead><tr><th>Trường</th><th>Nội dung</th></tr></thead>
<tbody>
<tr>
<td>Tên</td>
<td>Người dùng tra cứu chuyên khoa, bác sĩ, dịch vụ và bảng giá</td>
</tr>
<tr>
<td>Mô tả</td>
<td>Người dùng tra cứu thông tin trên cổng công khai của bệnh viện. Từ một chuyên khoa, người dùng có thể xem các bác sĩ và dịch vụ liên quan hoặc mở trực tiếp danh mục bác sĩ và bảng giá để tìm theo nhu cầu.</td>
</tr>
<tr>
<td>Tác nhân</td>
<td>Khách truy cập, thai phụ.</td>
</tr>
<tr>
<td>Điều kiện tiên quyết</td>
<td>Người dùng truy cập được cổng thông tin công khai. Có thể tra cứu trước khi đăng nhập.</td>
</tr>
<tr>
<td>Kết quả sau</td>
<td>Người dùng xem được thông tin công khai của chuyên khoa, bác sĩ hoặc dịch vụ đã chọn. Phần bảng giá cho biết giá niêm yết và chính sách phụ thu theo hạng bác sĩ của dịch vụ nếu có.</td>
</tr>
<tr>
<td>Luồng sự kiện chính</td>
<td>
1. Người dùng mở mục “Chuyên khoa” trên thanh điều hướng.<br>
2. Hệ thống hiển thị danh sách chuyên khoa.<br>
3. Người dùng chọn chuyên khoa cần tra cứu.<br>
4. Hệ thống hiển thị trang chuyên khoa với các thẻ “Tổng quan”, “Dịch vụ” và “Danh sách bác sĩ”.<br>
5. Người dùng chọn “Danh sách bác sĩ” nếu cần tìm bác sĩ của chuyên khoa.<br>
6. Hệ thống hiển thị danh sách bác sĩ thuộc chuyên khoa đã chọn.<br>
7. Người dùng chọn “Xem hồ sơ” tại bác sĩ cần tra cứu.<br>
8. Hệ thống hiển thị hồ sơ công khai của bác sĩ trong cửa sổ chi tiết.<br>
9. Người dùng đóng cửa sổ hồ sơ và chọn thẻ “Dịch vụ” nếu cần tra cứu dịch vụ của chuyên khoa.<br>
10. Hệ thống hiển thị danh sách dịch vụ thuộc chuyên khoa.<br>
11. Người dùng chọn “Xem chi tiết” tại dịch vụ cần tra cứu.<br>
12. Hệ thống hiển thị trang chi tiết dịch vụ với thông tin dịch vụ và phần bảng giá.<br>
13. Người dùng xem mục “Bảng giá” của dịch vụ.<br>
14. Hệ thống hiển thị giá niêm yết cơ bản và chính sách chọn bác sĩ. Với dịch vụ cho phép nâng hạng bác sĩ, bảng giá còn hiển thị phụ thu và tổng tiền theo hạng.
</td>
</tr>
<tr>
<td>Ngoại lệ</td>
<td>
<strong>Bước 1</strong> — Nếu muốn tìm bác sĩ trực tiếp, người dùng chọn “Đội ngũ Bác sĩ”, nhập tên bác sĩ, học vị hoặc chức danh và chọn “Xem hồ sơ” tại kết quả phù hợp.<br>
<strong>Bước 1</strong> — Nếu muốn tra giá trực tiếp, người dùng chọn “Bảng giá dịch vụ”, nhập tên dịch vụ hoặc gói khám và mở dịch vụ phù hợp. Luồng tiếp tục ở bước 12.<br>
<strong>Bước 4</strong> — Nếu chỉ cần tra dịch vụ, người dùng có thể chọn ngay thẻ “Dịch vụ” và tiếp tục ở bước 10. Nếu chỉ cần đọc thông tin bác sĩ, người dùng có thể kết thúc ở bước 8.<br>
<strong>Bước 6</strong> — Nếu chuyên khoa chưa có bác sĩ trực thuộc, hệ thống hiển thị thông báo tại thẻ bác sĩ. Khi tìm trên danh mục bác sĩ mà không có kết quả phù hợp, người dùng có thể đổi từ khóa hoặc bộ lọc.<br>
<strong>Bước 10</strong> — Khi tìm trên trang “Bảng giá dịch vụ” mà không có dịch vụ khớp, hệ thống hiển thị “Không tìm thấy dịch vụ phù hợp”. Người dùng có thể đổi từ khóa hoặc xóa bộ lọc.<br>
<strong>Bước 11</strong> — Nếu dịch vụ không còn công khai hoặc không tải được chi tiết, hệ thống hiển thị trạng thái không có thông tin dịch vụ.<br>
<strong>Bước 14</strong> — Nếu bác sĩ chuyên khoa đã được tính trong giá dịch vụ, mục bảng giá hiển thị chính sách đã bao gồm bác sĩ. Khi danh mục chưa có mức giá, giá trên danh mục hiển thị “Liên hệ”.
</td>
</tr>
</tbody>
</table>

## UC-11 – Bác sĩ thăm khám và chỉ định cận lâm sàng

<table>
<thead><tr><th>Trường</th><th>Nội dung</th></tr></thead>
<tbody>
<tr>
<td>Tên</td>
<td>Bác sĩ thăm khám và chỉ định cận lâm sàng</td>
</tr>
<tr>
<td>Mô tả</td>
<td>Bác sĩ bắt đầu ca khám và ghi nhận lý do đến khám, triệu chứng và các số đo hiện có của thai phụ. Khi cần cận lâm sàng, bác sĩ chọn dịch vụ, theo dõi tình trạng thanh toán và xem kết quả của từng chỉ định ngay trên hồ sơ đang khám.</td>
</tr>
<tr>
<td>Tác nhân</td>
<td>Bác sĩ được phân công khám. Lễ tân tham gia nếu thai phụ thanh toán phí cận lâm sàng tại quầy.</td>
</tr>
<tr>
<td>Điều kiện tiên quyết</td>
<td>Bác sĩ đã đăng nhập và được phân công vào ca. Thai phụ đã được lễ tân tiếp nhận, có lịch đã check-in, số thứ tự và hồ sơ khám nháp gắn với lịch. Trong quy trình tại phòng khám, bác sĩ đã gọi đúng số của thai phụ.</td>
</tr>
<tr>
<td>Kết quả sau</td>
<td>Hồ sơ ở trạng thái đang khám và có các thông tin thăm khám bác sĩ đã ghi. Với chỉ định đã có kết quả, bác sĩ có thể xem tệp và trạng thái xác minh tại dòng dịch vụ. Bác sĩ tiếp tục chẩn đoán và điều trị trong cùng hồ sơ</td>
</tr>
<tr>
<td>Luồng sự kiện chính</td>
<td>
1. Bác sĩ chọn “Vào khám” tại dòng lịch của thai phụ vừa được gọi.<br>
2. Hệ thống hiển thị hồ sơ của lượt khám, gồm thông tin thai phụ, dịch vụ khám và lịch sử khám hiện có.<br>
3. Bác sĩ chọn “Bắt đầu khám bệnh”.<br>
4. Hệ thống hiển thị trạng thái “Đang khám bệnh” cùng các ô nhập thông tin thăm khám.<br>
5. Bác sĩ nhập lý do đến khám hoặc triệu chứng ban đầu của thai phụ.<br>
6. Hệ thống hiển thị “Đã tự động lưu” tại mục lý do khám.<br>
7. Bác sĩ nhập các số đo hiện có, gồm huyết áp, nhịp tim, nhiệt độ, cân nặng và chiều cao.<br>
8. Hệ thống hiển thị “Đã tự động lưu” tại mục sinh hiệu.<br>
9. Nếu cần chỉ định cận lâm sàng, bác sĩ nhập tên dịch vụ vào ô tìm kiếm trong mục “Chỉ định cận lâm sàng”.<br>
10. Hệ thống hiển thị danh sách dịch vụ phù hợp với từ khóa.<br>
11. Bác sĩ chọn dịch vụ cần chỉ định, chẳng hạn “Siêu âm thai 2D” và ấn nút “Thêm chỉ định”.<br>
12. Hệ thống hiển thị chỉ định vừa thêm trong bảng cận lâm sàng, gồm tên dịch vụ, phân loại, đơn giá và trạng thái thực hiện “Chờ thanh toán”.<br>
13. Bác sĩ chọn “Thanh toán ngay” khi thu phí tại phòng khám.<br>
14. Hệ thống hiển thị cửa sổ thu viện phí với tổng tiền, số tiền đã thu, số tiền còn phải thu và hình thức thanh toán.<br>
15. Bác sĩ chọn hình thức thanh toán bằng tiền mặt và ấn nút “Xác nhận đã thu”.<br>
16. Hệ thống hiển thị thông báo đã thanh toán đủ viện phí cận lâm sàng và trạng thái “Chờ kết quả thực hiện”.<br>
17. Bác sĩ chọn “Tải file kết quả lên”.<br>
18. Hệ thống hiển thị hộp chọn tệp.<br>
19. Bác sĩ chọn tệp kết quả định dạng PDF, JPEG, PNG hoặc Word.<br>
20. Hệ thống hiển thị tên tệp cùng trạng thái “Đã có kết quả” tại dòng chỉ định.<br>
21. Bác sĩ chọn “Xem” tại dòng chỉ định có kết quả.<br>
22. Hệ thống hiển thị cửa sổ xem tệp kết quả của chỉ định.
</td>
</tr>
<tr>
<td>Ngoại lệ</td>
<td>
<strong>Bước 1</strong> — Nếu chưa có lịch đã tiếp nhận hoặc chưa có hồ sơ phù hợp, bác sĩ chưa thể mở ca từ bàn khám.<br>
<strong>Bước 4</strong> — Nếu ca không cần ghi thêm thông tin hoặc thực hiện chỉ định, bác sĩ có thể chuyển sang UC-12 để hoàn tất ca khám.<br>
<strong>Bước 5</strong> — Bác sĩ có thể bỏ qua lý do khám hoặc các số đo chưa có và tiếp tục với nội dung cần ghi.<br>
<strong>Bước 7</strong> — Nếu số đo ngoài giới hạn cho phép, hệ thống báo lỗi tại phần sinh hiệu để bác sĩ chỉnh lại.<br>
<strong>Bước 9</strong> — Nếu không cần chỉ định cận lâm sàng, bác sĩ chuyển sang UC-12 với thông tin thăm khám hiện có.<br>
<strong>Bước 13</strong> — Nếu thu phí tại quầy, lễ tân ghi nhận khoản thanh toán. Khi đã thanh toán đủ, bác sĩ tiếp tục ở bước 17.<br>
<strong>Bước 17</strong> — Nếu chưa thanh toán đủ, hệ thống hiển thị yêu cầu thanh toán tại cột kết quả. Bác sĩ cũng có thể yêu cầu xóa chỉ định còn ở trạng thái mới.<br>
<strong>Bước 19</strong> — Nếu tệp rỗng, sai định dạng hoặc vượt giới hạn tiếp nhận 5 MiB, hệ thống báo lỗi để bác sĩ chọn lại tệp.<br>
<strong>Bước 20</strong> — Nếu đã có tệp nhưng kết quả chưa được xác minh, bác sĩ có thể chọn xác minh lại. Khi ca còn mở, bác sĩ có thể thay tệp.
</td>
</tr>
</tbody></table>

## UC-12 – Bác sĩ chẩn đoán và hoàn tất ca khám

<table>
<thead><tr><th>Trường</th><th>Nội dung</th></tr></thead>
<tbody>
<tr>
<td>Tên</td>
<td>Bác sĩ chẩn đoán và hoàn tất ca khám</td>
</tr>
<tr>
<td>Mô tả</td>
<td>Bác sĩ ghi chẩn đoán dựa trên thông tin thăm khám và kết quả cận lâm sàng nếu có. Tùy tình trạng thai phụ, bác sĩ có thể kê thuốc, ghi dặn dò và chọn ngày tái khám. Khi kết thúc lượt khám, bác sĩ xác nhận hoàn tất và xem phiếu kết quả.</td>
</tr>
<tr>
<td>Tác nhân</td>
<td>Bác sĩ được phân công khám.</td>
</tr>
<tr>
<td>Điều kiện tiên quyết</td>
<td>Bác sĩ đã đăng nhập và đang mở đúng hồ sơ của ca được phân công. Ca ở trạng thái đang khám để bác sĩ nhập chẩn đoán, kê thuốc hoặc ghi kế hoạch. Với hồ sơ đã sẵn sàng duyệt, bác sĩ có thể tiếp tục thao tác hoàn tất.</td>
</tr>
<tr>
<td>Kết quả sau</td>
<td>Bệnh án đã hoàn tất và bị khóa đối với các thao tác thăm khám thông thường. Lịch hẹn và lượt chờ được đồng bộ sang trạng thái hoàn tất. Nếu bác sĩ kê thuốc, đơn nháp có thuốc được phát hành khi bác sĩ xác nhận kết thúc ca. Lời dặn và ngày tái khám đã ghi xuất hiện trên phiếu kết quả khi phiếu được lập thành công. Ngày tái khám là ngày dự kiến.</td>
</tr>
<tr>
<td>Luồng sự kiện chính</td>
<td>
1. Sau khi xem kết quả cận lâm sàng, bác sĩ nhập chẩn đoán vào ô “Chẩn đoán lâm sàng &amp; Kết luận của bác sĩ”.<br>
2. Hệ thống hiển thị “Đã tự động lưu chẩn đoán” tại phần chẩn đoán.<br>
3. Nếu cần kê đơn, bác sĩ chọn “Thêm thuốc” trong mục “Đơn thuốc điều trị thai kỳ”.<br>
4. Hệ thống hiển thị biểu mẫu kê thuốc gồm tên thuốc, liều dùng một lần, đường dùng, tần suất, số ngày dùng và hướng dẫn riêng.<br>
5. Bác sĩ nhập tên thuốc hoặc hoạt chất vào ô tìm kiếm.<br>
6. Hệ thống hiển thị danh sách thuốc phù hợp với từ khóa.<br>
7. Bác sĩ chọn thuốc cần kê.<br>
8. Hệ thống hiển thị liều dùng, đường dùng, tần suất, số ngày dùng và hướng dẫn gợi ý cho thuốc đã chọn.<br>
9. Bác sĩ điều chỉnh thông tin dùng thuốc nếu cần và ấn nút “Thêm vào đơn”.<br>
10. Hệ thống hiển thị thuốc vừa thêm trong bảng “Đơn thuốc điều trị thai kỳ” cùng nhãn “Đã tự động lưu”.<br>
11. Nếu cần ghi lời dặn riêng, bác sĩ chọn “Thêm dặn dò riêng” trong phần kế hoạch điều trị.<br>
12. Hệ thống hiển thị biểu mẫu lời dặn gồm tiêu đề và nội dung chi tiết.<br>
13. Bác sĩ nhập tiêu đề, nội dung lời dặn và ấn nút “Thêm dặn dò”.<br>
14. Hệ thống hiển thị lời dặn vừa thêm trong danh sách dặn dò của ca khám.<br>
15. Bác sĩ chọn ngày tái khám nếu cần, theo mốc một tuần, hai tuần, bốn tuần hoặc một ngày cụ thể.<br>
16. Hệ thống hiển thị ngày tái khám đã chọn trong kế hoạch chăm sóc.<br>
17. Bác sĩ chọn “Hoàn tất ca khám” trên màn hình thăm khám.<br>
18. Hệ thống hiển thị hộp xác nhận khóa hồ sơ với hai lựa chọn “Hoàn tất” và “Hủy”.<br>
19. Bác sĩ ấn nút “Hoàn tất” trong hộp xác nhận.<br>
20. Hệ thống hiển thị thông báo “Đã hoàn tất ca khám”, sau đó mở phiếu kết quả khám của thai phụ.
</td>
</tr>
<tr>
<td>Ngoại lệ</td>
<td>
<strong>Bước 1</strong> — Nếu ca không có chỉ định cận lâm sàng, bác sĩ có thể ghi chẩn đoán dựa trên thông tin thăm khám.<br>
<strong>Bước 1</strong> — Nếu chưa ghi chẩn đoán, bác sĩ tiếp tục ở bước 3.<br>
<strong>Bước 2</strong> — Nếu chưa lưu được chẩn đoán, hệ thống hiển thị “Chưa lưu được (Thử lại)”.<br>
<strong>Bước 3</strong> — Nếu không kê đơn, bác sĩ tiếp tục ở bước 11.<br>
<strong>Bước 9</strong> — Nếu thiếu thuốc, liều dùng hoặc tần suất, hệ thống báo lỗi tại trường tương ứng.<br>
<strong>Bước 10</strong> — Nếu cần thêm thuốc, bác sĩ lặp lại từ bước 3. Bác sĩ có thể xóa thuốc trên đơn nháp, nhưng hệ thống từ chối bỏ dòng thuốc cuối cùng.<br>
<strong>Bước 11</strong> — Nếu dùng lời dặn có sẵn, bác sĩ chọn mẫu và tiếp tục ở bước 14. Nếu mẫu đã có trong kế hoạch, hệ thống thông báo trùng lời dặn.<br>
<strong>Bước 11</strong> — Nếu chỉ ghi ngày tái khám, bác sĩ chuyển đến bước 15. Nếu không lập kế hoạch chăm sóc, bác sĩ chuyển đến bước 17.<br>
<strong>Bước 13</strong> — Nếu thiếu tiêu đề hoặc nội dung, hệ thống báo lỗi tại trường còn trống.<br>
<strong>Bước 14</strong> — Nếu cập nhật lời dặn thất bại, hệ thống hiển thị thông báo lỗi.<br>
<strong>Bước 15</strong> — Nếu chưa hẹn tái khám, bác sĩ tiếp tục ở bước 17. Khi ca còn cho phép chỉnh sửa, bác sĩ có thể thay đổi hoặc bỏ ngày đã ghi.<br>
<strong>Bước 16</strong> — Nếu cập nhật ngày tái khám thất bại, hệ thống hiển thị thông báo lỗi.<br>
<strong>Bước 18</strong> — Nếu bác sĩ chọn “Hủy”, hệ thống đóng hộp xác nhận và giữ nguyên màn hình thăm khám.<br>
<strong>Bước 19</strong> — Nếu còn chỉ định bắt buộc chưa có kết quả đã xác minh, hệ thống hiển thị “Còn kết quả bắt buộc chưa được xác minh”. Bác sĩ quay lại chỉ định để xử lý trước khi hoàn tất.<br>
<strong>Bước 19</strong> — Nếu sinh hiệu chưa hợp lệ, hệ thống báo lỗi tại phần sinh hiệu. Nếu đơn nháp chưa phát hành được, hệ thống báo lỗi khi hoàn tất ca.<br>
<strong>Bước 19</strong> — Nếu hồ sơ đã thay đổi, tệp đang tải hoặc lịch còn chờ đồng bộ, hệ thống hiển thị lỗi trên bàn khám. Đơn đã phát hành trước khi gặp lỗi vẫn giữ trạng thái đã phát hành.<br>
<strong>Bước 20</strong> — Nếu phiếu kết quả chưa mở được, bác sĩ có thể lập lại phiếu từ hồ sơ đã hoàn tất.
</td>
</tr>
</tbody></table>

## UC-13 – Bác sĩ đánh giá nguy cơ sinh non

<table>
<thead><tr><th>Trường</th><th>Nội dung</th></tr></thead>
<tbody>
<tr>
<td>Tên</td>
<td>Bác sĩ đánh giá nguy cơ sinh non</td>
</tr>
<tr>
<td>Mô tả</td>
<td>Bác sĩ khai báo các thông tin được mô hình yêu cầu để nhận điểm đánh giá và báo cáo giải thích. Kết quả của lần tính được lưu vào hồ sơ của thai phụ.</td>
</tr>
<tr>
<td>Tác nhân</td>
<td>Bác sĩ được phân công.</td>
</tr>
<tr>
<td>Điều kiện tiên quyết</td>
<td>Ca đang khám và dịch vụ trong lịch hẹn đã bật chức năng dự đoán sinh non.</td>
</tr>
<tr>
<td>Kết quả sau</td>
<td>Hệ thống lưu một lần đánh giá gắn với ca, bác sĩ và dịch vụ. Bác sĩ xem được điểm và báo cáo đầy đủ. Thai phụ có bản thông tin đã thu thập và so sánh tham chiếu.</td>
</tr>
<tr>
<td>Luồng sự kiện chính</td>
<td>
1. Bác sĩ chọn thẻ “Dự đoán sinh non” trong hồ sơ đang khám.<br>
2. Hệ thống hiển thị biểu mẫu đánh giá gồm 32 mục theo từng nhóm thông tin.<br>
3. Bác sĩ điền giá trị cho từng mục hoặc chọn “Chưa biết” nếu thiếu thông tin.<br>
4. Hệ thống hiển thị số mục đã biết và số mục chưa biết trên biểu mẫu.<br>
5. Bác sĩ ấn nút “Tính dự đoán”.<br>
6. Hệ thống hiển thị kết quả đánh giá gồm điểm dự đoán, ngưỡng của mô hình, số mục đã biết và phần giải thích.
</td>
</tr>
<tr>
<td>Ngoại lệ</td>
<td>
<strong>Bước 1</strong> — Khi dịch vụ chưa bật tính năng và ca chưa có đánh giá cũ, thẻ “Dự đoán sinh non” không xuất hiện.<br>
<strong>Bước 2</strong> — Nếu ca đã có đánh giá, hệ thống hiển thị kết quả gần nhất.<br>
<strong>Bước 2</strong> — Khi ca còn cho phép đánh giá lại, bác sĩ có thể mở lại biểu mẫu với dữ liệu lần trước.<br>
<strong>Bước 5</strong> — Nếu còn mục bỏ trống, có giá trị không hợp lệ hoặc cả 32 mục đều là “Chưa biết”, hệ thống hiển thị lỗi dữ liệu (trở lại bước 3).<br>
<strong>Bước 6</strong> — Nếu không thể đánh giá do ca đã kết thúc, hồ sơ đã thay đổi hoặc mô hình chưa sẵn sàng, hệ thống hiển thị thông báo lỗi.
</td>
</tr>
</tbody></table>

## UC-14 – Thai phụ xem kết quả khám

<table>
<thead><tr><th>Trường</th><th>Nội dung</th></tr></thead>
<tbody>
<tr>
<td>Tên</td>
<td>Thai phụ xem kết quả khám</td>
</tr>
<tr>
<td>Mô tả</td>
<td>Thai phụ mở phiếu hẹn từ lịch sử khám để đọc phiếu kết quả của lần khám. Nếu có chỉ định cận lâm sàng, thai phụ có thể xem hoặc tải tệp kết quả của từng dịch vụ.</td>
</tr>
<tr>
<td>Tác nhân</td>
<td>Thai phụ.</td>
</tr>
<tr>
<td>Điều kiện tiên quyết</td>
<td>Thai phụ đã đăng nhập cổng bệnh nhân. Để xem kết quả, thai phụ có lịch khám đã hoàn tất thuộc tài khoản của mình.</td>
</tr>
<tr>
<td>Kết quả sau</td>
<td>Thai phụ đọc được phiếu kết quả khám đã phát hành và có thể xem hoặc tải tệp kết quả của từng chỉ định khi có tệp.</td>
</tr>
<tr>
<td>Luồng sự kiện chính</td>
<td>
1. Thai phụ chọn “Lịch hẹn của tôi”.<br>
2. Hệ thống hiển thị danh sách “Lịch hẹn sắp tới” cùng các thẻ “Lịch sử khám”, “Đã hủy” và “Tất cả”.<br>
3. Thai phụ chọn “Lịch sử khám”.<br>
4. Hệ thống hiển thị các lịch đã hoàn tất hoặc đã qua ngày hẹn, gồm ngày giờ khám, dịch vụ, bác sĩ, mã phiếu hẹn và trạng thái.<br>
5. Thai phụ chọn “Phiếu hẹn” tại lịch khám đã hoàn tất cần tra cứu.<br>
6. Hệ thống hiển thị phiếu hẹn với tiến trình khám, thông tin người khám và thông tin lịch khám.<br>
7. Thai phụ chọn “Phiếu kết quả khám”.<br>
8. Hệ thống hiển thị các trang của phiếu kết quả khám trong cửa sổ xem phiếu.<br>
9. Thai phụ đóng cửa sổ xem phiếu và chọn “Kết quả chỉ định” trên phiếu hẹn.<br>
10. Hệ thống hiển thị danh sách chỉ định cận lâm sàng của lần khám, gồm tên dịch vụ, trạng thái kết quả, tệp đính kèm và kết luận nếu có.<br>
11. Thai phụ chọn “Xem kết quả” tại chỉ định có tệp cần xem.<br>
12. Hệ thống hiển thị nội dung tệp PDF hoặc ảnh kết quả của chỉ định đã chọn.
</td>
</tr>
<tr>
<td>Ngoại lệ</td>
<td>
<strong>Bước 4</strong> — Nếu danh sách lịch sử trống, hệ thống hiển thị thông báo chưa có lịch sử khám. Lịch đã hủy hoặc thai phụ không đến khám được xếp vào thẻ “Đã hủy”.<br>
<strong>Bước 5</strong> — Nếu không tìm thấy hoặc không tải được phiếu hẹn, hệ thống hiển thị “Không tìm thấy phiếu hẹn khám” và cho phép quay lại danh sách lịch hẹn.<br>
<strong>Bước 6</strong> — Nếu lịch đã qua ngày nhưng chưa hoàn tất, phiếu hẹn chỉ hiển thị thông tin lịch và tiến trình khám, chưa hiển thị hai nút xem kết quả.<br>
<strong>Bước 7</strong> — Nếu lịch đã hoàn tất nhưng chưa gắn với hồ sơ khám, hệ thống thông báo “Lịch hẹn này chưa có hồ sơ kết quả khám”.<br>
<strong>Bước 7</strong> — Nếu đã có hồ sơ nhưng phiếu kết quả chưa được phát hành, hệ thống hiển thị thông báo tương ứng. Thai phụ vẫn có thể chọn “Kết quả chỉ định” trên phiếu hẹn.<br>
<strong>Bước 8</strong> — Nếu không tải hoặc không hiển thị được phiếu kết quả khám, hệ thống báo lỗi. Thai phụ có thể mở lại phiếu.<br>
<strong>Bước 9</strong> — Nếu chỉ cần xem kết quả chỉ định, thai phụ có thể chọn “Kết quả chỉ định” ngay sau bước 6. Nút này chỉ xuất hiện khi lịch đã hoàn tất và có hồ sơ khám liên kết.<br>
<strong>Bước 10</strong> — Nếu lần khám không có chỉ định cận lâm sàng, hệ thống hiển thị thông báo danh sách trống. Nếu tải danh sách thất bại, hệ thống báo “Không thể tải danh sách kết quả cận lâm sàng”.<br>
<strong>Bước 11</strong> — Nếu chỉ định chưa có tệp, hệ thống hiển thị thông báo chưa có tệp kết quả thay cho nút “Xem kết quả”. Nếu có tên tệp nhưng thiếu đường dẫn, hệ thống thông báo chưa có tệp kết quả trực tuyến khi thai phụ chọn xem.<br>
<strong>Bước 12</strong> — Nếu định dạng tệp không hỗ trợ xem trực tiếp, hệ thống hiển thị tên tệp và nút “Tải tệp về máy”.<br>
<strong>Bước 12</strong> — Nếu tải tệp đính kèm thất bại, hệ thống thông báo “Không thể mở tệp kết quả cận lâm sàng”.
</td>
</tr>
</tbody></table>

## UC-15 – Thai phụ hỏi đáp với trợ lý ảo

<table>
<thead><tr><th>Trường</th><th>Nội dung</th></tr></thead>
<tbody>
<tr>
<td>Tên</td>
<td>Thai phụ hỏi đáp với trợ lý ảo</td>
</tr>
<tr>
<td>Mô tả</td>
<td>Thai phụ gửi câu hỏi về thai sản và có thể hỏi tiếp trong cùng cuộc trò chuyện. Trợ lý sử dụng câu hỏi, ngữ cảnh hội thoại và nguồn tri thức phù hợp để trả lời hoặc đề nghị làm rõ.</td>
</tr>
<tr>
<td>Tác nhân</td>
<td>Thai phụ. Khách truy cập cũng có thể dùng chức năng trên cổng bệnh nhân.</td>
</tr>
<tr>
<td>Điều kiện tiên quyết</td>
<td>Người dùng đang ở trang có nút trợ lý ảo. Có thể sử dụng phiên đăng nhập hoặc phiên khách.</td>
</tr>
<tr>
<td>Kết quả sau</td>
<td>Câu hỏi và phản hồi xuất hiện trong cửa sổ trò chuyện. Lượt xử lý thành công được ghi vào phiên hội thoại tạm thời để hỗ trợ câu hỏi tiếp theo.</td>
</tr>
<tr>
<td>Luồng sự kiện chính</td>
<td>
1. Thai phụ chọn nút trợ lý ảo trên cổng bệnh nhân.<br>
2. Hệ thống hiển thị cửa sổ “Trợ lý ảo” với ô nhập câu hỏi và nút gửi.<br>
3. Thai phụ nhập câu hỏi và ấn nút gửi hoặc phím Enter.<br>
4. Hệ thống hiển thị câu hỏi vừa gửi cùng trạng thái đang chờ phản hồi.<br>
5. Hệ thống hiển thị câu trả lời của trợ lý kèm nguồn tham khảo nếu có.<br>
6. Thai phụ nhập câu hỏi tiếp theo và ấn nút gửi nếu muốn hỏi thêm.<br>
7. Hệ thống hiển thị câu trả lời tiếp theo trong cùng cuộc trò chuyện.
</td>
</tr>
<tr>
<td>Ngoại lệ</td>
<td>
<strong>Bước 3</strong> — Khi ô nhập còn trống hoặc lượt trước đang xử lý, hệ thống vô hiệu hóa thao tác gửi.<br>
<strong>Bước 5</strong> — Với câu hỏi ngoài phạm vi, trợ lý hiển thị thông báo về phạm vi hỗ trợ.<br>
<strong>Bước 5</strong> — Với tình huống thuộc diện cảnh báo an toàn, trợ lý có thể hiển thị cảnh báo trực tiếp.<br>
<strong>Bước 5</strong> — Nếu chưa đủ căn cứ trả lời, trợ lý hiển thị thông báo về giới hạn thông tin.<br>
<strong>Bước 5</strong> — Khi mất kết nối, hết thời gian chờ hoặc dịch vụ gặp lỗi, hệ thống hiển thị thông báo lỗi kèm nút thử lại.<br>
<strong>Bước 5</strong> — Với lựa chọn “Cuộc trò chuyện mới”, hệ thống hiển thị lời chào của phiên mới.<br>
<strong>Bước 5</strong> — Khi mở lại cửa sổ trò chuyện trên cùng trang, thai phụ vẫn thấy các tin nhắn của phiên đang dùng.
</td>
</tr>
</tbody></table>
