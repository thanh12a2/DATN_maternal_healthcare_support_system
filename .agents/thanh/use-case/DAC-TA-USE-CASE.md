# Đặc tả use case đặt lịch, tiếp nhận, viện phí, hàng chờ và lịch bác sĩ

Bộ này gồm 10 use case được đánh số UC-01–UC-10 trong phạm vi `thanh/use-case`. Bảng đối chiếu mã cũ nằm trong [danh mục](DANH-MUC-USE-CASE.md).

### UC-01 – Lễ tân đặt lịch khám tại quầy

**Bảng UC-01. Đặc tả trường hợp lễ tân đặt lịch khám tại quầy**

| Trường | Nội dung |
| --- | --- |
| Tên | Lễ tân đặt lịch khám tại quầy |
| Mô tả | Lễ tân tạo lịch khám cho người bệnh đến trực tiếp tại quầy. Lễ tân chọn hồ sơ có sẵn hoặc nhập thông tin người bệnh mới, sau đó chọn thông tin khám. Khi đặt lịch thành công, lễ tân nhận được thông báo và mã lịch để tiếp tục xử lý tiếp đón. |
| Tác nhân | Lễ tân (`RECEPTIONIST`). |
| Điều kiện tiên quyết | Lễ tân đã đăng nhập và có quyền truy cập bàn tiếp đón. |
| Kết quả sau | Lịch hẹn vãng lai được tạo với trạng thái `BOOKED`. Nếu mở hồ sơ tiếp đón thành công, lễ tân có thể mở công việc từ chuông công việc để tiếp tục xử lý. |
| Luồng sự kiện chính | 1. Lễ tân chọn “+ Tiếp nhận vãng lai” tại bàn tiếp đón.<br>2. Hệ thống mở cửa sổ “Tiếp nhận bệnh nhân vãng lai (Walk-in)”, hiển thị lựa chọn đối tượng tiếp nhận, ô tìm người bệnh và các mục ngày khám, ca khám bệnh, bác sĩ phụ trách ca, dịch vụ y tế đăng ký khám, khung giờ khám.<br>3. Lễ tân chọn “Bệnh nhân đã có hồ sơ” và nhập tên, số điện thoại hoặc số CCCD vào ô tìm kiếm.<br>4. Hệ thống hiển thị danh sách người bệnh phù hợp.<br>5. Lễ tân chọn người bệnh cần đặt lịch.<br>6. Hệ thống hiển thị thông tin hồ sơ người bệnh đã chọn, gồm họ tên, ngày sinh, số điện thoại, CCCD hoặc định danh, địa chỉ và nút “Chỉnh sửa bệnh nhân”.<br>7. Lễ tân chọn hoặc kiểm tra ngày khám, ca khám bệnh, bác sĩ phụ trách và dịch vụ y tế đăng ký khám.<br>8. Hệ thống hiển thị các khung giờ theo bác sĩ, đánh dấu giờ đang chọn, giờ khả dụng và giờ đã được đặt.<br>9. Lễ tân chọn hoặc kiểm tra khung giờ khám và nhấn “Xác nhận Tiếp nhận vãng lai”.<br>10. Hệ thống kiểm tra thông tin, tạo lịch hẹn và mở hồ sơ tiếp đón cho lịch vừa tạo.<br>11. Hệ thống đóng cửa sổ, thông báo đã ghi nhận người bệnh vãng lai, hiển thị mã lịch và hướng dẫn mở case ở chuông công việc để tiếp tục. |
| Ngoại lệ | **3a.** Nếu người bệnh chưa có hồ sơ, lễ tân chọn “+ Bệnh nhân mới chưa có hồ sơ”. Hệ thống hiển thị họ và tên, số điện thoại, ngày sinh, địa chỉ cư trú. Lễ tân nhập họ tên, số điện thoại và có thể nhập ngày sinh, địa chỉ, rồi tiếp tục bước 7. Hệ thống tạo hồ sơ khi xử lý yêu cầu đặt lịch ở bước 10.<br>**4a.** Nếu không tìm thấy kết quả phù hợp, danh sách hiển thị “Không tìm thấy bệnh nhân phù hợp”. Lễ tân có thể tìm lại hoặc chọn nhánh 3a.<br>**6a.** Nếu cần chỉnh sửa hồ sơ đã chọn, lễ tân chọn “Chỉnh sửa bệnh nhân”, cập nhật thông tin trong cửa sổ chỉnh sửa và chọn “Lưu thay đổi”, sau đó tiếp tục bước 7.<br>**9a.** Nếu thiếu trường bắt buộc hoặc số điện thoại của người bệnh mới không gồm 10 chữ số bắt đầu bằng 0, hệ thống hiển thị lỗi tại trường tương ứng. Lễ tân bổ sung hoặc sửa thông tin rồi gửi lại.<br>**10a.** Nếu không tạo được hồ sơ, không giữ được khung giờ hoặc lịch không được tạo, hệ thống hiển thị lỗi và lễ tân kiểm tra thông tin trước khi thử lại. Với người bệnh mới, hồ sơ có thể đã được tạo trước khi bước đặt lịch gặp lỗi.<br>**10b.** Nếu lịch đã tạo nhưng chưa mở được hồ sơ tiếp đón, hệ thống cảnh báo và hiển thị mã lịch nếu có. Lễ tân tìm lại lịch và mở case tiếp nhận, không đặt lại lịch.<br>**10c.** Nếu đã gửi yêu cầu đặt lịch nhưng không xác định được case do thiếu mã định danh trả về, hệ thống cảnh báo lễ tân kiểm tra lịch trước khi thử lại. |

