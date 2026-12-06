# Đặc tả use case của quản trị viên

Actor <code>ADMIN</code> trong không gian quản trị, đối chiếu với mã nguồn tại <code>cc3a188</code>.
Bộ đặc tả dùng mã UC-19 đến UC-23 và Hình 26 đến Hình 34 của phạm vi quản trị.

| Use case | Luồng đại diện | Ảnh | Mã nguồn hình |
| --- | --- | --- | --- |
| [UC-19](#uc-19) | Tạo tài khoản và gán vai trò | [Hình 26](./UC-19-quan-ly-tai-khoan.svg) | [PlantUML](./UC-19-quan-ly-tai-khoan.puml) |
| [UC-19](#uc-19) | Tạm khóa tài khoản bác sĩ | [Hình 31](./UC-19-khoa-tai-khoan-bac-si.svg) | [PlantUML](./UC-19-khoa-tai-khoan-bac-si.puml) |
| [UC-20](#uc-20) | Tra cứu và cập nhật hồ sơ bác sĩ | [Hình 27](./UC-20-cap-nhat-ho-so-bac-si.svg) | [PlantUML](./UC-20-cap-nhat-ho-so-bac-si.puml) |
| [UC-20](#uc-20) | Tạo hồ sơ bác sĩ kèm tài khoản và hoàn tác khi trùng giấy phép | [Hình 32](./UC-20-tao-ho-so-bac-si-kem-tai-khoan.svg) | [PlantUML](./UC-20-tao-ho-so-bac-si-kem-tai-khoan.puml) |
| [UC-21](#uc-21) | Lập lịch áp dụng giá khám cho dịch vụ | [Hình 28](./UC-21-lap-lich-gia-kham.svg) | [PlantUML](./UC-21-lap-lich-gia-kham.puml) |
| [UC-21](#uc-21) | Kích hoạt dịch vụ cho phép nâng hạng bác sĩ | [Hình 33](./UC-21-kich-hoat-dich-vu.svg) | [PlantUML](./UC-21-kich-hoat-dich-vu.puml) |
| [UC-22](#uc-22) | Xem thống kê và tải báo cáo PDF | [Hình 29](./UC-22-xem-va-xuat-bao-cao-pdf.svg) | [PlantUML](./UC-22-xem-va-xuat-bao-cao-pdf.puml) |
| [UC-23](#uc-23) | Lọc nhật ký kiểm toán và xem chi tiết | [Hình 30](./UC-23-tra-cuu-nhat-ky-kiem-toan.svg) | [PlantUML](./UC-23-tra-cuu-nhat-ky-kiem-toan.puml) |
| [UC-23](#uc-23) | Giám sát tình trạng dịch vụ | [Hình 34](./UC-23-giam-sat-tinh-trang-dich-vu.svg) | [PlantUML](./UC-23-giam-sat-tinh-trang-dich-vu.puml) |

## UC-19

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Quản lý tài khoản và quyền truy cập</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Tra cứu và quản lý vòng đời tài khoản. Vai trò được gán khi tạo tài khoản và giữ cố định.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td>Quản trị viên (<code>ADMIN</code>)</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Quản trị viên đã đăng nhập vào không gian quản trị bằng tài khoản đang hoạt động.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Tài khoản mới được tạo ở trạng thái hoạt động với vai trò đã chọn. Danh sách được tải lại để quản trị viên tra cứu kết quả.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
        <ol>
          <li>Quản trị viên mở mục Người dùng.</li>
          <li>Hệ thống hiển thị danh sách tài khoản và các điều kiện tra cứu.
            <ol type="a">
              <li>Dữ liệu hiển thị trong danh sách
                <ol type="i">
                  <li>Email.</li>
                  <li>Mã tài khoản rút gọn.</li>
                  <li>Vai trò.</li>
                  <li>Trạng thái.</li>
                </ol>
              </li>
              <li>Điều kiện tra cứu
                <ol type="i">
                  <li>Từ khóa email.</li>
                  <li>Vai trò.</li>
                  <li>Trạng thái.</li>
                  <li>Trang và số mục mỗi trang.</li>
                </ol>
              </li>
            </ol>
          </li>
          <li>Quản trị viên chọn tạo tài khoản mới.</li>
          <li>Hệ thống mở biểu mẫu tạo tài khoản.
            <ol type="a">
              <li>Dữ liệu bắt buộc
                <ol type="i">
                  <li>Email đăng nhập.</li>
                  <li>Mật khẩu từ tám ký tự.</li>
                  <li>Xác nhận mật khẩu.</li>
                  <li>Các vai trò trong phạm vi đặc tả gồm quản trị viên, quản lý phòng khám, bác sĩ, lễ tân và bệnh nhân.</li>
                </ol>
              </li>
            </ol>
          </li>
          <li>Quản trị viên điền biểu mẫu rồi xác nhận tạo.</li>
          <li>Hệ thống kiểm tra định dạng email, độ dài mật khẩu và hai lần nhập mật khẩu khớp.</li>
          <li>Hệ thống kiểm tra người yêu cầu là quản trị viên đang hoạt động.</li>
          <li>Hệ thống chuẩn hóa email, kiểm tra trùng và xác nhận vai trò đã được khởi tạo.</li>
          <li>Hệ thống băm mật khẩu, tạo tài khoản hoạt động và gán vai trò đã chọn trong cùng giao dịch.</li>
          <li>Màn hình thông báo đã tạo tài khoản và tải lại danh sách.</li>
        </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng thay thế</th>
      <td>
        <ol>
          <li>Tra cứu hoặc sửa tài khoản. Quản trị viên lọc danh sách, mở chi tiết hoặc chọn sửa. Biểu mẫu cho phép sửa email và nhập mật khẩu mới tùy chọn. Vai trò hiện tại chỉ đọc. Khi sửa thành công, màn hình cập nhật thông tin.</li>
          <li>Tạm khóa hoặc kích hoạt. Quản trị viên chọn tài khoản đích và xác nhận. Khi tạm khóa, giao diện yêu cầu lý do ít nhất ba ký tự. Với tài khoản bác sĩ có hồ sơ tương ứng, giao diện còn đồng bộ hồ sơ bác sĩ trong lúc đổi trạng thái.</li>
          <li>Xóa tài khoản. Quản trị viên chọn Xóa rồi xác nhận. Khi xóa thành công, hệ thống làm mới danh sách. Hệ thống từ chối thao tác tự xóa và xóa quản trị viên duy nhất còn lại.</li>
        </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>6a.</strong> Nếu email sai định dạng, mật khẩu chưa đủ dài hoặc hai lần nhập không khớp, biểu mẫu yêu cầu sửa trước khi gửi.</p>
        <p><strong>7a.</strong> Nếu thông tin xác thực bị thiếu hoặc tài khoản thiếu quyền, hệ thống từ chối thao tác.</p>
        <p><strong>8a.</strong> Nếu email đã được sử dụng, màn hình thông báo trùng và không tạo tài khoản.</p>
        <p><strong>8b.</strong> Nếu vai trò được chọn chưa được khởi tạo, hệ thống trả lý do và không tạo tài khoản.</p>
        <p><strong>10a.</strong> Nếu tải lại danh sách gặp lỗi sau khi tạo thành công, màn hình báo lỗi tải danh sách. Tài khoản đã tạo vẫn tồn tại.</p>
      </td>
    </tr>
  </tbody>
</table>

Hình 26 mô tả thao tác tạo ở màn hình Người dùng. Mã lỗi chính gồm HTTP 409 cho email đã đăng ký, HTTP 400 khi vai trò chưa được khởi tạo, HTTP 401/403 ở bước xác thực và phân quyền. Trong luồng tạo, hàm ghi nhật ký phía giao diện khởi chạy bất đồng bộ nếu thao tác đủ điều kiện ghi. Kết quả ghi nhật ký độc lập với thông báo tạo tài khoản.

[Hình 31](./UC-19-khoa-tai-khoan-bac-si.svg) mô tả trường hợp tài khoản bác sĩ đang hoạt động và có hồ sơ đang hoạt động trong kết quả tra cứu. Quản trị viên nhập lý do tạm khóa. Hệ thống chuyển hồ sơ bác sĩ sang ngừng hoạt động trước, rồi khóa tài khoản. Nếu tra cứu hoặc cập nhật hồ sơ thất bại, giao diện báo lỗi ngay. Nếu đã cập nhật hồ sơ nhưng không khóa được tài khoản, giao diện báo lỗi và không tự khôi phục hồ sơ.

**Đối chiếu mã nguồn.** [AdminUsersPage.tsx](../../frontend/src/modules/admin/pages/AdminUsersPage.tsx) · [adminUsers.ts](../../frontend/src/services/adminUsers.ts) · [admin-users.controller.ts](../../services/apps/auth-service/src/admin-users/admin-users.controller.ts) · [admin-users.service.ts](../../services/apps/auth-service/src/admin-users/admin-users.service.ts) · [admin-auth.guard.ts](../../services/apps/auth-service/src/admin-users/guards/admin-auth.guard.ts) · [AuthSessionProvider.tsx](../../frontend/src/app/AuthSessionProvider.tsx) · [auditInterceptor.ts](../../frontend/src/services/auditInterceptor.ts) · [Kong](../../docs/api-specs/kong.yml)

## UC-20

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Quản lý hồ sơ bác sĩ và người bệnh, tra cứu hồ sơ lễ tân</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Quản trị viên tra cứu hồ sơ và cập nhật các dữ liệu hành chính hoặc chuyên môn thuộc phạm vi quản trị.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td>Quản trị viên (<code>ADMIN</code>)</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Quản trị viên đã đăng nhập. Hồ sơ bác sĩ được chọn trong luồng chính đang có trên danh sách.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Bản hiện hành của hồ sơ bác sĩ được cập nhật. Màn hình hiển thị kết quả lưu và tải lại danh sách.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
        <ol>
          <li>Quản trị viên mở mục Bác sĩ.</li>
          <li>Hệ thống hiển thị danh sách và các điều kiện lọc.
            <ol type="a">
              <li>Điều kiện tra cứu
                <ol type="i">
                  <li>Từ khóa tên bác sĩ hoặc số chứng chỉ hành nghề.</li>
                  <li>Chuyên khoa.</li>
                  <li>Trạng thái.</li>
                </ol>
              </li>
              <li>Dữ liệu trong danh sách
                <ol type="i">
                  <li>Họ tên và thông tin nhận diện bác sĩ.</li>
                  <li>Số chứng chỉ hành nghề.</li>
                  <li>Chuyên khoa.</li>
                  <li>Trạng thái.</li>
                </ol>
              </li>
            </ol>
          </li>
          <li>Quản trị viên tìm và chọn xem chi tiết một bác sĩ.</li>
          <li>Màn hình mở khung chi tiết, lấy hồ sơ hiện hành và lấy email đăng nhập nếu hồ sơ có tài khoản liên kết.
            <ol type="a">
              <li>Dữ liệu chuyên môn
                <ol type="i">
                  <li>Họ và tên.</li>
                  <li>Số chứng chỉ hành nghề.</li>
                  <li>Hạng tư vấn.</li>
                  <li>Chuyên khoa.</li>
                  <li>Năm bắt đầu hành nghề.</li>
                  <li>Tiểu sử.</li>
                </ol>
              </li>
              <li>Dữ liệu liên quan
                <ol type="i">
                  <li>Email tài khoản liên kết khi lấy được.</li>
                  <li>Ảnh đại diện nếu có.</li>
                </ol>
              </li>
            </ol>
          </li>
          <li>Quản trị viên chọn chỉnh sửa hồ sơ.</li>
          <li>Hệ thống lấy bản hồ sơ và phiên bản hiện hành để điền biểu mẫu.
            <ol type="a">
              <li>Dữ liệu có thể lưu vào hồ sơ
                <ol type="i">
                  <li>Họ và tên.</li>
                  <li>Số chứng chỉ hành nghề.</li>
                  <li>Hạng tư vấn.</li>
                  <li>Chuyên khoa chính.</li>
                  <li>Năm bắt đầu hành nghề.</li>
                  <li>Tiểu sử hoặc quá trình công tác.</li>
                </ol>
              </li>
            </ol>
          </li>
          <li>Quản trị viên chỉnh dữ liệu chuyên môn rồi chọn lưu.</li>
          <li>Giao diện kiểm tra trường bắt buộc và đối chiếu năm hành nghề với số năm kinh nghiệm của hạng tư vấn.</li>
          <li>Hệ thống kiểm tra quyền, trạng thái chuyên khoa nếu đổi chuyên khoa và dữ liệu gửi lên.</li>
          <li>Hệ thống lưu thay đổi khi phiên bản hồ sơ còn khớp, tăng phiên bản và ghi sự kiện kiểm toán trong cùng giao dịch.</li>
          <li>Hệ thống trả hồ sơ đã lưu. Màn hình cập nhật thông tin đang xem, thông báo kết quả và tải lại danh sách.</li>
        </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng thay thế</th>
      <td>
        <ol>
          <li>Tạo hồ sơ bác sĩ. Quản trị viên điền thông tin đăng nhập và thông tin chuyên môn. Giao diện tạo tài khoản bác sĩ rồi tạo hồ sơ liên kết. Nếu bước tạo hồ sơ thất bại sau khi có tài khoản, giao diện thử xóa tài khoản vừa tạo và thông báo lỗi.</li>
          <li>Kích hoạt, tạm khóa hoặc xóa hồ sơ bác sĩ. Khi tạm khóa, giao diện yêu cầu lý do. Khi xóa, giao diện vô hiệu hóa tài khoản liên kết trước nếu cần, rồi yêu cầu xóa hồ sơ khỏi danh sách hoạt động. Nếu xóa thất bại sau khi đổi trạng thái tài khoản, giao diện thử khôi phục trạng thái trước đó. Lịch sử khám được giữ lại.</li>
          <li>Sửa ảnh hoặc email của bác sĩ. Ở lần lưu có thay đổi, giao diện xử lý ảnh riêng và cập nhật email ở dịch vụ tài khoản sau khi đã lưu phần hồ sơ. Nếu một phần thất bại, màn hình báo phần chưa cập nhật và giữ dữ liệu hồ sơ đã lưu.</li>
          <li>Quản lý hồ sơ người bệnh. Quản trị viên tra cứu theo họ tên, điện thoại hoặc căn cước. Quản trị viên có thể tạo hồ sơ, sửa họ tên, ngày sinh, điện thoại, định danh và địa chỉ, quản lý người liên hệ khẩn cấp gồm tên, quan hệ, điện thoại, thứ tự ưu tiên. Nếu có tài khoản liên kết, có thể tạm khóa hoặc kích hoạt tài khoản.</li>
          <li>Tra cứu hồ sơ lễ tân theo đường dẫn dữ liệu quản trị. Trang dữ liệu cho phép xem danh sách và mở bản ghi lễ tân. Dịch vụ hồ sơ lễ tân có xử lý sửa hồ sơ và ngừng hoạt động cho vai trò quản trị qua API riêng.</li>
        </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>4a.</strong> Nếu không tải được chi tiết hoặc email bổ sung, giao diện giữ thông tin đang có.</p>
        <p><strong>8a.</strong> Nếu năm bắt đầu hành nghề và hạng tư vấn không đáp ứng số năm yêu cầu, giao diện báo lý do và dừng lưu.</p>
        <p><strong>9a.</strong> Nếu chuyên khoa được đổi sang chuyên khoa chưa hoạt động, hệ thống từ chối cập nhật.</p>
        <p><strong>10a.</strong> Nếu hồ sơ đã thay đổi từ lúc mở biểu mẫu, hệ thống từ chối ghi đè. Quản trị viên có thể mở lại hồ sơ để lấy bản mới.</p>
      </td>
    </tr>
  </tbody>
</table>

Hình 27 lấy một lần sửa dữ liệu chuyên môn trong đó hồ sơ có tài khoản liên kết, chuyên khoa chính được đổi, ảnh và email được giữ nguyên. Thông tin học hàm hoặc học vị hiển thị ở form sửa nhưng hàm lưu hiện tại chưa gửi trường này. Lỗi xác nhận chính gồm HTTP 409 VERSION_CONFLICT và HTTP 422 SPECIALTY_NOT_ACTIVE. Sự kiện doctor.profile_updated được ghi vào audit outbox của Doctor Service trong giao dịch.

[Hình 32](./UC-20-tao-ho-so-bac-si-kem-tai-khoan.svg) mô tả trường hợp hệ thống đã tạo tài khoản bác sĩ nhưng giấy phép hành nghề trùng với hồ sơ đã có. Doctor Service trả HTTP 409 LICENSE_NUMBER_EXISTS. Giao diện xóa tài khoản vừa tạo rồi báo lỗi trùng giấy phép. Nếu yêu cầu xóa cũng thất bại, giao diện yêu cầu quản trị viên kiểm tra tài khoản đó trước khi thử lại.

**Đối chiếu mã nguồn.** [AdminDoctorsPage.tsx](../../frontend/src/modules/admin/pages/AdminDoctorsPage.tsx) · [adminDoctors.ts](../../frontend/src/services/adminDoctors.ts) · [doctor.controller.ts](../../services/apps/doctor-service/src/doctors/doctor.controller.ts) · [doctor.service.ts](../../services/apps/doctor-service/src/doctors/doctor.service.ts) · [AdminPatientsPage.tsx](../../frontend/src/modules/admin/pages/AdminPatientsPage.tsx) · [adminPatients.ts](../../frontend/src/services/adminPatients.ts) · [resources.tsx](../../frontend/src/modules/admin/resources.tsx) · [receptionists.controller.ts](../../services/apps/receptionist-service/src/receptionists/receptionists.controller.ts) · [Kong](../../docs/api-specs/kong.yml)

## UC-21

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Cấu hình chuyên khoa, dịch vụ và biểu giá</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Quản trị viên cấu hình danh mục dùng cho khám bệnh và các khoản giá hoặc phụ thu theo thời gian hiệu lực.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td>Quản trị viên (<code>ADMIN</code>)</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Quản trị viên đã đăng nhập. Dịch vụ muốn lên lịch giá đã tồn tại trong danh mục.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Giá mới được lưu ở trạng thái đã lên lịch với khoảng hiệu lực đã chọn. Danh sách dịch vụ và giá được cập nhật theo luồng giao diện.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
        <ol>
          <li>Quản trị viên mở Dịch vụ và giá.</li>
          <li>Hệ thống hiển thị danh sách dịch vụ và các bộ lọc.
            <ol type="a">
              <li>Thông tin dịch vụ
                <ol type="i">
                  <li>Mã và tên.</li>
                  <li>Loại dịch vụ.</li>
                  <li>Chuyên khoa.</li>
                  <li>Giá viện phí hiển thị và trạng thái.</li>
                </ol>
              </li>
            </ol>
          </li>
          <li>Quản trị viên chọn dịch vụ muốn đặt giá và mở cửa sổ thiết lập giá.</li>
          <li>Hệ thống hiển thị biểu mẫu cùng tên dịch vụ đang thao tác.
            <ol type="a">
              <li>Giá
                <ol type="i">
                  <li>Mức viện phí tính bằng đồng Việt Nam.</li>
                  <li>Trạng thái giá với lựa chọn áp dụng ngay hoặc lên lịch.</li>
                </ol>
              </li>
              <li>Khoảng hiệu lực khi lên lịch
                <ol type="i">
                  <li>Ngày và giờ bắt đầu, bắt buộc.</li>
                  <li>Ngày và giờ kết thúc, tùy chọn.</li>
                </ol>
              </li>
            </ol>
          </li>
          <li>Quản trị viên nhập mức giá, chọn lên lịch áp dụng và điền khoảng hiệu lực.</li>
          <li>Quản trị viên xác nhận thiết lập.</li>
          <li>Hệ thống kiểm tra trường bắt buộc và thời điểm bắt đầu.</li>
          <li>Hệ thống kiểm tra dịch vụ tồn tại và xác nhận thời điểm kết thúc sau thời điểm bắt đầu khi có cả hai.</li>
          <li>Hệ thống đối chiếu các giá đang hoạt động hoặc đã lên lịch của cùng dịch vụ và đơn vị tiền tệ để phát hiện khoảng thời gian trùng.</li>
          <li>Hệ thống ghi mức giá mới và trả thông tin giá đã lên lịch.</li>
          <li>Màn hình thông báo thiết lập thành công và tải lại danh sách dịch vụ.</li>
          <li>Khi đang xem chi tiết đúng dịch vụ, hệ thống tải lại danh sách biểu giá của dịch vụ đó.</li>
        </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng thay thế</th>
      <td>
        <ol>
          <li>Áp dụng ngay. Quản trị viên chọn Áp dụng ngay. Hệ thống lấy thời điểm hiện tại làm ngày bắt đầu, sau đó vẫn kiểm tra khoảng giá đã có trước khi lưu.</li>
          <li>Quản lý chuyên khoa. Quản trị viên thêm mã, tên, mô tả hoặc sửa chuyên khoa đã có. Có thể thay đổi trạng thái theo điều kiện của chuyên khoa. Nếu còn bác sĩ hoạt động thuộc chuyên khoa, hệ thống có thể từ chối tạm khóa theo quy tắc hiện hành.</li>
          <li>Quản lý dịch vụ và thẻ phân loại. Quản trị viên tạo hoặc sửa dịch vụ, chọn loại, chuyên khoa, thẻ và chính sách chọn bác sĩ phù hợp. Trên biểu mẫu dịch vụ có lựa chọn bật đánh giá sinh non cho ca khám. Hệ thống có xử lý kích hoạt, tạm dừng và xóa dịch vụ nháp. Với thẻ phân loại, có xử lý thêm, sửa và xóa.</li>
          <li>Phụ thu và hủy giá. Quản trị viên có thể chọn hạng bác sĩ hiện có, nhập số tiền và khoảng áp dụng của phụ thu. Có thể hủy giá hoặc phụ thu đã lưu theo thao tác tương ứng.</li>
        </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>7a.</strong> Nếu chưa nhập giá, thiếu ngày bắt đầu khi lên lịch hoặc ngày bắt đầu không đạt kiểm tra của biểu mẫu, hệ thống yêu cầu sửa trước khi gửi.</p>
        <p><strong>8a.</strong> Nếu dịch vụ không còn tồn tại hoặc khoảng ngày không hợp lệ, hệ thống trả lỗi và chưa lưu giá.</p>
        <p><strong>9a.</strong> Nếu khoảng hiệu lực trùng với giá đã hoạt động hoặc đã lên lịch, hệ thống từ chối thiết lập.</p>
      </td>
    </tr>
  </tbody>
</table>

Hình 28 dùng nhánh lên lịch từ khung chi tiết dịch vụ đang mở. Lỗi tương ứng gồm HTTP 404 SERVICE_NOT_FOUND, HTTP 400 INVALID_PRICE_INTERVAL và HTTP 409 BASE_PRICE_OVERLAP. Nhóm danh mục chưa có logic lưu và nút tạo nhóm bị khóa. Hạng bác sĩ có endpoint đọc, còn phụ thu theo hạng có xử lý lưu riêng. Thao tác xóa chuyên khoa và các nút bật/tắt thẻ gọi các tuyến chưa có handler tương ứng. Phần đặc tả ghi các thao tác lưu có bằng chứng backend.

[Hình 33](./UC-21-kich-hoat-dich-vu.svg) mô tả thao tác kích hoạt một dịch vụ cho phép nâng hạng bác sĩ. Dịch vụ được kích hoạt khi có mức phụ thu hạng Cơ bản đang hiệu lực bằng 0 đồng. Nếu thiếu mức phụ thu này hoặc mức đang hiệu lực khác 0 đồng, Catalog từ chối với HTTP 409 BASIC_RANK_SURCHARGE_REQUIRED.

**Đối chiếu mã nguồn.** [AdminServicesPage.tsx](../../frontend/src/modules/admin/pages/AdminServicesPage.tsx) · [AdminSpecialtiesPage.tsx](../../frontend/src/modules/admin/pages/AdminSpecialtiesPage.tsx) · [adminCatalog.ts](../../frontend/src/services/adminCatalog.ts) · [catalog-admin.controller.ts](../../services/apps/service-catalog-service/src/catalog/catalog-admin.controller.ts) · [catalog.service.ts](../../services/apps/service-catalog-service/src/catalog/catalog.service.ts) · [doctor.controller.ts](../../services/apps/doctor-service/src/doctors/doctor.controller.ts) · [auditInterceptor.ts](../../frontend/src/services/auditInterceptor.ts) · [Kong](../../docs/api-specs/kong.yml)

## UC-22

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Xem thống kê hoạt động và xuất báo cáo PDF</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Quản trị viên xem số liệu vận hành theo kỳ và tải báo cáo PDF tương ứng.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td>Quản trị viên (<code>ADMIN</code>)</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Quản trị viên đã đăng nhập và có quyền mở Tổng quan hệ thống.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Dashboard hiển thị số liệu của kỳ chọn. Sau khi xem trước và tải thành công, quản trị viên có tệp PDF cho cùng kỳ.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
        <ol>
          <li>Quản trị viên mở Dashboard.</li>
          <li>Hệ thống hiển thị kỳ đang xem và bộ chọn kỳ.
            <ol type="a">
              <li>Kiểu kỳ
                <ol type="i">
                  <li>Ngày.</li>
                  <li>Tuần.</li>
                  <li>Quý.</li>
                  <li>Khoảng ngày tùy chọn.</li>
                </ol>
              </li>
            </ol>
          </li>
          <li>Quản trị viên chọn kỳ và ngày hoặc khoảng ngày muốn xem.</li>
          <li>Hệ thống xác định ngày đầu và ngày cuối, rồi lấy số liệu tổng quan, lịch hẹn theo ngày và doanh thu theo ngày cho cùng khoảng đã chọn.</li>
          <li>Dashboard hiển thị các chỉ số và biểu đồ.
            <ol type="a">
              <li>Lịch hẹn
                <ol type="i">
                  <li>Số lịch được đặt.</li>
                  <li>Số lịch đã hoàn thành.</li>
                  <li>Số lịch đã hủy.</li>
                  <li>Số lịch đặt bình quân mỗi ngày.</li>
                  <li>Ngày có lượt đặt cao nhất, khi có dữ liệu.</li>
                </ol>
              </li>
              <li>Thanh toán
                <ol type="i">
                  <li>Doanh thu đã thu.</li>
                  <li>Số giao dịch thanh toán.</li>
                  <li>Mức thu bình quân mỗi giao dịch, khi có dữ liệu.</li>
                </ol>
              </li>
            </ol>
          </li>
          <li>Quản trị viên chọn Xem trước PDF khi số liệu đã tải xong.</li>
          <li>Hệ thống kiểm tra quyền và tính hợp lệ của ngày đầu, ngày cuối.</li>
          <li>Hệ thống lấy lại số liệu lịch hẹn và doanh thu của cùng kỳ và tạo PDF.</li>
          <li>Hệ thống mở hộp xem trước với kỳ báo cáo và nội dung PDF.</li>
          <li>Quản trị viên chọn Tải PDF.</li>
          <li>Trình duyệt tải bản PDF đang xem và đặt tên tệp theo ngày đầu và ngày cuối.</li>
        </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng thay thế</th>
      <td>
        <ol>
          <li>Xem báo cáo chi tiết. Từ lối tắt Báo cáo, quản trị viên chọn khoảng ngày để xem riêng bảng lịch hẹn theo ngày và bảng doanh thu theo ngày.</li>
        </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>4a.</strong> Nếu dịch vụ báo cáo tạm thời không phản hồi, Dashboard thử lại theo khoảng chờ đã cấu hình. Nếu tải vẫn thất bại, màn hình báo lỗi và hiển thị nút Thử lại.</p>
        <p><strong>7a.</strong> Nếu ngày không hợp lệ hoặc ngày đầu sau ngày cuối, hệ thống từ chối tạo PDF.</p>
        <p><strong>9a.</strong> Nếu dịch vụ PDF tạm thời lỗi, giao diện thử tối đa ba lần gọi. Nếu vẫn lỗi hoặc tệp trả về sai loại, màn hình báo chưa thể xem trước.</p>
      </td>
    </tr>
  </tbody>
</table>

Hình 29 gộp ba yêu cầu thống kê đồng thời vào một cụm thông điệp và tách riêng yêu cầu PDF. Trình duyệt tải lại bản PDF đã nhận từ nút Tải PDF. Lỗi phạm vi ngày của PDF trả HTTP 400 Invalid reporting date range. Quyền xuất dùng chung cho ADMIN và CLINIC_MANAGER ở backend, còn hình mô tả đường vào của ADMIN.

**Đối chiếu mã nguồn.** [DashboardPage.tsx](../../frontend/src/modules/admin/pages/DashboardPage.tsx) · [ReportsPage.tsx](../../frontend/src/modules/admin/pages/ReportsPage.tsx) · [dashboardPeriod.ts](../../frontend/src/modules/admin/dashboardPeriod.ts) · [operations.ts](../../frontend/src/services/operations.ts) · [reporting.controller.ts](../../services/apps/reporting-service/src/reporting.controller.ts) · [reporting.service.ts](../../services/apps/reporting-service/src/reporting.service.ts) · [reporting-pdf.service.ts](../../services/apps/reporting-service/src/reporting-pdf.service.ts) · [Kong](../../docs/api-specs/kong.yml)

## UC-23

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Tra cứu và giám sát vận hành</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Quản trị viên xem dữ liệu vận hành và tình trạng dịch vụ. Luồng chính tập trung tra cứu nhật ký và mở chi tiết hành động cần kiểm tra.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td>Quản trị viên (<code>ADMIN</code>)</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Quản trị viên đã đăng nhập. Phạm vi nhật ký do bộ lọc và phân trang xác định.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Màn hình hiển thị các bản ghi phù hợp và chi tiết mục đã chọn. Thao tác tra cứu chỉ đọc dữ liệu.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
        <ol>
          <li>Quản trị viên mở Nhật ký và Kiểm toán.</li>
          <li>Hệ thống hiển thị bảng nhật ký, số liệu tổng quan và bộ lọc.
            <ol type="a">
              <li>Điều kiện tra cứu
                <ol type="i">
                  <li>Ô từ khóa. Truy vấn hiện hành đối chiếu hành động, loại sự kiện hoặc mã đối tượng.</li>
                  <li>Loại hành vi.</li>
                  <li>Ngày bắt đầu và ngày kết thúc.</li>
                  <li>Trang và số bản ghi mỗi trang.</li>
                </ol>
              </li>
            </ol>
          </li>
          <li>Quản trị viên chọn loại hành vi và khoảng ngày, hoặc nhập từ khóa rồi bấm Tìm kiếm.</li>
          <li>Hệ thống trở về trang đầu khi áp dụng bộ lọc và gửi yêu cầu lấy danh sách mới.</li>
          <li>Hệ thống kiểm tra quyền quản trị, số trang, kích thước trang và định dạng ngày.</li>
          <li>Hệ thống tìm nhật ký phù hợp, đếm kết quả và trả trang hiện hành theo thời điểm giảm dần.</li>
          <li>Màn hình hiển thị nhật ký và thông tin phân trang.
            <ol type="a">
              <li>Thông tin trên từng dòng
                <ol type="i">
                  <li>Thời gian xảy ra.</li>
                  <li>Hành động kiểm toán.</li>
                  <li>Người thực hiện.</li>
                  <li>Đối tượng tác động.</li>
                  <li>Trạng thái kết quả.</li>
                </ol>
              </li>
            </ol>
          </li>
          <li>Quản trị viên chọn xem chi tiết một dòng.</li>
          <li>Màn hình mở chi tiết từ bản ghi đã tải.
            <ol type="a">
              <li>Thông tin sự kiện
                <ol type="i">
                  <li>Mã sự kiện.</li>
                  <li>Hành động và dịch vụ phát sinh.</li>
                  <li>Email của người thực hiện khi có hoặc mã tài khoản.</li>
                  <li>Loại và mã đối tượng.</li>
                </ol>
              </li>
              <li>Chi tiết thay đổi
                <ol type="i">
                  <li>Danh sách trường thay đổi, khi có.</li>
                  <li>Thời điểm xảy ra và thời điểm lưu trữ.</li>
                  <li>Dữ liệu chi tiết kèm theo sự kiện.</li>
                </ol>
              </li>
            </ol>
          </li>
          <li>Quản trị viên đóng cửa sổ để tiếp tục xem danh sách hoặc thay đổi bộ lọc.</li>
        </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng thay thế</th>
      <td>
        <ol>
          <li>Tra cứu dữ liệu nghiệp vụ. Quản trị viên mở mục có danh sách dữ liệu, chẳng hạn lịch hẹn, hóa đơn hoặc hồ sơ khám. Màn hình tải danh sách để tìm kiếm và mở bản ghi đã tải ở chế độ xem.</li>
          <li>Giám sát dịch vụ. Quản trị viên mở Giám sát và Sao lưu. Màn hình hiển thị tình trạng tổng thể, lần kiểm tra gần nhất và trạng thái từng dịch vụ. Quản trị viên có thể lọc theo nhóm, làm mới hoặc chờ lần cập nhật tự động.</li>
        </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>5a.</strong> Nếu tài khoản thiếu quyền, hệ thống từ chối truy cập dữ liệu kiểm toán.</p>
        <p><strong>5b.</strong> Nếu ngày hoặc thông tin phân trang sai, hệ thống từ chối truy vấn.</p>
        <p><strong>7a.</strong> Nếu danh sách nhật ký tải thất bại, màn hình báo dữ liệu không khả dụng. Nếu nguồn số liệu hoặc danh bạ bổ sung tải thất bại riêng, vẫn có thể xem trang nhật ký đã tải.</p>
        <p><strong>7b.</strong> Nếu không có mục phù hợp, màn hình hiển thị danh sách trống và không có dòng để mở chi tiết.</p>
      </td>
    </tr>
  </tbody>
</table>

Hình 30 thể hiện hai yêu cầu Audit Log trong cùng lượt tải. Giao diện còn tải danh bạ từ Auth và Doctor để ánh xạ tên hiển thị. Lỗi chính gồm HTTP 403 ADMIN_REQUIRED và HTTP 400 INVALID_PAGINATION hoặc INVALID_DATE. Phần sao lưu trả HTTP 501 BACKUP_MONITORING_NOT_CONFIGURED. Duyệt hoặc thu hồi công nợ và hủy hóa đơn là thao tác riêng có qua Billing API, còn trang Hóa đơn của quản trị viên là bảng tra cứu.

[Hình 34](./UC-23-giam-sat-tinh-trang-dich-vu.svg) mô tả một lần tải màn hình giám sát. Audit Log kiểm tra trực tiếp 17 dịch vụ và tổng hợp tình trạng, thời gian phản hồi. Với dịch vụ mẫu, đường kiểm tra là «/». Thông tin sao lưu chưa được cấu hình, nên giao diện vẫn hiển thị kết quả kiểm tra dịch vụ và cảnh báo ở phần sao lưu. Màn hình tự làm mới sau mỗi 30 giây.

**Đối chiếu mã nguồn.** [AdminAuditLogsPage.tsx](../../frontend/src/modules/admin/pages/AdminAuditLogsPage.tsx) · [adminAuditHealth.ts](../../frontend/src/services/adminAuditHealth.ts) · [audit.controller.ts](../../services/apps/audit-log-service/src/audit.controller.ts) · [audit.service.ts](../../services/apps/audit-log-service/src/audit.service.ts) · [ResourcePage.tsx](../../frontend/src/modules/admin/pages/ResourcePage.tsx) · [resources.tsx](../../frontend/src/modules/admin/resources.tsx) · [AdminSystemHealthPage.tsx](../../frontend/src/modules/admin/pages/AdminSystemHealthPage.tsx) · [billing.controller.ts](../../services/apps/billing-service/src/billing/billing.controller.ts) · [billing.service.ts](../../services/apps/billing-service/src/billing/billing.service.ts) · [Kong](../../docs/api-specs/kong.yml)