[Bằng chứng đối chiếu UC-01](UC-01-dat-lich-tai-quay/DOI-CHIEU.md) · [Biểu đồ tuần tự hiện có](../../output/sequence/4-5-08-dat-lich-tai-quay.svg)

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

[Đối chiếu mã nguồn](UC-02-doi-lich/DOI-CHIEU.md)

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

[Đối chiếu mã nguồn](UC-03-huy-lich/DOI-CHIEU.md)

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

[Đối chiếu mã nguồn](UC-04-doi-bac-si/DOI-CHIEU.md)

### UC-05 – Lễ tân tiếp nhận người bệnh và xử lý công việc tiếp đón

**Bảng UC-05. Đặc tả trường hợp lễ tân tiếp nhận người bệnh và xử lý công việc tiếp đón**

| Trường | Nội dung |
| --- | --- |
| Tên | Lễ tân tiếp nhận người bệnh và xử lý công việc tiếp đón |
| Mô tả | Lễ tân ghi nhận người bệnh đã đến theo lịch hẹn. Sau đó, lễ tân mở công việc tiếp đón và tiếp tục xử lý hồ sơ người bệnh. |
| Tác nhân | Lễ tân (`RECEPTIONIST`). |
| Điều kiện tiên quyết | Lễ tân đã đăng nhập và người bệnh có lịch hẹn trong hệ thống. |
| Kết quả sau | Người bệnh được ghi nhận đã đến; hồ sơ tiếp đón thuộc quyền xử lý của lễ tân và thông tin người bệnh, lịch hẹn liên kết được mở để tiếp tục công việc. |
| Luồng sự kiện chính | 1. Lễ tân tìm người bệnh đến khám theo thông tin tìm kiếm.<br>2. Hệ thống hiển thị thông tin người bệnh và các lịch hẹn tương ứng, gồm dịch vụ, bác sĩ, thời gian và trạng thái lịch.<br>3. Lễ tân chọn “Ghi nhận đến” tại lịch hẹn cần tiếp nhận.<br>4. Hệ thống ghi nhận người bệnh đến và hiển thị thông báo “Đã ghi nhận bệnh nhân đến. Mở case ở chuông công việc để tiếp tục.”<br>5. Lễ tân mở chuông công việc tiếp nhận.<br>6. Hệ thống hiển thị danh sách “Tiếp nhận cần xử lý”, gồm tên người bệnh, mã case, loại tiếp nhận, thời điểm đến, tình trạng hồ sơ và trạng thái xử lý.<br>7. Nếu hồ sơ hiển thị “Chưa nhận”, lễ tân chọn “Nhận xử lý”. Nếu hồ sơ đã hiển thị “Bạn đang xử lý”, lễ tân tiếp tục từ bước 9.<br>8. Hệ thống cập nhật hồ sơ thành “Bạn đang xử lý” và hiển thị “Tiếp tục xử lý”, “Trả lại”.<br>9. Lễ tân chọn “Tiếp tục xử lý”.<br>10. Hệ thống mở thông tin người bệnh và lịch hẹn liên kết để lễ tân tiếp tục công việc. |
| Ngoại lệ | **3a.** Nếu chưa đến ngày hẹn, nút “Ghi nhận đến” tại thẻ người bệnh chưa được bật; lễ tân kiểm tra ngày hẹn.<br>**3b.** Nếu lịch không hợp lệ, hồ sơ đang do người khác xử lý hoặc có thao tác khác đang thực hiện, hệ thống thông báo lỗi; lễ tân kiểm tra lại thông tin trước khi tiếp tục.<br>**6a.** Nếu không tải được danh sách công việc, hệ thống hiển thị lỗi; lễ tân chọn “Làm mới” để tải lại.<br>**7a.** Nếu hồ sơ đã có người khác nhận hoặc đang được xử lý, hệ thống báo lỗi; lễ tân kiểm tra lại trạng thái công việc.<br>**10a.** Nếu không tải được dữ liệu tiếp đón hoặc hồ sơ người bệnh, hệ thống thông báo lỗi; lễ tân kiểm tra và thử lại.<br>**10b.** Nếu không tìm thấy lịch hẹn liên kết, hệ thống cảnh báo và lễ tân kiểm tra hồ sơ người bệnh trước khi tiếp tục. |

**Trường hợp liên quan.** [UC-06](UC-06-thanh-toan-vien-phi/DAC-TA.md) mô tả xử lý thanh toán viện phí. [Đối chiếu mã nguồn](UC-05-tiep-nhan/DOI-CHIEU.md)

### UC-06 – Lễ tân xử lý thanh toán viện phí

**Bảng UC-06. Đặc tả trường hợp lễ tân xử lý thanh toán viện phí**

| Trường | Nội dung |
| --- | --- |
| Tên | Lễ tân xử lý thanh toán viện phí |
| Mô tả | Lễ tân đối chiếu khoản viện phí và chọn phương thức thanh toán cho người bệnh. Hệ thống ghi nhận kết quả theo hình thức tiền mặt, chuyển khoản thủ công hoặc VNPAY. Với chuyển khoản thủ công, giao dịch được xử lý tiếp qua bước xác minh hoặc từ chối. |
| Tác nhân | Lễ tân (`RECEPTIONIST`), người bệnh hoặc người thanh toán và hệ thống VNPAY khi dùng VNPAY. |
| Điều kiện tiên quyết | Lễ tân đã đăng nhập, có quyền xử lý lịch hẹn hoặc hóa đơn cần thanh toán. |
| Kết quả sau | Thu tiền mặt thành công hoặc thanh toán VNPAY được xác nhận hợp lệ làm hóa đơn chuyển sang `PAID`. Chuyển khoản thủ công được ghi nhận ở trạng thái `RECORDED`, hóa đơn chờ xác minh `PAYMENT_PENDING_VERIFICATION`. Khi được xác minh, giao dịch chuyển `VERIFIED` và hóa đơn `PAID`; khi bị từ chối, giao dịch chuyển `REJECTED` và hóa đơn `OUTSTANDING`. |
| Luồng sự kiện chính | 1. Lễ tân tìm người bệnh và mở thông tin lịch hẹn cần xử lý viện phí.<br>2. Hệ thống hiển thị thông tin người bệnh, lịch hẹn, viện phí và số tiền còn phải thu.<br>3. Lễ tân chọn “Thu tiền & Check-in ngay” trên lịch đủ điều kiện.<br>4. Hệ thống mở cửa sổ “Thu tiền viện phí & Check-in tiếp đón”, hiển thị người bệnh, dịch vụ, phòng khám, bác sĩ, số tiền cần thu và các hình thức thanh toán.<br>5. Lễ tân thực hiện một trong ba trường hợp thanh toán dưới đây.<br><br>&emsp;**5a. Tiền mặt**<br>&emsp;1. Lễ tân chọn “Tiền mặt (Cash)”.<br>&emsp;2. Lễ tân thu tiền và nhấn “Xác nhận Thu tiền & Cấp số thứ tự”.<br><br>&emsp;**5b. Chuyển khoản thủ công**<br>&emsp;1. Lễ tân chọn “Quét mã VietQR tại quầy”.<br>&emsp;2. Hệ thống hiển thị ô nhập mã giao dịch và thông tin cần xác minh trước khi tiếp nhận, cấp số.<br>&emsp;3. Người thanh toán thực hiện chuyển khoản và cung cấp mã giao dịch cho lễ tân.<br>&emsp;4. Lễ tân nhập mã giao dịch và chọn “Ghi nhận chờ xác minh”.<br>&emsp;5. Hệ thống thông báo giao dịch đang chờ lễ tân xác minh trước khi check-in.<br>&emsp;6. Lễ tân đang phụ trách hồ sơ mở chuông công việc và chọn “Tiếp tục xử lý”.<br>&emsp;7. Hệ thống hiển thị thông tin hồ sơ, mã chuyển khoản và các thao tác “Xác nhận chuyển khoản”, “Từ chối” khi giao dịch còn chờ xử lý.<br>&emsp;8. Lễ tân đối chiếu giao dịch và chọn “Xác nhận chuyển khoản”.<br>&emsp;9. Hệ thống hiển thị câu hỏi “Xác nhận đã kiểm tra giao dịch?”.<br>&emsp;10. Lễ tân xác nhận đã kiểm tra giao dịch.<br><br>&emsp;**5c. VNPAY**<br>&emsp;1. Lễ tân chọn “Thanh toán VNPay / QR”.<br>&emsp;2. Hệ thống hiển thị thông tin check-in và cấp số chỉ hoàn tất sau khi nhận xác nhận thanh toán từ VNPAY.<br>&emsp;3. Lễ tân nhấn “Tiếp tục thanh toán VNPay”.<br>&emsp;4. Hệ thống chuyển trình duyệt sang trang thanh toán VNPAY.<br>&emsp;5. Người thanh toán thực hiện giao dịch trên VNPAY.<br>&emsp;6. Hệ thống xử lý kết quả VNPAY và đưa trình duyệt trở lại bàn tiếp đón khi có đủ thông tin phiên thanh toán.<br><br>**Tiếp tục luồng chính khi thanh toán được ghi nhận thành công**<br>6. Hệ thống ghi nhận khoản thu tiền mặt, kết quả xác minh chuyển khoản hoặc kết quả thanh toán VNPAY hợp lệ và cập nhật hóa đơn đã thanh toán theo phương thức tương ứng.<br>7. Đối với luồng thu tiền và check-in, khi đủ điều kiện và tiếp nhận thành công, hệ thống mở hoặc sử dụng lại ca khám, cập nhật lịch đã check-in và tạo lượt chờ đầu tiên.<br>8. Hệ thống cập nhật thông tin để lễ tân theo dõi. Với tiền mặt, màn hình có thể mở phiếu tiếp đón sau khi tải lại lịch; với VNPAY, màn hình có thể mở phiếu khi đã có số thứ tự. |
| Ngoại lệ | **3a.** Nếu lịch chưa đủ điều kiện tiếp nhận, thao tác thu tiền và check-in có thể bị vô hiệu hoặc hệ thống hiển thị lý do để lễ tân kiểm tra lịch.<br>**3b.** Lễ tân có thể mở chi tiết hóa đơn, đối chiếu số tiền và chọn “Thu tiền mặt”. Hệ thống ghi nhận khoản thu và tải lại thông tin lịch, hóa đơn.<br>**3c.** Với hóa đơn chỉ định phát sinh còn số dư, lễ tân có thể chọn “Thu tiền phát sinh”, đối chiếu thông tin và chọn “Xác nhận Thu tiền”. Hệ thống ghi nhận khoản thu và cập nhật thông tin viện phí phát sinh.<br>**5a.2a.** Nếu hóa đơn hoặc hồ sơ đã thay đổi, đang có thao tác khác, giao dịch VNPAY đang hoạt động hoặc dữ liệu không hợp lệ, hệ thống có thể từ chối yêu cầu và hiển thị lỗi. Lễ tân kiểm tra trạng thái trước khi thử lại.<br>**5b.4a.** Nếu mã chuyển khoản sau khi bỏ khoảng trắng ngắn hơn ba ký tự, hệ thống báo lỗi để lễ tân bổ sung.<br>**5b.6a.** Nếu case chưa có người nhận, lễ tân nhận công việc trước khi tiếp tục xử lý.<br>**5b.8a.** Nếu từ chối giao dịch, lễ tân chọn “Từ chối”. Hệ thống mở cửa sổ “Từ chối giao dịch”; lễ tân nhập lý do và xác nhận. Hệ thống ghi nhận kết quả từ chối và làm mới thông tin.<br>**5b.8b.** Nếu lý do từ chối sau khi bỏ khoảng trắng ngắn hơn ba ký tự, nút “Từ chối giao dịch” chưa được bật.<br>**5b.10a.** Nếu giao dịch, hóa đơn hoặc người phụ trách đã thay đổi, hệ thống báo lỗi để lễ tân kiểm tra lại công việc.<br>**5c.4a.** Nếu không tạo được giao dịch VNPAY hoặc thiếu cấu hình cần thiết, hệ thống báo lỗi và chưa chuyển đến trang thanh toán.<br>**5c.6a.** Nếu thiếu phiên thanh toán ban đầu hoặc mã tham chiếu không khớp, trang kết quả báo không thể khôi phục phiên.<br>**5c.6b.** Nếu chữ ký hoặc số tiền kết quả không hợp lệ, hệ thống không ghi nhận thanh toán thành công.<br>**6a.** Nếu VNPAY chưa xác nhận hoặc trả kết quả không thành công, lễ tân kiểm tra lại kết quả và trạng thái hóa đơn. Trường hợp kết quả thành công nhưng hóa đơn không còn đủ điều kiện có thể được ghi nhận để đối soát.<br>**7a.** Nếu chuyển khoản đã được xác nhận nhưng tiếp nhận thất bại, hệ thống cảnh báo cần kiểm tra trạng thái check-in trước khi thử tiếp nhận lại.<br>**8a.** Nếu khoản thu đã ghi nhận nhưng việc tải lại hoặc tiếp nhận chưa hoàn tất, lễ tân kiểm tra hóa đơn, lịch hẹn và công việc tiếp đón trước khi thao tác lại. |

**Trường hợp liên quan.** UC-05 mô tả ghi nhận người bệnh đến và mở công việc tiếp đón. [Đối chiếu mã nguồn và trạng thái kiểm thử](UC-06-thanh-toan-vien-phi/DOI-CHIEU.md)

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

**Trường hợp liên quan.** Sau khi gọi, bác sĩ có thể mở ca khám và bắt đầu khám theo UC-13 của tài liệu use case tổng thể trước đây. [Đối chiếu](UC-07-goi-so/DOI-CHIEU.md)

### UC-08 – Quản lý phòng khám quản lý lịch làm việc của bác sĩ

**Bảng UC-08. Đặc tả trường hợp quản lý lịch làm việc của bác sĩ**

| Trường | Nội dung |
| --- | --- |
| Tên | Quản lý phòng khám quản lý lịch làm việc của bác sĩ |
| Mô tả | Quản lý xem lịch làm việc của bác sĩ và thực hiện xếp ca. Quản lý có thể cập nhật ca định kỳ hoặc điều chỉnh một khoảng ca bổ sung, nghỉ khi cần. |
| Tác nhân | Quản lý phòng khám (`CLINIC_MANAGER`). |
| Điều kiện tiên quyết | Quản lý đã đăng nhập và có quyền truy cập khu vực quản lý lịch phòng khám. |
| Kết quả sau | Lịch theo tuần được hiển thị. Nếu thao tác thay đổi thành công, ca định kỳ hoặc khoảng điều chỉnh được lưu hay hủy theo lựa chọn và thông tin lịch được tải lại. |
| Luồng sự kiện chính | 1. Quản lý mở “Lịch toàn phòng khám” và chọn tuần cần xem.<br>2. Hệ thống hiển thị bác sĩ, các khoảng làm việc hiệu lực, ca bổ sung, nghỉ đã duyệt và thông tin chưa có giờ khả dụng.<br>3. Quản lý chọn bác sĩ cần xếp ca.<br>4. Hệ thống mở “Xếp ca bác sĩ”, hiển thị danh sách ca định kỳ, biểu mẫu ca định kỳ và mục “Ca bổ sung / ngày nghỉ”.<br>5. Quản lý thực hiện một trong các trường hợp sau.<br><br>&emsp;**5a. Tạo ca định kỳ**<br>&emsp;1. Quản lý nhập thứ trong tuần, giờ bắt đầu, giờ kết thúc, ngày bắt đầu, thời lượng mỗi lượt, có thể chọn ngày kết thúc và phòng, rồi nhấn “Tạo ca làm”.<br>&emsp;2. Hệ thống lưu ca hợp lệ.<br><br>&emsp;**5b. Sửa ca định kỳ**<br>&emsp;1. Quản lý chọn “Sửa” ở ca chưa bắt đầu.<br>&emsp;2. Hệ thống hiển thị thông tin ca trên biểu mẫu “Sửa ca định kỳ”.<br>&emsp;3. Quản lý điều chỉnh thông tin và chọn “Lưu thay đổi”.<br>&emsp;4. Hệ thống lưu ca hợp lệ.<br><br>&emsp;**5c. Hủy ca định kỳ**<br>&emsp;1. Quản lý chọn “Hủy” ở ca định kỳ đang hiệu lực.<br>&emsp;2. Hệ thống mở cửa sổ “Hủy lịch làm việc?” và ô nhập lý do hủy.<br>&emsp;3. Quản lý nhập lý do và chọn “Xác nhận hủy”.<br>&emsp;4. Hệ thống hủy ca.<br><br>&emsp;**5d. Thêm ca bổ sung hoặc khoảng nghỉ**<br>&emsp;1. Quản lý mở mục “Ca bổ sung / ngày nghỉ”.<br>&emsp;2. Hệ thống hiển thị các khoảng đang có và biểu mẫu chọn loại thay đổi, thời điểm bắt đầu, kết thúc, lý do hoặc phòng và ghi chú.<br>&emsp;3. Quản lý chọn “Nghỉ / không sẵn sàng” hoặc “Ca bổ sung”, nhập thời gian, thông tin tương ứng và chọn “Lưu thay đổi ca”.<br>&emsp;4. Hệ thống lưu khoảng điều chỉnh hợp lệ.<br><br>&emsp;**5e. Hủy ca bổ sung hoặc khoảng nghỉ**<br>&emsp;1. Quản lý chọn “Hủy” tại khoảng điều chỉnh đang hiệu lực.<br>&emsp;2. Hệ thống mở cửa sổ “Hủy ca bổ sung / nghỉ?” và ô nhập lý do hủy.<br>&emsp;3. Quản lý nhập lý do và chọn “Xác nhận hủy”.<br>&emsp;4. Hệ thống hủy khoảng điều chỉnh.<br><br>6. Hệ thống tải lại thông tin lịch và hiển thị thông báo tương ứng khi thao tác hoàn tất. |
| Ngoại lệ | **2a.** Nếu không tải được lịch, hệ thống hiển thị lỗi và cho phép quản lý chọn “Thử lại”.<br>**5a.1a.** Nếu giờ kết thúc không sau giờ bắt đầu hoặc ngày kết thúc trước ngày bắt đầu, hệ thống hiển thị thông báo và chưa gửi thay đổi.<br>**5a.2a.** Nếu ca định kỳ trùng lịch, hệ thống mở cửa sổ “Ca làm việc bị trùng lịch”; quản lý đóng thông báo và sửa thông tin.<br>**5b.1a.** Nút “Sửa” chỉ được hiển thị cho ca có ngày bắt đầu hiệu lực trong tương lai.<br>**5b.4a.** Nếu ca trùng lịch, đã thay đổi phiên bản hoặc không còn được phép sửa, hệ thống báo lỗi và quản lý kiểm tra lại ca.<br>**5c.3a, 5e.3a.** Nếu lý do sau khi bỏ khoảng trắng ít hơn ba ký tự, nút “Xác nhận hủy” chưa được bật.<br>**5d.3a.** Nếu thời điểm kết thúc không sau thời điểm bắt đầu, hệ thống báo lỗi; các khoảng không hợp lệ hoặc xung đột cũng có thể bị từ chối khi lưu. |

**Trường hợp liên quan.** UC-09 mô tả bác sĩ xem lịch và gửi yêu cầu nghỉ. UC-10 mô tả xử lý yêu cầu nghỉ. [Đối chiếu](UC-08-quan-ly-lich-bac-si/DOI-CHIEU.md)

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

**Trường hợp liên quan.** UC-08 mô tả quản lý xếp ca. UC-10 mô tả quản lý xử lý yêu cầu nghỉ. [Đối chiếu](UC-09-bac-si-xem-lich-va-xin-nghi/DOI-CHIEU.md)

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

**Trường hợp liên quan.** UC-09 mô tả bác sĩ gửi hoặc rút yêu cầu. UC-08 mô tả quản lý lịch và ca làm việc. [Đối chiếu](UC-10-xu-ly-yeu-cau-nghi-bac-si/DOI-CHIEU.md)

[Bằng chứng kiểm thử trước khi gộp](BAO-CAO-KIEM-THU.md)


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

[Bằng chứng đối chiếu UC-11](UC-11-dat-lich-truc-tuyen/DOI-CHIEU.md)


### UC-12 – Thai phụ theo dõi lịch hẹn, phiếu hẹn và lượt chờ

**Bảng UC-12. Đặc tả trường hợp thai phụ theo dõi lịch hẹn, phiếu hẹn và lượt chờ**

| Trường | Nội dung |
| --- | --- |
| Tên | Thai phụ theo dõi lịch hẹn, phiếu hẹn và lượt chờ |
| Mô tả | Thai phụ xem các lịch hẹn của mình và mở phiếu hẹn để theo dõi thông tin khám. Khi đã có dữ liệu lượt chờ, số thứ tự và trạng thái liên quan cũng được hiển thị cùng lịch. |
| Tác nhân | Thai phụ (`PATIENT`). |
| Điều kiện tiên quyết | Thai phụ đã đăng nhập và có lịch hẹn để theo dõi trong luồng chính. |
| Kết quả sau | Thai phụ xem được thông tin lịch, phiếu hẹn và thông tin lượt chờ khi dữ liệu đã được ghi nhận. |
| Luồng sự kiện chính | 1. Thai phụ chọn “Lịch hẹn của tôi”.<br>2. Hệ thống hiển thị danh sách lịch hẹn và các mục “Lịch hẹn sắp tới”, “Lịch sử khám”, “Đã hủy”, “Tất cả”, cùng ô tìm kiếm.<br>3. Thai phụ chọn nhóm lịch hoặc nhập từ khóa để tìm lịch cần xem.<br>4. Hệ thống hiển thị các lịch phù hợp, gồm thông tin tóm tắt, trạng thái và số thứ tự khi đã có.<br>5. Thai phụ chọn “Phiếu hẹn” hoặc “Xem Chi Tiết Phiếu Hẹn” tại lịch cần theo dõi.<br>6. Hệ thống hiển thị phiếu hẹn điện tử, gồm mã lịch, dịch vụ, ngày giờ, bác sĩ, phòng, trạng thái, thông tin thanh toán và thông tin lượt chờ khi có dữ liệu.<br>7. Thai phụ xem thông tin và có thể sao chép mã hoặc chọn “In phiếu hẹn”. |
| Ngoại lệ | **2a.** Nếu không tải được lịch, hệ thống hiển thị lỗi để thai phụ kiểm tra và thử lại.<br>**4a.** Nếu không có lịch phù hợp, hệ thống hiển thị trạng thái không có kết quả.<br>**6a.** Nếu chưa có thông tin lượt chờ hoặc hóa đơn, phiếu vẫn có thể hiển thị thông tin lịch đã tải; không kết luận đã cấp số.<br>**6b.** Nếu phiếu không tồn tại hoặc không thuộc quyền truy cập, hệ thống thông báo không tìm thấy phiếu hẹn. |

[Bằng chứng đối chiếu UC-12](UC-12-theo-doi-lich-hen/DOI-CHIEU.md)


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

[Bằng chứng đối chiếu UC-13](UC-13-quan-ly-thong-bao/DOI-CHIEU.md)
