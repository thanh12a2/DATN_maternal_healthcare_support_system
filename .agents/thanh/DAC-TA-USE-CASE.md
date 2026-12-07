> Tài liệu tổng thể này giữ hệ mã UC trước đây. Bộ đang cập nhật tại `use-case` có hệ mã UC-01–UC-10 riêng, xem [danh mục và đối chiếu mã](use-case/DANH-MUC-USE-CASE.md).

# 4.2.2 Đặc tả use case

Hệ thống hỗ trợ chăm sóc sức khỏe thai phụ. Phạm vi đặc tả bám theo mã nguồn tại bản `9057d4d`.

Danh sách gồm **53 use case**. Các mã **UC-01–UC-27** được giữ để tra cứu [danh mục biểu đồ tuần tự](../DANH-MUC-HINH.md#45-biểu-đồ-tuần-tự). Các mã **UC-28–UC-53** bổ sung các mục tiêu nghiệp vụ tìm thấy khi rà soát mã nguồn.

Danh sách được kiểm kê từ các tuyến và màn hình đang mở của khách truy cập, thai phụ, lễ tân, điều dưỡng, bác sĩ, quản lý phòng khám và quản trị viên. Mỗi thao tác được đối chiếu với xử lý và phân quyền trong mã nguồn. Các thao tác phục vụ cùng một kết quả được mô tả trong cùng một use case. Ba mục chỉ có điểm vào API trong danh sách này được đánh dấu tại từng bảng gồm **UC-26, UC-48 và UC-49**. Chức năng sao lưu đang ở trạng thái chưa triển khai và các màn hình demo dành cho môi trường phát triển nằm ngoài phạm vi kiểm kê này.

Các bước đánh số mô tả thao tác và phản hồi theo trình tự. Các mục a, b, c là nhóm thông tin của từng bước, và i, ii, iii là các trường trong mỗi nhóm. Mã ngoại lệ dẫn tới bước tương ứng. Liên kết mã nguồn và chi tiết tích hợp nằm dưới bảng.

### UC-01

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Thai phụ đăng ký tài khoản</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Mở tài khoản tự đăng ký cho thai phụ.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td>Người dùng chưa xác thực</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Người dùng có thể truy cập trang đăng ký.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Tài khoản thai phụ được tạo. Khi đăng nhập tự động thành công, người dùng bắt đầu phiên làm việc trên cổng thai phụ.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
      <ol>
        <li>Người dùng mở trang đăng ký tài khoản.</li>
        <li>Hệ thống hiển thị biểu mẫu đăng ký và đường dẫn để chuyển sang đăng nhập nếu đã có tài khoản.
          <ol type="a">
            <li>Thông tin bắt buộc
              <ol type="i">
                <li>Email dùng làm tên đăng nhập.</li>
                <li>Mật khẩu mới.</li>
                <li>Xác nhận mật khẩu bằng cách nhập lại.</li>
              </ol>
            </li>
            <li>Xác nhận điều khoản
              <ol type="i">
                <li>Ô đồng ý với điều khoản sử dụng.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Người dùng nhập địa chỉ email và mật khẩu mới.</li>
        <li>Người dùng nhập lại mật khẩu, đánh dấu đồng ý điều khoản và chọn Đăng ký.</li>
        <li>Hệ thống kiểm tra định dạng email, yêu cầu đối với mật khẩu, sự trùng khớp của hai lần nhập và xác nhận điều khoản.</li>
        <li>Hệ thống kiểm tra email chưa được đăng ký và tạo tài khoản thai phụ.</li>
        <li>Hệ thống đăng nhập bằng thông tin tài khoản vừa tạo.</li>
        <li>Khi đăng nhập thành công, hệ thống đưa người dùng vào cổng thai phụ.</li>
      </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>5a.</strong> Nếu thông tin chưa hợp lệ, màn hình chỉ ra trường lỗi. Nếu hai mật khẩu chưa khớp hoặc chưa đồng ý điều khoản, người dùng cần sửa hoặc xác nhận trước khi gửi lại.</p>
        <p><strong>6a.</strong> Nếu email đã được đăng ký, màn hình báo email đã tồn tại và gợi ý đăng nhập hoặc dùng email khác.</p>
        <p><strong>7a.</strong> Nếu không đăng nhập được sau khi tạo, màn hình báo lỗi. Tài khoản đã tạo vẫn tồn tại.</p>
      </td>
    </tr>
  </tbody>
</table>

**Biểu đồ tuần tự.** [Hình mục 4.5.1](../sequence/4-5-01-dang-ky.svg) · [Mã PlantUML](../sequence/4-5-01-dang-ky.puml)

**Nguồn dự án.** [auth.ts](../../../../../frontend/src/services/auth.ts) · [auth.service.ts](../../../../../services/apps/auth-service/src/auth/auth.service.ts) · [RegisterForm.tsx](../../../../../frontend/src/shared/components/auth/RegisterForm.tsx) · [AuthPage.tsx](../../../../../frontend/src/shared/pages/AuthPage.tsx) · [AuthSessionProvider.tsx](../../../../../frontend/src/app/AuthSessionProvider.tsx) · [auth.controller.ts](../../../../../services/apps/auth-service/src/auth/auth.controller.ts) · [accounts.repository.ts](../../../../../services/apps/auth-service/src/accounts/accounts.repository.ts) · [password-hasher.service.ts](../../../../../services/apps/auth-service/src/security/password-hasher.service.ts) · [kong.yml](../../../../../docs/api-specs/kong.yml)

### UC-02

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Người dùng đăng nhập</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Xác thực tài khoản và khởi tạo phiên truy cập.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td>Người dùng chưa xác thực</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Người dùng đã có tài khoản và có thể truy cập trang đăng nhập.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Người dùng có phiên đăng nhập và được chuyển tới trang dành cho vai trò của mình.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
      <ol>
        <li>Người dùng mở trang đăng nhập.</li>
        <li>Hệ thống hiển thị biểu mẫu xác thực.
          <ol type="a">
            <li>Thông tin đăng nhập
              <ol type="i">
                <li>Email của tài khoản.</li>
                <li>Mật khẩu hiện tại.</li>
              </ol>
            </li>
            <li>Lựa chọn trên biểu mẫu
              <ol type="i">
                <li>Ô Ghi nhớ đăng nhập.</li>
                <li>Đường dẫn Quên mật khẩu và Đăng ký ngay.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Người dùng nhập thông tin tài khoản và chọn Đăng nhập.</li>
        <li>Hệ thống kiểm tra dữ liệu nhập và tìm tài khoản tương ứng với email.</li>
        <li>Hệ thống kiểm tra tài khoản còn hoạt động và mật khẩu khớp.</li>
        <li>Hệ thống ghi nhận lần đăng nhập, mở phiên và xác định vai trò của tài khoản.</li>
        <li>Hệ thống mở cổng thai phụ hoặc không gian làm việc của vai trò nhân viên tương ứng.</li>
      </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>4a.</strong> Nếu email hoặc mật khẩu nhập sai định dạng yêu cầu, biểu mẫu nhắc người dùng kiểm tra lại.</p>
        <p><strong>5a.</strong> Nếu tài khoản không tồn tại, không hoạt động hoặc mật khẩu sai, hệ thống từ chối đăng nhập và màn hình hiển thị lỗi.</p>
      </td>
    </tr>
  </tbody>
</table>

**Biểu đồ tuần tự.** [Hình mục 4.5.2](../sequence/4-5-02-dang-nhap.svg) · [Mã PlantUML](../sequence/4-5-02-dang-nhap.puml)

**Nguồn dự án.** [auth.ts](../../../../../frontend/src/services/auth.ts) · [auth.service.ts](../../../../../services/apps/auth-service/src/auth/auth.service.ts) · [LoginForm.tsx](../../../../../frontend/src/shared/components/auth/LoginForm.tsx) · [AuthSessionProvider.tsx](../../../../../frontend/src/app/AuthSessionProvider.tsx) · [AuthPage.tsx](../../../../../frontend/src/shared/pages/AuthPage.tsx) · [auth.controller.ts](../../../../../services/apps/auth-service/src/auth/auth.controller.ts) · [accounts.repository.ts](../../../../../services/apps/auth-service/src/accounts/accounts.repository.ts) · [password-hasher.service.ts](../../../../../services/apps/auth-service/src/security/password-hasher.service.ts) · [sessions.service.ts](../../../../../services/apps/auth-service/src/sessions/sessions.service.ts) · [access-token.service.ts](../../../../../services/apps/auth-service/src/tokens/access-token.service.ts) · [kong.yml](../../../../../docs/api-specs/kong.yml)

### UC-03

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Thai phụ cập nhật hồ sơ hành chính</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Cho phép thai phụ hoàn thiện hoặc sửa hồ sơ hành chính.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td>Thai phụ (<code>PATIENT</code>)</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Thai phụ đã đăng nhập.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Hồ sơ hành chính được tạo hoặc cập nhật và hiển thị lại với dữ liệu hiện hành.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
      <ol>
        <li>Thai phụ mở Hồ sơ cá nhân.</li>
        <li>Hệ thống tải hồ sơ của tài khoản và hiển thị thông tin đã lưu.
          <ol type="a">
            <li>Thông tin hành chính
              <ol type="i">
                <li>Họ và tên.</li>
                <li>Ngày sinh.</li>
                <li>Số điện thoại.</li>
                <li>Thông tin căn cước.</li>
                <li>Địa chỉ nơi cư trú.</li>
              </ol>
            </li>
            <li>Thông tin tài khoản
              <ol type="i">
                <li>Email đăng nhập và tình trạng xác minh email.</li>
                <li>Ảnh đại diện hiện tại khi đã có ảnh.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Thai phụ chọn chỉnh sửa hồ sơ.</li>
        <li>Hệ thống mở biểu mẫu với các giá trị hiện có.</li>
        <li>Thai phụ nhập hoặc sửa các trường hành chính cần thay đổi rồi chọn lưu.</li>
        <li>Hệ thống kiểm tra thông tin nhập, quyền sở hữu hồ sơ và bản hồ sơ hiện hành.</li>
        <li>Hệ thống tạo hồ sơ khi lưu lần đầu hoặc lưu thay đổi trên hồ sơ đã có.</li>
        <li>Màn hình hiển thị thông tin đã lưu.</li>
        <li>Khi muốn đổi ảnh đại diện, thai phụ chọn tệp ảnh rồi xác nhận vùng ảnh đã cắt.</li>
        <li>Hệ thống cập nhật ảnh hiển thị sau khi lưu thành công.</li>
      </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>2a.</strong> Nếu chưa có hồ sơ, hệ thống mở biểu mẫu hoàn thiện thông tin để thai phụ tạo hồ sơ lần đầu.</p>
        <p><strong>6a.</strong> Nếu dữ liệu chưa hợp lệ, màn hình chỉ ra trường cần kiểm tra.</p>
        <p><strong>6b.</strong> Nếu hồ sơ vừa được sửa ở nơi khác, hệ thống từ chối ghi đè bản hiện hành.</p>
        <p><strong>10a.</strong> Nếu ảnh không lưu được, màn hình thông báo lỗi với thao tác ảnh.</p>
      </td>
    </tr>
  </tbody>
</table>

**Biểu đồ tuần tự.** [Hình mục 4.5.3](../sequence/4-5-03-ho-so-ca-nhan.svg) · [Mã PlantUML](../sequence/4-5-03-ho-so-ca-nhan.puml)

**Nguồn dự án.** [PatientProfilePage.tsx](../../../../../frontend/src/modules/patient/pages/PatientProfilePage.tsx) · [patient.ts](../../../../../frontend/src/services/patient.ts) · [patients.service.ts](../../../../../services/apps/patient-service/src/patients/patients.service.ts) · [patients.controller.ts](../../../../../services/apps/patient-service/src/patients/patients.controller.ts) · [patient-database.service.ts](../../../../../services/apps/patient-service/src/database/patient-database.service.ts) · [kong.yml](../../../../../docs/api-specs/kong.yml)

### UC-04

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Khách tra cứu dịch vụ và bác sĩ</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Hiển thị lựa chọn công khai về dịch vụ hoặc bác sĩ.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td>Khách truy cập</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Khách có thể truy cập danh mục công khai.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Khách xem được danh sách dịch vụ hoặc bác sĩ theo lựa chọn.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
      <ol>
        <li>Khách mở danh mục Dịch vụ hoặc Bác sĩ trên cổng thông tin.</li>
        <li>Hệ thống tải danh mục đã chọn và hiển thị các lựa chọn tra cứu tương ứng.
          <ol type="a">
            <li>Danh mục dịch vụ
              <ol type="i">
                <li>Ô tìm theo tên dịch vụ.</li>
                <li>Bộ lọc chuyên khoa, bác sĩ phụ trách, thẻ hoặc loại dịch vụ.</li>
                <li>Các thẻ dịch vụ kèm thông tin phân loại và giá nếu có.</li>
              </ol>
            </li>
            <li>Danh mục bác sĩ
              <ol type="i">
                <li>Ô tìm bác sĩ.</li>
                <li>Bộ lọc chuyên khoa và dịch vụ phụ trách.</li>
                <li>Các thẻ bác sĩ kèm họ tên và thông tin chuyên môn.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Khách nhập từ khóa hoặc chọn bộ lọc.</li>
        <li>Hệ thống cập nhật danh sách phù hợp với điều kiện đã chọn.</li>
        <li>Khách chọn một dịch vụ hoặc một bác sĩ để xem chi tiết.</li>
        <li>Hệ thống mở thông tin của mục đã chọn.
          <ol type="a">
            <li>Dịch vụ khám
              <ol type="i">
                <li>Tên và mô tả dịch vụ.</li>
                <li>Thông tin chuyên khoa, bác sĩ phụ trách và giá khi có dữ liệu.</li>
              </ol>
            </li>
            <li>Bác sĩ
              <ol type="i">
                <li>Tên, hạng và các chuyên khoa liên quan.</li>
                <li>Thông tin giới thiệu và lựa chọn đặt lịch khi giao diện hiển thị.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Khách có thể xem trang chuyên khoa liên quan hoặc chuyển sang luồng đặt lịch từ lựa chọn trên màn hình.</li>
      </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>2a.</strong> Nếu danh mục không tải được, trang hiển thị trạng thái lỗi.</p>
        <p><strong>4a.</strong> Nếu không có mục phù hợp, danh sách hiển thị trạng thái không có kết quả.</p>
      </td>
    </tr>
  </tbody>
</table>

**Biểu đồ tuần tự.** [Hình mục 4.5.4](../sequence/4-5-04-tra-cuu-dich-vu.svg) · [Mã PlantUML](../sequence/4-5-04-tra-cuu-dich-vu.puml)

**Nguồn dự án.** [catalog.ts](../../../../../frontend/src/services/catalog.ts) · [doctor.ts](../../../../../frontend/src/services/doctor.ts) · [catalog-public.controller.ts](../../../../../services/apps/service-catalog-service/src/catalog/catalog-public.controller.ts) · [doctor.controller.ts](../../../../../services/apps/doctor-service/src/doctors/doctor.controller.ts) · [PatientServiceCatalogPage.tsx](../../../../../frontend/src/modules/patient/pages/PatientServiceCatalogPage.tsx) · [PatientDoctorCatalogPage.tsx](../../../../../frontend/src/modules/patient/pages/PatientDoctorCatalogPage.tsx) · [PatientSpecialtyDetailPage.tsx](../../../../../frontend/src/modules/patient/pages/PatientSpecialtyDetailPage.tsx) · [catalog.service.ts](../../../../../services/apps/service-catalog-service/src/catalog/catalog.service.ts) · [doctor.service.ts](../../../../../services/apps/doctor-service/src/doctors/doctor.service.ts) · [kong.yml](../../../../../docs/api-specs/kong.yml)

### UC-05

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Thai phụ đặt lịch khám trực tuyến</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Chọn, giữ và đặt một khung giờ khám trực tuyến.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td>Thai phụ (<code>PATIENT</code>)</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Thai phụ đã đăng nhập và đã có hồ sơ hành chính.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Lịch hẹn được đặt thành công. Chỗ đã giữ được dùng cho lịch vừa tạo và thông tin lịch có thể được dùng để gửi thông báo.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
      <ol>
        <li>Thai phụ mở trang Đặt lịch khám.</li>
        <li>Hệ thống hiển thị bước chọn dịch vụ, kèm nhóm dịch vụ, ô tìm kiếm và các mục khám có thể chọn.</li>
        <li>Thai phụ tìm và chọn một dịch vụ.</li>
        <li>Hệ thống ghi nhận dịch vụ và hiển thị bước chọn bác sĩ và khung giờ.
          <ol type="a">
            <li>Cách sắp xếp bác sĩ
              <ol type="i">
                <li>Bệnh viện tự động sắp xếp bác sĩ tiêu chuẩn, không phụ phí.</li>
                <li>Chỉ định Bác sĩ theo yêu cầu để chọn người cụ thể.</li>
              </ol>
            </li>
            <li>Mục chọn ngày giờ
              <ol type="i">
                <li>Ngày khám.</li>
                <li>Khung giờ theo khả dụng của cách sắp xếp đã chọn.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Thai phụ chọn cách sắp xếp. Nếu chỉ định theo yêu cầu, thai phụ chọn một bác sĩ trong danh sách.</li>
        <li>Thai phụ chọn ngày khám.</li>
        <li>Hệ thống đối chiếu các chỗ còn trống và hiển thị giờ có thể đặt.</li>
        <li>Thai phụ chọn giờ muốn khám.</li>
        <li>Hệ thống giữ chỗ tạm thời và hiển thị thời gian còn lại để xác nhận.</li>
        <li>Thai phụ chuyển tới Thông tin và Xác nhận để kiểm tra lịch trước khi gửi.</li>
        <li>Hệ thống hiển thị phần thông tin tiếp đón và tóm tắt lịch.
          <ol type="a">
            <li>Thông tin người đến khám
              <ol type="i">
                <li>Họ và tên.</li>
                <li>Ngày sinh.</li>
                <li>Số điện thoại.</li>
                <li>Căn cước.</li>
                <li>Địa chỉ nơi cư trú.</li>
                <li>Lý do khám hoặc triệu chứng nếu thai phụ muốn bổ sung.</li>
              </ol>
            </li>
            <li>Tóm tắt đặt lịch
              <ol type="i">
                <li>Tên dịch vụ.</li>
                <li>Tên bác sĩ được yêu cầu hoặc lựa chọn tự động sắp xếp.</li>
                <li>Ngày khám.</li>
                <li>Khung giờ.</li>
                <li>Nơi tiếp nhận.</li>
                <li>Giá dịch vụ niêm yết.</li>
                <li>Phụ phí bác sĩ theo yêu cầu.</li>
                <li>Tổng chi phí tạm tính.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Thai phụ kiểm tra thông tin và chọn nút xác nhận đặt lịch.</li>
        <li>Hệ thống kiểm tra lượt giữ chỗ còn hiệu lực và lưu lịch đã đặt.</li>
        <li>Màn hình thông báo đặt lịch thành công và cho phép thai phụ theo dõi lịch.</li>
      </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>7a.</strong> Nếu ngày hoặc bác sĩ đã chọn không còn giờ trống, thai phụ chọn lại lịch.</p>
        <p><strong>9a.</strong> Nếu có người khác vừa giữ chỗ hoặc đặt khung giờ đó, màn hình báo khung giờ không còn khả dụng.</p>
        <p><strong>13a.</strong> Nếu lượt giữ chỗ hết hạn hoặc không còn hợp lệ, lịch chưa được tạo. Màn hình hướng dẫn quay lại chọn khung giờ.</p>
      </td>
    </tr>
  </tbody>
</table>

**Biểu đồ tuần tự.** [Hình mục 4.5.5](../sequence/4-5-05-dat-lich-kham.svg) · [Mã PlantUML](../sequence/4-5-05-dat-lich-kham.puml)

**Nguồn dự án.** [PatientBookingPage.tsx](../../../../../frontend/src/modules/patient/pages/PatientBookingPage.tsx) · [appointment.ts](../../../../../frontend/src/services/appointment.ts) · [appointment.service.ts](../../../../../services/apps/appointment-service/src/appointments/appointment.service.ts) · [appointment.controller.ts](../../../../../services/apps/appointment-service/src/appointments/appointment.controller.ts) · [prisma.service.ts](../../../../../services/apps/appointment-service/src/database/prisma.service.ts) · [dependency.gateway.ts](../../../../../services/apps/appointment-service/src/appointments/dependency.gateway.ts) · [kong.yml](../../../../../docs/api-specs/kong.yml)

**Chi tiết triển khai.**

- `createHold` kiểm tra bệnh nhân và bác sĩ trước khi tìm replay. Trong giao dịch `Serializable`, API cập nhật hold hết hạn và kiểm tra trùng giờ bằng cả `appointment.count` và `slotHold.count`.
- `createAppointment` đọc replay theo scope `create-appointment` ngay đầu. Khi tạo mới, giao dịch đổi hold sang `CONSUMED`, lưu lịch và outbox. Khóa dùng lại với payload khác trả `IDEMPOTENCY_KEY_REUSED`.

[SVG chi tiết](../sequence/4-5-05-dat-lich-kham--giu-cho-va-idempotency.svg) · [PlantUML](../sequence/4-5-05-dat-lich-kham--giu-cho-va-idempotency.puml) · [appointment.service.ts](../../../../../services/apps/appointment-service/src/appointments/appointment.service.ts) · [dependency.gateway.ts](../../../../../services/apps/appointment-service/src/appointments/dependency.gateway.ts)

### UC-06

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Lễ tân đổi hoặc hủy lịch khám</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Cập nhật lịch hẹn ở bàn tiếp đón khi cần đổi hoặc hủy.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td>Lễ tân (<code>RECEPTIONIST</code>)</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Lễ tân đã đăng nhập và có quyền xử lý lịch hẹn.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Lịch hẹn chuyển sang khung giờ mới hoặc được đánh dấu đã hủy.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
      <ol>
        <li>Lễ tân mở bàn tiếp đón, tìm lịch hẹn và chọn bản ghi cần xử lý.</li>
        <li>Hệ thống mở chi tiết lịch, hiển thị mã lịch, người bệnh, dịch vụ, giờ hiện tại và tình trạng lịch.</li>
        <li>Để đổi lịch, lễ tân mở biểu mẫu đổi lịch.</li>
        <li>Hệ thống hiển thị dữ liệu của lịch cũ và các trường để chọn phương án mới.
          <ol type="a">
            <li>Lịch hiện tại
              <ol type="i">
                <li>Mã lịch, dịch vụ, bác sĩ và giờ đã đặt.</li>
              </ol>
            </li>
            <li>Lịch đề xuất
              <ol type="i">
                <li>Bác sĩ tiếp nhận và ngày khám.</li>
                <li>Khung giờ còn trống.</li>
                <li>Lý do đổi lịch và diễn giải khi chọn lý do cần ghi chi tiết.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Lễ tân chọn phương án, chọn giờ mới và hoàn tất lý do.</li>
        <li>Hệ thống kiểm tra và giữ chỗ cho giờ mới.</li>
        <li>Lễ tân xác nhận đổi lịch.</li>
        <li>Hệ thống kiểm tra trạng thái hiện hành của lịch cũ và lượt giữ chỗ mới.</li>
        <li>Hệ thống lưu lịch đã đổi và làm mới thông tin để lễ tân đối chiếu.</li>
        <li>Với nhánh hủy, lễ tân chọn Hủy lịch trong chi tiết và xác nhận trong hộp thoại.</li>
        <li>Hệ thống kiểm tra lịch còn cho phép hủy, cập nhật trạng thái đã hủy và thông báo kết quả.</li>
      </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>6a.</strong> Nếu giờ mới không còn trống, lễ tân chọn lại. Giờ cũ vẫn được giữ.</p>
        <p><strong>8a.</strong> Nếu lịch vừa thay đổi hoặc lượt giữ chỗ không còn hiệu lực, hệ thống báo lỗi và chưa đổi lịch.</p>
        <p><strong>11a.</strong> Nếu lịch đã đóng hoặc không còn cho phép hủy, hệ thống giữ trạng thái hiện hành.</p>
      </td>
    </tr>
  </tbody>
</table>

**Biểu đồ tuần tự.** [Hình mục 4.5.6](../sequence/4-5-06-doi-huy-lich-kham.svg) · [Mã PlantUML](../sequence/4-5-06-doi-huy-lich-kham.puml)

**Nguồn dự án.** [receptionDesk.ts](../../../../../frontend/src/services/receptionDesk.ts) · [appointment.controller.ts](../../../../../services/apps/appointment-service/src/appointments/appointment.controller.ts) · [appointment.service.ts](../../../../../services/apps/appointment-service/src/appointments/appointment.service.ts) · [ReceptionistWorkspacePage.tsx](../../../../../frontend/src/modules/receptionist/pages/ReceptionistWorkspacePage.tsx) · [prisma.service.ts](../../../../../services/apps/appointment-service/src/database/prisma.service.ts) · [reception-work-access.ts](../../../../../services/libs/platform/src/grpc/reception-work-access.ts) · [kong.yml](../../../../../docs/api-specs/kong.yml)

### UC-07

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Bác sĩ xin nghỉ và quản lý duyệt</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Ghi nhận yêu cầu nghỉ theo ca và quyết định của người duyệt.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td>Bác sĩ (<code>DOCTOR</code>) gửi yêu cầu. Quản lý phòng khám (<code>CLINIC_MANAGER</code>) hoặc quản trị viên (<code>ADMIN</code>) duyệt.</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Bác sĩ có ca làm đã được xếp. Người duyệt có quyền quản lý lịch làm việc.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Yêu cầu nghỉ được phê duyệt và khoảng nghỉ được phản ánh trong lịch làm việc.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
      <ol>
        <li>Bác sĩ mở Lịch làm việc và tìm phần Xin nghỉ ca làm.</li>
        <li>Hệ thống hiển thị biểu mẫu và các yêu cầu đã gửi.
          <ol type="a">
            <li>Dữ liệu yêu cầu
              <ol type="i">
                <li>Ngày nghỉ từ ngày hiện tại.</li>
                <li>Ca đã xếp trong ngày, kèm giờ bắt đầu, giờ kết thúc và phòng nếu có.</li>
                <li>Nhóm lý do gồm việc cá nhân, nghỉ ốm, đào tạo, khẩn cấp hoặc khác.</li>
                <li>Ghi chú cho quản lý, nếu cần.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Bác sĩ chọn ngày, ca làm, lý do và điền ghi chú nếu có.</li>
        <li>Bác sĩ chọn Gửi yêu cầu.</li>
        <li>Hệ thống kiểm tra ca đã xếp và ghi nhận đơn ở trạng thái Chờ duyệt.</li>
        <li>Quản lý phòng khám mở Đơn xin nghỉ ca và xem yêu cầu.</li>
        <li>Hệ thống hiển thị bác sĩ, ngày và giờ ca nghỉ, lý do, ghi chú và trạng thái xử lý.</li>
        <li>Quản lý chọn duyệt yêu cầu sau khi xem dữ liệu ca.</li>
        <li>Hệ thống kiểm tra tình trạng yêu cầu và các lịch hẹn còn hiệu lực trùng ca nghỉ.</li>
        <li>Hệ thống ghi nhận kết quả duyệt và loại khoảng nghỉ khỏi giờ có thể đặt.</li>
        <li>Khi từ chối, quản lý nhập lý do xử lý. Khi đơn còn chờ, bác sĩ có thể chọn Rút đơn.</li>
        <li>Hệ thống lưu trạng thái tương ứng và hiển thị trong danh sách yêu cầu.</li>
      </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>5a.</strong> Nếu chưa chọn ca hợp lệ hoặc ca đã thay đổi, yêu cầu chưa được gửi hoặc hệ thống báo lỗi.</p>
        <p><strong>9a.</strong> Nếu còn lịch hẹn trùng hoặc chưa kiểm tra được lịch, hệ thống chưa duyệt đơn.</p>
      </td>
    </tr>
  </tbody>
</table>

**Biểu đồ tuần tự.** [Hình mục 4.5.7](../sequence/4-5-07-duyet-nghi-bac-si.svg) · [Mã PlantUML](../sequence/4-5-07-duyet-nghi-bac-si.puml)

**Nguồn dự án.** [DoctorLeaveRequestPanel.tsx](../../../../../frontend/src/modules/doctor/components/DoctorLeaveRequestPanel.tsx) · [DoctorLeaveApprovals.tsx](../../../../../frontend/src/modules/clinic-manager/components/DoctorLeaveApprovals.tsx) · [doctor.controller.ts](../../../../../services/apps/doctor-service/src/doctors/doctor.controller.ts) · [doctor.service.ts](../../../../../services/apps/doctor-service/src/doctors/doctor.service.ts) · [prisma.service.ts](../../../../../services/apps/doctor-service/src/database/prisma.service.ts) · [kong.yml](../../../../../docs/api-specs/kong.yml)

### UC-08

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Lễ tân đặt lịch cho người đến trực tiếp</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Tạo lịch WALK_IN để phục vụ người bệnh đến trực tiếp.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td>Lễ tân (<code>RECEPTIONIST</code>)</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Lễ tân đã đăng nhập và có quyền đặt lịch cho người đến quầy.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Lịch tại quầy được tạo. Hồ sơ tiếp đón được mở khi đủ dữ liệu để liên kết với người bệnh và lịch hẹn.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
      <ol>
        <li>Lễ tân mở bàn tiếp đón và chọn Tiếp nhận vãng lai.</li>
        <li>Hệ thống mở biểu mẫu và ô tìm kiếm hồ sơ theo họ tên, điện thoại hoặc căn cước.</li>
        <li>Lễ tân tra cứu rồi chọn đúng người bệnh từ kết quả.</li>
        <li>Hệ thống hiển thị bản tóm tắt hồ sơ để lễ tân đối chiếu. Nếu chưa có hồ sơ, lễ tân chọn nhập người bệnh mới.
          <ol type="a">
            <li>Hồ sơ người bệnh
              <ol type="i">
                <li>Họ và tên.</li>
                <li>Số điện thoại.</li>
                <li>Ngày sinh.</li>
                <li>Địa chỉ cư trú khi có.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Lễ tân chọn dịch vụ, bác sĩ và thời gian khám trong biểu mẫu.
          <ol type="a">
            <li>Thông tin đặt lịch
              <ol type="i">
                <li>Ngày khám và giờ còn trống.</li>
                <li>Dịch vụ hoặc gói khám.</li>
                <li>Bác sĩ phụ trách.</li>
                <li>Thông tin lý do khám nếu được nhập.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Lễ tân kiểm tra thông tin và xác nhận đặt cho người đến quầy.</li>
        <li>Hệ thống tạo hoặc cập nhật thông tin hồ sơ cần dùng, kiểm tra giờ và giữ chỗ.</li>
        <li>Hệ thống ghi lịch hẹn vãng lai và mở hồ sơ tiếp đón cho lịch vừa tạo khi đủ điều kiện.</li>
        <li>Màn hình thông báo mã lịch và hướng dẫn mở hồ sơ từ chuông công việc.</li>
      </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>7a.</strong> Nếu chưa lấy được hồ sơ sau khi lưu hoặc không giữ được giờ, hệ thống dừng trước khi đặt.</p>
        <p><strong>8a.</strong> Nếu đã đặt lịch nhưng mở hồ sơ tiếp đón không thành công, lịch đã tạo vẫn tồn tại. Màn hình thông báo việc còn cần xử lý.</p>
      </td>
    </tr>
  </tbody>
</table>

**Biểu đồ tuần tự.** [Hình mục 4.5.8](../sequence/4-5-08-dat-lich-tai-quay.svg) · [Mã PlantUML](../sequence/4-5-08-dat-lich-tai-quay.puml)

**Nguồn dự án.** [WalkInModal.tsx](../../../../../frontend/src/modules/receptionist/components/WalkInModal.tsx) · [receptionDesk.ts](../../../../../frontend/src/services/receptionDesk.ts) · [appointment.service.ts](../../../../../services/apps/appointment-service/src/appointments/appointment.service.ts) · [patients.controller.ts](../../../../../services/apps/patient-service/src/patients/patients.controller.ts) · [patients.service.ts](../../../../../services/apps/patient-service/src/patients/patients.service.ts) · [appointment.controller.ts](../../../../../services/apps/appointment-service/src/appointments/appointment.controller.ts) · [admission.controller.ts](../../../../../services/apps/receptionist-service/src/admission/admission.controller.ts) · [kong.yml](../../../../../docs/api-specs/kong.yml)

### UC-09

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Lễ tân xác minh và tiếp nhận người bệnh</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Xác minh người đến khám và hoàn tất tiếp nhận để người bệnh vào hàng chờ.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td>Lễ tân (<code>RECEPTIONIST</code>)</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Lễ tân có lịch hẹn cần tiếp nhận và có quyền nhận hồ sơ tiếp đón để xử lý.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Lịch được ghi nhận đã tiếp nhận, có ca khám và lượt chờ đầu tiên.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
      <ol>
        <li>Lễ tân tra cứu lịch hẹn của người bệnh đã đến và mở chi tiết.</li>
        <li>Hệ thống hiển thị dữ liệu để nhận diện lượt đến.
          <ol type="a">
            <li>Lịch hẹn
              <ol type="i">
                <li>Mã lịch.</li>
                <li>Dịch vụ.</li>
                <li>Giờ khám.</li>
              </ol>
            </li>
            <li>Người bệnh
              <ol type="i">
                <li>Họ tên.</li>
                <li>Căn cước đã che một phần nếu có.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Lễ tân chọn Ghi nhận đến và xác nhận.</li>
        <li>Hệ thống ghi thời điểm đến và mở hồ sơ tiếp đón.</li>
        <li>Lễ tân mở công việc từ chuông và nhận hồ sơ để xử lý.</li>
        <li>Màn hình hiển thị người phụ trách, tình trạng xác minh và tình trạng tiếp nhận.</li>
        <li>Lễ tân đối chiếu thông tin người bệnh, chọn Xác minh danh tính.</li>
        <li>Hệ thống lưu kết quả xác minh và cho phép thao tác tiếp nhận khi đủ điều kiện.</li>
        <li>Lễ tân chọn tiếp nhận hồ sơ đã xác minh.</li>
        <li>Hệ thống kiểm tra hồ sơ còn thuộc lễ tân đang xử lý, lấy hoặc lập hóa đơn ban đầu và kiểm tra thanh toán hoặc phê duyệt công nợ.</li>
        <li>Khi đủ điều kiện, hệ thống mở ca khám, cập nhật lịch hẹn đã đến và ghi nhận lượt chờ đầu tiên.</li>
        <li>Lễ tân xem kết quả và dùng thông tin lượt chờ để hướng dẫn người bệnh.</li>
      </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>5a.</strong> Nếu người khác đã nhận hồ sơ, tình trạng phân công được báo và lễ tân chưa giành quyền xử lý.</p>
        <p><strong>10a.</strong> Nếu chưa đủ điều kiện thanh toán, hồ sơ chuyển sang chờ thanh toán.</p>
        <p><strong>11a.</strong> Nếu mở ca hoặc tạo lượt chờ chưa hoàn tất, hồ sơ có thể được trả về trạng thái có thể thử tiếp nhận lại.</p>
      </td>
    </tr>
  </tbody>
</table>

**Biểu đồ tuần tự.** [Hình mục 4.5.9](../sequence/4-5-09-tiep-nhan.svg) · [Mã PlantUML](../sequence/4-5-09-tiep-nhan.puml)

**Nguồn dự án.** [receptionDesk.ts](../../../../../frontend/src/services/receptionDesk.ts) · [admission.controller.ts](../../../../../services/apps/receptionist-service/src/admission/admission.controller.ts) · [admission.service.ts](../../../../../services/apps/receptionist-service/src/admission/admission.service.ts) · [ReceptionistWorkspacePage.tsx](../../../../../frontend/src/modules/receptionist/pages/ReceptionistWorkspacePage.tsx) · [operations.ts](../../../../../frontend/src/services/operations.ts) · [admission-grpc.gateway.ts](../../../../../services/apps/receptionist-service/src/admission/admission-grpc.gateway.ts) · [appointment_internal.proto](../../../../../services/proto/appointment/v1/appointment_internal.proto) · [billing_internal.proto](../../../../../services/proto/billing/v1/billing_internal.proto) · [medical_record_internal.proto](../../../../../services/proto/medical_record/v1/medical_record_internal.proto) · [queue_internal.proto](../../../../../services/proto/queue/v1/queue_internal.proto) · [kong.yml](../../../../../docs/api-specs/kong.yml)

**Chi tiết triển khai.**

- `admit` chiếm lượt bằng `workRunningToken` có điều kiện `workClaimedBy`. Các checkpoint dùng cùng token và khóa `admission.id + ':' + step`.
- Nếu lịch đã `CHECKED_IN` đúng case, service dùng `app.encounterId` để tiếp tục tạo lượt chờ. Chưa đủ điều kiện thanh toán trên đường thường dẫn tới `AWAITING_PAYMENT`. Lỗi trong xử lý có thể ghi `FAILED_RETRYABLE`; `finally` chỉ xóa token đang giữ.

[SVG chi tiết](../sequence/4-5-09-tiep-nhan--khoi-phuc-tiep-nhan.svg) · [PlantUML](../sequence/4-5-09-tiep-nhan--khoi-phuc-tiep-nhan.puml) · [admission.service.ts](../../../../../services/apps/receptionist-service/src/admission/admission.service.ts) · [admission-grpc.gateway.ts](../../../../../services/apps/receptionist-service/src/admission/admission-grpc.gateway.ts)

### UC-10

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Lễ tân thu tiền mặt hoặc xử lý chuyển khoản chờ xác minh</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Ghi nhận thu tiền mặt tại quầy và xử lý khoản chuyển khoản thủ công đã được ghi nhận.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td>Lễ tân (<code>RECEPTIONIST</code>). Quản lý phòng khám (<code>CLINIC_MANAGER</code>) hoặc quản trị viên (<code>ADMIN</code>) có quyền xác minh.</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Hóa đơn còn đủ điều kiện nhận thanh toán. Mỗi nhân viên có quyền thực hiện phần việc tương ứng.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Tiền mặt hợp lệ được ghi nhận đã thanh toán. Chuyển khoản chờ xác minh cho tới khi có quyết định duyệt hoặc từ chối.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
      <ol>
        <li>Lễ tân mở chi tiết lịch hẹn và vào mục hóa đơn để chọn khoản cần thu.</li>
        <li>Hệ thống hiển thị các thông tin để đối chiếu.
          <ol type="a">
            <li>Hóa đơn
              <ol type="i">
                <li>Số hóa đơn và loại ban đầu hoặc phát sinh.</li>
                <li>Dịch vụ trên từng dòng.</li>
                <li>Số lượng.</li>
                <li>Đơn giá.</li>
                <li>Thành tiền.</li>
                <li>Tổng tiền.</li>
                <li>Số đã thanh toán.</li>
                <li>Số còn lại.</li>
              </ol>
            </li>
            <li>Lịch sử thanh toán
              <ol type="i">
                <li>Thời điểm, hình thức và số tiền của các giao dịch đã ghi.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Với tiền mặt, lễ tân thu số tiền còn lại và chọn Thu tiền mặt trên hóa đơn tương ứng.</li>
        <li>Hệ thống kiểm tra điều kiện, ghi khoản thu và hiển thị kết quả thanh toán.</li>
        <li>Với chuyển khoản thủ công đã được ghi nhận và đang chờ xác minh, người được phép mở công việc xác minh.</li>
        <li>Hệ thống hiển thị hóa đơn và mã tham chiếu chuyển khoản khi có.</li>
        <li>Người xử lý đối chiếu giao dịch và chọn Xác nhận chuyển khoản. Nếu từ chối, người xử lý mở hộp thoại và nhập lý do.</li>
        <li>Hệ thống kiểm tra khoản chuyển vẫn chờ xử lý và lưu kết quả xác minh.</li>
        <li>Màn hình cập nhật hóa đơn để lễ tân biết có thể tiếp tục tiếp nhận hay chưa.</li>
      </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>4a.</strong> Nếu hóa đơn không còn đủ điều kiện hoặc vừa được cập nhật, hệ thống báo lỗi và chưa ghi thêm khoản thu.</p>
        <p><strong>8a.</strong> Nếu từ chối, khoản chuyển được ghi nhận là đã từ chối và hóa đơn trở lại trạng thái còn phải thanh toán.</p>
      </td>
    </tr>
  </tbody>
</table>

**Biểu đồ tuần tự.** [Hình mục 4.5.10](../sequence/4-5-10-thanh-toan-tai-quay.svg) · [Mã PlantUML](../sequence/4-5-10-thanh-toan-tai-quay.puml)

**Nguồn dự án.** [receptionDesk.ts](../../../../../frontend/src/services/receptionDesk.ts) · [clinicManager.ts](../../../../../frontend/src/services/clinicManager.ts) · [billing.controller.ts](../../../../../services/apps/billing-service/src/billing/billing.controller.ts) · [billing.service.ts](../../../../../services/apps/billing-service/src/billing/billing.service.ts) · [ReceptionistWorkspacePage.tsx](../../../../../frontend/src/modules/receptionist/pages/ReceptionistWorkspacePage.tsx) · [ClinicManagerWorkspacePage.tsx](../../../../../frontend/src/modules/clinic-manager/pages/ClinicManagerWorkspacePage.tsx) · [prisma.service.ts](../../../../../services/apps/billing-service/src/database/prisma.service.ts) · [kong.yml](../../../../../docs/api-specs/kong.yml) · [WorkTransferActions.tsx](../../../../../frontend/src/modules/receptionist/components/WorkTransferActions.tsx)

### UC-11

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Thanh toán hóa đơn khám qua VNPAY</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Lễ tân khởi tạo lần thanh toán hóa đơn trực tuyến để người thanh toán thực hiện giao dịch qua VNPAY.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td>Lễ tân (<code>RECEPTIONIST</code>) và cổng thanh toán VNPAY</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Lễ tân đã đăng nhập và có hóa đơn đủ điều kiện thanh toán trực tuyến.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Giao dịch hợp lệ được ghi nhận thành công và hóa đơn được đánh dấu đã thanh toán.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
      <ol>
        <li>Lễ tân mở hóa đơn còn số tiền phải thu.</li>
        <li>Hệ thống hiển thị số và loại hóa đơn, các khoản phí, số đã thanh toán và số còn lại.</li>
        <li>Lễ tân chọn Thanh toán VNPay / QR.</li>
        <li>Hệ thống lập giao dịch cho hóa đơn, gắn mã tham chiếu và chuyển sang trang VNPAY.</li>
        <li>Người thanh toán thực hiện giao dịch trên VNPAY.</li>
        <li>VNPAY trả thông tin kết quả. Trình duyệt có thể quay về trang nhận kết quả của phòng khám.
          <ol type="a">
            <li>Dữ liệu dùng để đối chiếu
              <ol type="i">
                <li>Mã giao dịch gắn với lần thanh toán.</li>
                <li>Số tiền và kết quả giao dịch.</li>
                <li>Dữ liệu xác thực kết quả do VNPAY gửi.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Hệ thống kiểm tra chữ ký, số tiền và hóa đơn tương ứng.</li>
        <li>Hệ thống ghi nhận kết quả hợp lệ và cập nhật hóa đơn nếu thanh toán thành công.</li>
        <li>Màn hình hiển thị kết quả để lễ tân kiểm tra trạng thái của hóa đơn.</li>
      </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>4a.</strong> Nếu chưa tạo được giao dịch, màn hình báo lỗi và vẫn ở bàn tiếp đón.</p>
        <p><strong>7a.</strong> Nếu chữ ký hoặc số tiền không khớp, giao dịch không được ghi nhận thành công.</p>
        <p><strong>8a.</strong> Nếu giao dịch đã được xử lý, hệ thống trả kết quả đã có. Trường hợp cần đối soát được đưa vào trạng thái chờ kiểm tra.</p>
      </td>
    </tr>
  </tbody>
</table>

**Biểu đồ tuần tự.** [Hình mục 4.5.11](../sequence/4-5-11-thanh-toan-vnpay.svg) · [Mã PlantUML](../sequence/4-5-11-thanh-toan-vnpay.puml)

**Nguồn dự án.** [receptionDesk.ts](../../../../../frontend/src/services/receptionDesk.ts) · [vnpayReturn.ts](../../../../../frontend/src/services/vnpayReturn.ts) · [billing.controller.ts](../../../../../services/apps/billing-service/src/billing/billing.controller.ts) · [vnpay-ipn.service.ts](../../../../../services/apps/billing-service/src/billing/vnpay-ipn.service.ts) · [ReceptionistWorkspacePage.tsx](../../../../../frontend/src/modules/receptionist/pages/ReceptionistWorkspacePage.tsx) · [VnpayReturnPage.tsx](../../../../../frontend/src/modules/receptionist/pages/VnpayReturnPage.tsx) · [billing.service.ts](../../../../../services/apps/billing-service/src/billing/billing.service.ts) · [vnpay-gateway.service.ts](../../../../../services/apps/billing-service/src/billing/vnpay-gateway.service.ts) · [prisma.service.ts](../../../../../services/apps/billing-service/src/database/prisma.service.ts) · [kong.yml](../../../../../docs/api-specs/kong.yml)

**Chi tiết triển khai.**

- `ipn` và `vnpayReturn` gọi cùng `handle`. Callback bị kiểm tra định dạng, chữ ký, mã merchant, `vnp_Amount` và bộ kết quả giao dịch trước khi ghi.
- `handle` khóa hóa đơn bằng `FOR UPDATE`, đọc lại attempt và so tiền với `amountMinor * 100n`. Đã thành công trả `02`, sai số tiền trả `04`. Nếu giao dịch báo thành công mà hóa đơn không còn đủ điều kiện, lưu `RECONCILIATION_REQUIRED`.

[SVG chi tiết](../sequence/4-5-11-thanh-toan-vnpay--doi-soat-ipn.svg) · [PlantUML](../sequence/4-5-11-thanh-toan-vnpay--doi-soat-ipn.puml) · [vnpay-ipn.service.ts](../../../../../services/apps/billing-service/src/billing/vnpay-ipn.service.ts) · [billing.controller.ts](../../../../../services/apps/billing-service/src/billing/billing.controller.ts) · [vnpay-gateway.service.ts](../../../../../services/apps/billing-service/src/billing/vnpay-gateway.service.ts) · [vnpayReturn.ts](../../../../../frontend/src/services/vnpayReturn.ts)

### UC-12

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Nhân viên gọi số và cập nhật hàng chờ</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Bác sĩ gọi người bệnh và cập nhật tình trạng lượt khám trong công đoạn mình phụ trách.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td>Bác sĩ (<code>DOCTOR</code>)</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Bác sĩ có công đoạn khám được phân công và có quyền gọi lượt.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Lượt được chọn chuyển sang đã gọi và có thông tin lần gọi để theo dõi.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
      <ol>
        <li>Bác sĩ mở bàn khám.</li>
        <li>Hệ thống hiển thị danh sách lượt và thông tin công đoạn được phân công.
          <ol type="a">
            <li>Thông tin theo từng lượt
              <ol type="i">
                <li>Số thứ tự và mã lịch hẹn.</li>
                <li>Thời gian khám.</li>
                <li>Người bệnh, dịch vụ và trạng thái.</li>
              </ol>
            </li>
            <li>Thao tác ở bàn khám
              <ol type="i">
                <li>Gọi số tiếp theo khi có quyền ở công đoạn.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Bác sĩ chọn Gọi số tiếp theo.</li>
        <li>Hệ thống kiểm tra quyền gọi và tìm lượt đủ điều kiện trong công đoạn.</li>
        <li>Hệ thống chọn lượt theo mức ưu tiên và thứ tự xếp hàng.</li>
        <li>Hệ thống ghi nhận lần gọi và chuyển lượt sang trạng thái được gọi.</li>
        <li>Hệ thống phát cập nhật để màn hình theo dõi phản ánh lượt vừa gọi.</li>
      </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>4a.</strong> Nếu không có công đoạn phù hợp hoặc bác sĩ không có quyền, hệ thống chưa thực hiện thao tác.</p>
        <p><strong>5a.</strong> Nếu không còn người chờ đủ điều kiện, hệ thống không tạo thêm lần gọi.</p>
      </td>
    </tr>
  </tbody>
</table>

**Biểu đồ tuần tự.** [Hình mục 4.5.12](../sequence/4-5-12-goi-so.svg) · [Mã PlantUML](../sequence/4-5-12-goi-so.puml)

**Nguồn dự án.** [operations.ts](../../../../../frontend/src/services/operations.ts) · [queue.controller.ts](../../../../../services/apps/queue-service/src/queue/queue.controller.ts) · [queue.service.ts](../../../../../services/apps/queue-service/src/queue/queue.service.ts) · [DoctorWorkspacePage.tsx](../../../../../frontend/src/modules/doctor/pages/DoctorWorkspacePage.tsx) · [prisma.service.ts](../../../../../services/apps/queue-service/src/database/prisma.service.ts) · [kong.yml](../../../../../docs/api-specs/kong.yml)

**Chi tiết triển khai.**

- `callNext` xác định `stageId` từ ID hoặc code. Khi không override, vé `WAITING` được xếp `basePriority DESC`, `lateDemotion ASC`, `enqueueSequence ASC`.
- Override yêu cầu `reason`. Khi chọn vé, cập nhật `WAITING` cùng `version` trong giao dịch, sinh `CallAttempt` và `queue.ticket_called.v1`. Nếu vé đã bị xử lý song song, trả `QUEUE_RACE`.

[SVG chi tiết](../sequence/4-5-12-goi-so--uu-tien-va-canh-tranh-hang-cho.svg) · [PlantUML](../sequence/4-5-12-goi-so--uu-tien-va-canh-tranh-hang-cho.puml) · [queue.controller.ts](../../../../../services/apps/queue-service/src/queue/queue.controller.ts) · [queue.service.ts](../../../../../services/apps/queue-service/src/queue/queue.service.ts)

### UC-13

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Bác sĩ mở ca khám và ghi nhận lâm sàng</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Ghi nhận thông tin lâm sàng trong ca đã bắt đầu.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td>Bác sĩ (<code>DOCTOR</code>)</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Bác sĩ được phân công vào ca khám đã được tiếp nhận. Ca khám chưa bị thay đổi kể từ lần xem gần nhất.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Ca khám ở trạng thái đang thực hiện. Các chỉ số, ghi chú và chẩn đoán hợp lệ được lưu vào hồ sơ ca.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
      <ol>
        <li>Bác sĩ mở ca đã được phân công từ bàn khám.</li>
        <li>Hệ thống hiển thị thông tin người bệnh, lịch hẹn và trạng thái của ca.</li>
        <li>Bác sĩ chọn bắt đầu khám.</li>
        <li>Hệ thống kiểm tra ca đã được tiếp nhận, quyền của bác sĩ và bản hiện hành, rồi chuyển ca sang đang thực hiện.</li>
        <li>Bác sĩ nhập số đo ở phần Dấu hiệu sinh tồn và Thể trạng.
          <ol type="a">
            <li>Chỉ số nhập
              <ol type="i">
                <li>Huyết áp tâm thu và tâm trương.</li>
                <li>Nhịp tim.</li>
                <li>Thân nhiệt.</li>
                <li>Cân nặng.</li>
                <li>Chiều cao.</li>
              </ol>
            </li>
            <li>Chỉ số tính từ dữ liệu nhập
              <ol type="i">
                <li>BMI khi có cân nặng và chiều cao.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Hệ thống kiểm tra giá trị và lưu các chỉ số hợp lệ.</li>
        <li>Bác sĩ ghi lý do đến khám hoặc triệu chứng ban đầu trong phần khám lâm sàng.</li>
        <li>Hệ thống lưu nội dung ghi chú hợp lệ vào ca.</li>
        <li>Bác sĩ nhập chẩn đoán hoặc kết luận lâm sàng.</li>
        <li>Hệ thống lưu chẩn đoán và hiển thị nội dung đã cập nhật.</li>
      </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>4a.</strong> Nếu ca chưa đủ điều kiện, đã đổi trạng thái hoặc bác sĩ không có quyền, hệ thống chưa chuyển ca sang đang khám.</p>
        <p><strong>6a.</strong> Nếu một chỉ số nằm ngoài giới hạn cho phép, giao diện báo giá trị cần sửa và chưa lưu bộ chỉ số đó.</p>
        <p><strong>8a.</strong> Nếu ghi chú trống hoặc vượt giới hạn, hệ thống từ chối ghi nội dung đó.</p>
      </td>
    </tr>
  </tbody>
</table>

**Biểu đồ tuần tự.** [Hình mục 4.5.13](../sequence/4-5-13-kham-va-ghi-nhan.svg) · [Mã PlantUML](../sequence/4-5-13-kham-va-ghi-nhan.puml)

**Nguồn dự án.** [clinical.ts](../../../../../frontend/src/services/clinical.ts) · [medical.controller.ts](../../../../../services/apps/medical-record-service/src/medical/medical.controller.ts) · [medical.service.ts](../../../../../services/apps/medical-record-service/src/medical/medical.service.ts) · [DoctorClinicalDrawer.tsx](../../../../../frontend/src/modules/doctor/components/DoctorClinicalDrawer.tsx) · [prisma.service.ts](../../../../../services/apps/medical-record-service/src/database/prisma.service.ts) · [kong.yml](../../../../../docs/api-specs/kong.yml)

### UC-14

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Bác sĩ chỉ định dịch vụ và xác nhận kết quả</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Lưu dịch vụ được chỉ định cùng trạng thái và kết quả.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td>Bác sĩ (<code>DOCTOR</code>)</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Bác sĩ được phân công và ca khám chưa hoàn tất.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Chỉ định có kết quả hợp lệ và được xác nhận khi đủ điều kiện.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
      <ol>
        <li>Bác sĩ mở phần chỉ định cận lâm sàng trong ca đang phụ trách.</li>
        <li>Hệ thống hiển thị danh sách chỉ định và vùng chọn dịch vụ mới.
          <ol type="a">
            <li>Thông tin chỉ định hiện có
              <ol type="i">
                <li>Tên dịch vụ và phân loại.</li>
                <li>Đơn giá niêm yết.</li>
                <li>Trạng thái thực hiện.</li>
                <li>Tệp kết quả, nếu có.</li>
              </ol>
            </li>
            <li>Dữ liệu chỉ định mới
              <ol type="i">
                <li>Dịch vụ cận lâm sàng được chọn từ danh mục.</li>
                <li>Ghi chú yêu cầu lâm sàng nếu cần.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Bác sĩ chọn dịch vụ, nhập ghi chú nếu cần và xác nhận thêm chỉ định.</li>
        <li>Hệ thống ghi chỉ định và gửi thông tin cập nhật viện phí phát sinh nếu ca gắn với lịch hẹn.</li>
        <li>Bác sĩ chọn chỉ định đã có kết quả và tải tệp lên khi thao tác này khả dụng.</li>
        <li>Hệ thống kiểm tra chỉ định và tệp, sau đó ghi nhận kết quả đã tải.</li>
        <li>Bác sĩ mở tệp để đối chiếu. Khi cần, bác sĩ thay tệp trong điều kiện giao diện còn cho phép.</li>
        <li>Bác sĩ chọn xác minh kết quả.</li>
        <li>Hệ thống kiểm tra kết quả bắt buộc và lưu trạng thái đã xác minh cho chỉ định.</li>
        <li>Với chỉ định tạo nhầm, bác sĩ có thể chọn Bỏ chỉ định và xác nhận khi khoản phí chưa được thanh toán.</li>
      </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>6a.</strong> Nếu thiếu kết quả hoặc chỉ định không ở trạng thái cho phép, hệ thống từ chối ghi kết quả.</p>
        <p><strong>9a.</strong> Nếu chỉ định vừa thay đổi hoặc chưa có nội dung bắt buộc, hệ thống từ chối xác minh.</p>
        <p><strong>10a.</strong> Nếu chỉ định đã được thanh toán, giao diện từ chối bỏ chỉ định.</p>
      </td>
    </tr>
  </tbody>
</table>

**Biểu đồ tuần tự.** [Hình mục 4.5.14](../sequence/4-5-14-chi-dinh-va-ket-qua.svg) · [Mã PlantUML](../sequence/4-5-14-chi-dinh-va-ket-qua.puml)

**Nguồn dự án.** [clinical.ts](../../../../../frontend/src/services/clinical.ts) · [medical.controller.ts](../../../../../services/apps/medical-record-service/src/medical/medical.controller.ts) · [medical.service.ts](../../../../../services/apps/medical-record-service/src/medical/medical.service.ts) · [DoctorClinicalServiceOrders.tsx](../../../../../frontend/src/modules/doctor/components/DoctorClinicalServiceOrders.tsx) · [prisma.service.ts](../../../../../services/apps/medical-record-service/src/database/prisma.service.ts) · [kong.yml](../../../../../docs/api-specs/kong.yml)

**Chi tiết triển khai.**

- `orderState` dùng bảng trạng thái trước cho `IN_PROGRESS`, `PERFORMED`, `RESULT_AVAILABLE`, `VERIFIED`. `DOCTOR` có thể gắn file trực tiếp khi `ORDERED`/`IN_PROGRESS` hoặc thay file kết quả đang có ở `RESULT_AVAILABLE`/`VERIFIED`.
- `updateMany` chặn ghi đè theo `id`, `version`, `status`. Thay file đặt lại `verifiedAt`, còn lỗi tranh phiên bản trả `ORDER_VERSION_CONFLICT`.

[SVG chi tiết](../sequence/4-5-14-chi-dinh-va-ket-qua--trang-thai-chi-dinh.svg) · [PlantUML](../sequence/4-5-14-chi-dinh-va-ket-qua--trang-thai-chi-dinh.puml) · [medical.controller.ts](../../../../../services/apps/medical-record-service/src/medical/medical.controller.ts) · [medical.service.ts](../../../../../services/apps/medical-record-service/src/medical/medical.service.ts) · [DoctorClinicalServiceOrders.tsx](../../../../../frontend/src/modules/doctor/components/DoctorClinicalServiceOrders.tsx)

### UC-15

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Bác sĩ hoàn tất ca khám</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Chốt hồ sơ khám khi đủ dữ liệu bắt buộc.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td>Bác sĩ (<code>DOCTOR</code>)</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Bác sĩ được phân công vào ca khám đang ở trạng thái có thể hoàn tất.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Ca khám được lưu ở trạng thái hoàn tất. Các phần liên quan được cập nhật theo luồng đồng bộ.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
      <ol>
        <li>Bác sĩ mở ca đang khám và kiểm tra các phần đã thực hiện.</li>
        <li>Hệ thống hiển thị hồ sơ ca và trạng thái kết quả cận lâm sàng đã ghi nhận.
          <ol type="a">
            <li>Thông tin dùng để rà trước khi hoàn tất
              <ol type="i">
                <li>Mã lịch và người bệnh tương ứng.</li>
                <li>Trạng thái ca khám.</li>
                <li>Các chỉ định và tình trạng xác minh kết quả.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Bác sĩ chọn Hoàn tất ca khám.</li>
        <li>Hệ thống hiển thị hộp thoại xác nhận.</li>
        <li>Bác sĩ xác nhận hoàn tất.</li>
        <li>Hệ thống kiểm tra quyền, tình trạng hiện hành của ca và kết quả bắt buộc. Nếu ca còn đang khám và đủ kết quả, hệ thống chuyển ca sang sẵn sàng để hoàn tất.</li>
        <li>Hệ thống lưu trạng thái hoàn tất cho ca hợp lệ.</li>
        <li>Hệ thống đồng bộ trạng thái với lịch hẹn và lượt chờ theo kết quả xử lý ở từng phần.</li>
        <li>Màn hình hiển thị kết quả hoàn tất cho bác sĩ.</li>
      </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>6a.</strong> Nếu kết quả bắt buộc chưa được xác minh, hệ thống chặn hoàn tất và thông báo phần chưa đạt điều kiện.</p>
        <p><strong>7a.</strong> Nếu tình trạng ca đã thay đổi hoặc bác sĩ không còn quyền thao tác, ca chưa được xác nhận hoàn tất.</p>
      </td>
    </tr>
  </tbody>
</table>

**Biểu đồ tuần tự.** [Hình mục 4.5.15](../sequence/4-5-15-hoan-tat-ca-kham.svg) · [Mã PlantUML](../sequence/4-5-15-hoan-tat-ca-kham.puml)

**Nguồn dự án.** [DoctorEncounterActions.tsx](../../../../../frontend/src/modules/doctor/components/DoctorEncounterActions.tsx) · [clinical.ts](../../../../../frontend/src/services/clinical.ts) · [medical.controller.ts](../../../../../services/apps/medical-record-service/src/medical/medical.controller.ts) · [medical.service.ts](../../../../../services/apps/medical-record-service/src/medical/medical.service.ts) · [prisma.service.ts](../../../../../services/apps/medical-record-service/src/database/prisma.service.ts) · [kong.yml](../../../../../docs/api-specs/kong.yml)

**Chi tiết triển khai.**

- `transition` ghi `medicalAudit`, `medicalOutbox` và `encounterAppointmentSync` cùng giao dịch cho trạng thái `FINALIZED`. `flush()` được kích hoạt sau commit và còn chạy theo timer.
- `AppointmentSyncService` hoãn job nếu ca có version cũ hơn đang `PENDING`. `reconcileAppointment` dùng khóa `medical-sync:${job.id}`, kiểm tra encounter và gọi cả Appointment lẫn Queue. Chỉ sau khi cả hai thành công, job được đánh dấu `DONE`.

[SVG chi tiết](../sequence/4-5-15-hoan-tat-ca-kham--dong-bo-sau-hoan-tat.svg) · [PlantUML](../sequence/4-5-15-hoan-tat-ca-kham--dong-bo-sau-hoan-tat.puml) · [medical.service.ts](../../../../../services/apps/medical-record-service/src/medical/medical.service.ts) · [appointment-sync.service.ts](../../../../../services/apps/medical-record-service/src/medical/appointment-sync.service.ts) · [doctor-identity.gateway.ts](../../../../../services/apps/medical-record-service/src/medical/doctor-identity.gateway.ts)

### UC-16

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Bác sĩ lập và phát hành đơn thuốc</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Ghi nội dung đơn thuốc và phát hành cho người bệnh.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td>Bác sĩ (<code>DOCTOR</code>)</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Bác sĩ có quyền kê đơn cho ca khám và có thông tin thuốc cần ghi.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Đơn nháp được tạo và chuyển sang đã phát hành khi bác sĩ xác nhận đủ điều kiện.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
      <ol>
        <li>Bác sĩ mở Đơn thuốc trong ca được phân công.</li>
        <li>Hệ thống hiển thị các đơn của ca, tình trạng của từng đơn và lựa chọn tạo đơn khi có quyền.</li>
        <li>Bác sĩ chọn tạo đơn và thêm mục thuốc.</li>
        <li>Hệ thống hiển thị vùng tìm thuốc và các trường kê đơn.
          <ol type="a">
            <li>Thông tin thuốc
              <ol type="i">
                <li>Tên, hoạt chất hoặc mã dùng để tìm trong danh mục.</li>
                <li>Thuốc được chọn hoặc thông tin thuốc nhập theo biểu mẫu.</li>
              </ol>
            </li>
            <li>Hướng dẫn theo mục thuốc
              <ol type="i">
                <li>Liều dùng.</li>
                <li>Đường dùng.</li>
                <li>Tần suất.</li>
                <li>Số ngày dùng khi có.</li>
                <li>Hướng dẫn bổ sung nếu cần.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Bác sĩ thêm đủ các mục thuốc và chọn lưu đơn.</li>
        <li>Hệ thống kiểm tra quyền kê đơn, ca liên quan và thông tin của từng mục, rồi tạo bản nháp hợp lệ.</li>
        <li>Bác sĩ mở đơn nháp để kiểm tra tên thuốc, liều, đường dùng và tần suất đã lưu.</li>
        <li>Bác sĩ chọn phát hành.</li>
        <li>Hệ thống kiểm tra đơn vẫn ở bản hiện hành và đủ điều kiện, rồi ghi nhận đơn đã phát hành.</li>
        <li>Màn hình hiển thị trạng thái mới của đơn.</li>
      </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>6a.</strong> Nếu thiếu mục thuốc hoặc thông tin bắt buộc, hệ thống từ chối lưu nháp.</p>
        <p><strong>9a.</strong> Nếu đơn đã thay đổi hoặc không còn cho phép phát hành, hệ thống giữ trạng thái hiện tại và báo lỗi.</p>
      </td>
    </tr>
  </tbody>
</table>

**Biểu đồ tuần tự.** [Hình mục 4.5.16](../sequence/4-5-16-ke-don-thuoc.svg) · [Mã PlantUML](../sequence/4-5-16-ke-don-thuoc.puml)

**Nguồn dự án.** [clinical.ts](../../../../../frontend/src/services/clinical.ts) · [prescription.controller.ts](../../../../../services/apps/prescription-service/src/prescription.controller.ts) · [DoctorClinicalResources.tsx](../../../../../frontend/src/modules/doctor/components/DoctorClinicalResources.tsx) · [prescription.service.ts](../../../../../services/apps/prescription-service/src/prescription.service.ts) · [prisma.service.ts](../../../../../services/apps/prescription-service/src/database/prisma.service.ts) · [kong.yml](../../../../../docs/api-specs/kong.yml)

### UC-17

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Thai phụ đặt lịch uống thuốc cá nhân</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Lưu giờ dùng thuốc theo mục thuốc đã được phát hành.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td>Thai phụ (<code>PATIENT</code>)</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Thai phụ có quyền xem đơn thuốc đã phát hành và đơn có mục thuốc phù hợp để đặt lịch.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Lịch uống cho mục thuốc được tạo hoặc cập nhật và hiển thị giờ cùng khoảng ngày áp dụng.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
      <ol>
        <li>Thai phụ mở Lịch uống thuốc.</li>
        <li>Hệ thống tải đơn đã phát hành và lịch cá nhân.
          <ol type="a">
            <li>Danh sách thuốc theo đơn
              <ol type="i">
                <li>Tên thuốc, liều, tần suất và đường dùng.</li>
                <li>Số ngày dùng hoặc hướng dẫn của bác sĩ nếu có.</li>
                <li>Ngày phát hành đơn.</li>
              </ol>
            </li>
            <li>Lịch theo ngày
              <ol type="i">
                <li>Ngày đang xem và nút chuyển ngày.</li>
                <li>Giờ uống đã lưu, nội dung hướng dẫn và tình trạng đã qua giờ khi có.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Thai phụ tìm mục thuốc rồi chọn Đặt giờ nhắc hoặc Chỉnh giờ nhắc.</li>
        <li>Hệ thống hiển thị thông tin thuốc và biểu mẫu lịch.
          <ol type="a">
            <li>Thời gian áp dụng
              <ol type="i">
                <li>Ngày bắt đầu.</li>
                <li>Ngày kết thúc.</li>
                <li>Một hoặc nhiều giờ dùng thuốc trong ngày.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Thai phụ nhập hoặc điều chỉnh ngày và giờ rồi xác nhận lưu.</li>
        <li>Hệ thống kiểm tra quyền với mục thuốc, tình trạng đơn, giờ và khoảng ngày.</li>
        <li>Hệ thống lưu lịch mới hoặc cập nhật lịch đang có.</li>
        <li>Màn hình hiển thị giờ đã đặt cạnh mục thuốc và trong ngày có lịch.</li>
        <li>Nếu muốn bỏ lịch, thai phụ chọn Bỏ lịch rồi xác nhận.</li>
        <li>Hệ thống xóa giờ nhắc cá nhân của mục đó và cập nhật màn hình.</li>
      </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>6a.</strong> Nếu giờ hoặc khoảng ngày chưa hợp lệ, màn hình yêu cầu sửa.</p>
        <p><strong>6b.</strong> Nếu đơn đã bị thay thế hoặc lịch đã được sửa ở nơi khác, hệ thống từ chối ghi đè.</p>
        <p><strong>10a.</strong> Nếu xóa chưa thành công, màn hình báo lỗi và lịch vẫn còn.</p>
      </td>
    </tr>
  </tbody>
</table>

**Biểu đồ tuần tự.** [Hình mục 4.5.17](../sequence/4-5-17-lich-uong-thuoc.svg) · [Mã PlantUML](../sequence/4-5-17-lich-uong-thuoc.puml)

**Nguồn dự án.** [PatientMedicationSchedulePage.tsx](../../../../../frontend/src/modules/patient/pages/PatientMedicationSchedulePage.tsx) · [patientHealth.ts](../../../../../frontend/src/services/patientHealth.ts) · [patient-medication-schedule.controller.ts](../../../../../services/apps/prescription-service/src/patient-medication-schedule.controller.ts) · [patient-medication-schedule.service.ts](../../../../../services/apps/prescription-service/src/patient-medication-schedule.service.ts) · [prisma.service.ts](../../../../../services/apps/prescription-service/src/database/prisma.service.ts) · [kong.yml](../../../../../docs/api-specs/kong.yml)

### UC-18

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Bác sĩ lập và kích hoạt kế hoạch điều trị</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Lập kế hoạch điều trị cho ca và chuyển sang áp dụng.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td>Bác sĩ (<code>DOCTOR</code>)</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Bác sĩ có quyền lập kế hoạch điều trị cho ca khám.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Kế hoạch được lưu nháp và chuyển sang đang áp dụng khi kích hoạt thành công.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
      <ol>
        <li>Bác sĩ mở Kế hoạch điều trị trong ca đang phụ trách.</li>
        <li>Hệ thống hiển thị các kế hoạch liên quan và trạng thái hiện hành.</li>
        <li>Bác sĩ chọn tạo kế hoạch.</li>
        <li>Hệ thống mở biểu mẫu để nhập nội dung.
          <ol type="a">
            <li>Thông tin kế hoạch
              <ol type="i">
                <li>Tên kế hoạch.</li>
                <li>Tóm tắt mục tiêu và hướng theo dõi.</li>
                <li>Ngày bắt đầu hiệu lực, mặc định hôm nay nếu để trống.</li>
                <li>Ngày kết thúc, tùy chọn.</li>
              </ol>
            </li>
            <li>Các mục điều trị
              <ol type="i">
                <li>Tên nội dung điều trị.</li>
                <li>Diễn giải hoặc hướng dẫn của từng mục khi có.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Bác sĩ nhập thông tin, bổ sung các mục cần theo dõi và chọn lưu.</li>
        <li>Hệ thống kiểm tra quyền và dữ liệu, rồi tạo kế hoạch nháp.</li>
        <li>Bác sĩ mở bản nháp và xem lại nội dung đã lưu.</li>
        <li>Bác sĩ chọn kích hoạt kế hoạch.</li>
        <li>Hệ thống kiểm tra trạng thái và bản đang có hiệu lực, rồi ghi nhận kế hoạch đang áp dụng.</li>
        <li>Màn hình hiển thị trạng thái mới của kế hoạch.</li>
      </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>6a.</strong> Nếu thiếu dữ liệu bắt buộc hoặc dữ liệu không hợp lệ, hệ thống từ chối lưu.</p>
        <p><strong>9a.</strong> Nếu bản kế hoạch vừa đổi hoặc không còn cho phép kích hoạt, hệ thống chưa kích hoạt và báo lỗi.</p>
      </td>
    </tr>
  </tbody>
</table>

**Biểu đồ tuần tự.** [Hình mục 4.5.18](../sequence/4-5-18-ke-hoach-dieu-tri.svg) · [Mã PlantUML](../sequence/4-5-18-ke-hoach-dieu-tri.puml)

**Nguồn dự án.** [clinical.ts](../../../../../frontend/src/services/clinical.ts) · [treatment.controller.ts](../../../../../services/apps/treatment-plan-service/src/treatment.controller.ts) · [DoctorClinicalResources.tsx](../../../../../frontend/src/modules/doctor/components/DoctorClinicalResources.tsx) · [treatment.service.ts](../../../../../services/apps/treatment-plan-service/src/treatment.service.ts) · [prisma.service.ts](../../../../../services/apps/treatment-plan-service/src/database/prisma.service.ts) · [kong.yml](../../../../../docs/api-specs/kong.yml)

### UC-19

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Bác sĩ tạo phiếu khám PDF</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Tạo phiếu khám PDF từ dữ liệu ca được phép truy cập.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td>Bác sĩ (<code>DOCTOR</code>)</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Bác sĩ có quyền xem ca khám và ca thuộc đúng người bệnh đang được tư vấn.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Phiếu khám PDF được lưu với thông tin phiên bản và thông tin tải về.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
      <ol>
        <li>Bác sĩ mở ca khám của người bệnh cần lập phiếu.</li>
        <li>Bác sĩ chọn chức năng tạo hoặc xem phiếu kết quả khám PDF.</li>
        <li>Hệ thống đối chiếu ca, người bệnh và quyền của bác sĩ.</li>
        <li>Hệ thống tập hợp nội dung đã lưu để tạo phiếu.
          <ol type="a">
            <li>Thông tin hành chính
              <ol type="i">
                <li>Thông tin nhận diện của người bệnh được đưa vào phiếu.</li>
                <li>Thông tin lần khám và bác sĩ.</li>
              </ol>
            </li>
            <li>Nội dung khám
              <ol type="i">
                <li>Các chỉ số sinh hiệu được đưa vào báo cáo nếu có.</li>
                <li>Nội dung khám và kết luận đã được ghi nhận.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Hệ thống tạo tài liệu nếu chưa có hoặc lưu phiên bản mới theo luồng tạo lại.</li>
        <li>Hệ thống mở bản xem trước của phiếu PDF.</li>
        <li>Bác sĩ kiểm tra các trang và chọn tải phiếu nếu cần.</li>
      </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>3a.</strong> Nếu thiếu ca, người bệnh không khớp hoặc bác sĩ không có quyền, hệ thống từ chối tạo phiếu.</p>
        <p><strong>6a.</strong> Nếu không lấy được tệp để xem, cửa sổ báo chưa thể hiển thị phiếu.</p>
      </td>
    </tr>
  </tbody>
</table>

**Biểu đồ tuần tự.** [Hình mục 4.5.19](../sequence/4-5-19-tao-phieu-kham.svg) · [Mã PlantUML](../sequence/4-5-19-tao-phieu-kham.puml)

**Nguồn dự án.** [DoctorConsultationDetail.tsx](../../../../../frontend/src/modules/doctor/components/DoctorConsultationDetail.tsx) · [clinicalReport.ts](../../../../../frontend/src/services/clinicalReport.ts) · [document.controller.ts](../../../../../services/apps/document-service/src/document.controller.ts) · [medical-report-pdf.service.ts](../../../../../services/apps/document-service/src/medical-report-pdf.service.ts) · [document.service.ts](../../../../../services/apps/document-service/src/document.service.ts) · [prisma.service.ts](../../../../../services/apps/document-service/src/database/prisma.service.ts) · [kong.yml](../../../../../docs/api-specs/kong.yml)

### UC-20

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Thai phụ xem hồ sơ và kết quả khám</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Hiển thị lịch sử ca và đơn thuốc của người bệnh.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td>Thai phụ (<code>PATIENT</code>)</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Thai phụ đã đăng nhập.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Thai phụ xem được lịch sử khám và tài liệu hoặc đơn thuốc mà mình có quyền truy cập.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
      <ol>
        <li>Thai phụ mở Hồ sơ khám và bệnh án.</li>
        <li>Hệ thống tải các ca thuộc thai phụ và các đơn mà tài khoản được phép xem.</li>
        <li>Hệ thống hiển thị số liệu tổng quan và danh sách lần khám, xếp từ mới đến cũ.
          <ol type="a">
            <li>Thông tin trên thẻ lần khám
              <ol type="i">
                <li>Ngày khám và tình trạng hoàn tất.</li>
                <li>Chẩn đoán hoặc lý do đến khám khi có.</li>
                <li>Tóm tắt và bác sĩ phụ trách.</li>
              </ol>
            </li>
            <li>Lựa chọn lọc
              <ol type="i">
                <li>Từ khóa, khoảng ngày và trạng thái.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Thai phụ dùng bộ lọc nếu cần tìm một lần khám cụ thể.</li>
        <li>Hệ thống cập nhật danh sách kết quả phù hợp.</li>
        <li>Thai phụ chọn Xem hồ sơ ở lần khám.</li>
        <li>Hệ thống mở Chi tiết hồ sơ khám với lý do đến khám, thời điểm, bác sĩ phụ trách và tình trạng hoàn tất.</li>
        <li>Thai phụ chọn Bệnh án để xem thông tin của lần khám.</li>
        <li>Hệ thống hiển thị các mục đã được ghi vào bệnh án.
          <ol type="a">
            <li>Nội dung khám
              <ol type="i">
                <li>Mô tả chẩn đoán.</li>
                <li>Mã chẩn đoán.</li>
                <li>Tóm tắt khám nếu đã có.</li>
                <li>Nội dung ghi chép.</li>
                <li>Thời điểm ghi chép.</li>
                <li>Tên người ghi khi hiển thị được.</li>
              </ol>
            </li>
            <li>Sinh hiệu gần nhất
              <ol type="i">
                <li>Huyết áp.</li>
                <li>Nhịp tim.</li>
                <li>Nhiệt độ.</li>
                <li>Cân nặng.</li>
                <li>Chiều cao.</li>
                <li>Thời điểm ghi nhận.</li>
              </ol>
            </li>
            <li>Báo cáo liên quan
              <ol type="i">
                <li>Thông tin hỗ trợ theo dõi sinh non khi lần khám có báo cáo hiển thị được.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Thai phụ chọn Chỉ định và kết quả.</li>
        <li>Hệ thống hiển thị các chỉ định đã ghi nhận.
          <ol type="a">
            <li>Thông tin từng chỉ định
              <ol type="i">
                <li>Tên dịch vụ.</li>
                <li>Trạng thái thực hiện và xác nhận kết quả.</li>
                <li>Kết luận bằng văn bản khi đã ghi nhận.</li>
                <li>Thời điểm xác nhận nếu có.</li>
                <li>Đường dẫn xem kết quả đầy đủ và tệp đính kèm khi hồ sơ gắn với lịch hẹn.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Thai phụ chọn Đơn thuốc để xem các đơn của lần khám.</li>
        <li>Hệ thống hiển thị đơn và hướng dẫn đã có.
          <ol type="a">
            <li>Thông tin từng đơn
              <ol type="i">
                <li>Ngày đơn.</li>
                <li>Trạng thái đã phát hành hoặc đã hủy.</li>
                <li>Lý do hủy nếu được ghi nhận.</li>
              </ol>
            </li>
            <li>Thông tin từng thuốc
              <ol type="i">
                <li>Tên thuốc.</li>
                <li>Liều dùng.</li>
                <li>Tần suất.</li>
                <li>Số ngày dùng nếu có.</li>
                <li>Đường dùng.</li>
                <li>Hướng dẫn sử dụng bổ sung nếu có.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Thai phụ có thể chọn Tải hồ sơ PDF, mở tệp kết quả khi có đường dẫn hoặc vào Lịch uống thuốc.</li>
      </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>2a.</strong> Nếu nguồn đơn thuốc tải lỗi, màn hình cảnh báo và vẫn có thể hiển thị bệnh án đã tải.</p>
        <p><strong>5a.</strong> Nếu bộ lọc không có kết quả, màn hình gợi ý đổi điều kiện hoặc xóa bộ lọc.</p>
        <p><strong>7a.</strong> Nếu chưa mở được chi tiết, màn hình báo lỗi và cho phép thử lại.</p>
        <p><strong>13a.</strong> Nếu chưa có đơn được phát hành, mục Đơn thuốc hiển thị thông báo tương ứng.</p>
      </td>
    </tr>
  </tbody>
</table>

**Biểu đồ tuần tự.** [Hình mục 4.5.20](../sequence/4-5-20-xem-ho-so-kham.svg) · [Mã PlantUML](../sequence/4-5-20-xem-ho-so-kham.puml)

**Nguồn dự án.** [PatientMedicalRecordsPage.tsx](../../../../../frontend/src/modules/patient/pages/PatientMedicalRecordsPage.tsx) · [patientHealth.ts](../../../../../frontend/src/services/patientHealth.ts) · [medical.controller.ts](../../../../../services/apps/medical-record-service/src/medical/medical.controller.ts) · [medical.service.ts](../../../../../services/apps/medical-record-service/src/medical/medical.service.ts) · [prescription.controller.ts](../../../../../services/apps/prescription-service/src/prescription.controller.ts) · [prescription.service.ts](../../../../../services/apps/prescription-service/src/prescription.service.ts) · [kong.yml](../../../../../docs/api-specs/kong.yml) · [PatientRecordDetails.tsx](../../../../../frontend/src/modules/patient/components/PatientRecordDetails.tsx)

### UC-21

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Bác sĩ gửi tin nhắn tư vấn</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Lưu phản hồi của bác sĩ trong thread tư vấn.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td>Bác sĩ (<code>DOCTOR</code>)</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Bác sĩ có quyền tham gia cuộc tư vấn đang mở.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Tin nhắn của bác sĩ được ghi vào cuộc tư vấn và trạng thái cuộc tư vấn phản ánh đã trả lời.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
      <ol>
        <li>Bác sĩ mở mục Tư vấn trong không gian làm việc.</li>
        <li>Hệ thống hiển thị những cuộc tư vấn có thể truy cập.</li>
        <li>Bác sĩ chọn cuộc tư vấn muốn trả lời.</li>
        <li>Hệ thống hiển thị thông tin cuộc trao đổi và lịch sử tin nhắn.
          <ol type="a">
            <li>Nội dung trao đổi
              <ol type="i">
                <li>Chủ đề hoặc thông tin nhận diện cuộc tư vấn.</li>
                <li>Các tin đã gửi theo thứ tự.</li>
                <li>Ô soạn phản hồi khi còn có thể gửi.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Bác sĩ nhập nội dung phản hồi và chọn gửi.</li>
        <li>Hệ thống kiểm tra quyền tham gia, trạng thái cuộc tư vấn và việc gửi trùng.</li>
        <li>Hệ thống lưu tin theo thứ tự và cập nhật cuộc tư vấn sang đã được bác sĩ trả lời.</li>
        <li>Màn hình hiển thị lại cuộc trao đổi với tin đã gửi.</li>
      </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>6a.</strong> Nếu cuộc tư vấn đã đóng hoặc bác sĩ không còn quyền, hệ thống từ chối gửi.</p>
        <p><strong>6b.</strong> Nếu một lượt gửi đã được dùng cho nội dung khác, hệ thống báo xung đột.</p>
      </td>
    </tr>
  </tbody>
</table>

**Biểu đồ tuần tự.** [Hình mục 4.5.21](../sequence/4-5-21-tu-van-nhan-tin.svg) · [Mã PlantUML](../sequence/4-5-21-tu-van-nhan-tin.puml)

**Nguồn dự án.** [DoctorWorkspace.tsx](../../../../../frontend/src/modules/doctor/components/DoctorWorkspace.tsx) · [operations.ts](../../../../../frontend/src/services/operations.ts) · [consultation.controller.ts](../../../../../services/apps/consultation-service/src/consultation.controller.ts) · [consultation.service.ts](../../../../../services/apps/consultation-service/src/consultation.service.ts) · [prisma.service.ts](../../../../../services/apps/consultation-service/src/database/prisma.service.ts) · [kong.yml](../../../../../docs/api-specs/kong.yml)

**Chi tiết triển khai.**

- `message` định danh một lần gửi theo `(threadId, senderAccountId, clientMessageId)` và so `bodyHash`. Gửi lặp cùng nội dung trả bản ghi hiện có. Tái sử dụng ID với nội dung khác trả `CLIENT_MESSAGE_ID_REUSED`.
- Giao dịch `Serializable` cập nhật `lastSequenceNo`, `version` và tạo tin nhắn. Tối đa 10 lần chạy, chỉ thử lại với `P2034`, `P2002` hoặc `MESSAGE_RACE`.

[SVG chi tiết](../sequence/4-5-21-tu-van-nhan-tin--gui-lap-va-thu-lai-tu-van.svg) · [PlantUML](../sequence/4-5-21-tu-van-nhan-tin--gui-lap-va-thu-lai-tu-van.puml) · [consultation.controller.ts](../../../../../services/apps/consultation-service/src/consultation.controller.ts) · [consultation.service.ts](../../../../../services/apps/consultation-service/src/consultation.service.ts)

### UC-22

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Thai phụ hỏi trợ lý chăm sóc thai sản</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Gửi câu hỏi tới trợ lý tích hợp và nhận trả lời.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td>Thai phụ (<code>PATIENT</code>)</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Thai phụ đã đăng nhập và trợ lý chăm sóc thai sản đã được cấu hình.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Thai phụ nhận được câu trả lời và có thể tiếp tục cuộc trò chuyện nếu phiên được lưu.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
      <ol>
        <li>Thai phụ mở nút trợ lý trên cổng thai phụ.</li>
        <li>Hệ thống hiển thị cửa sổ trò chuyện.
          <ol type="a">
            <li>Nội dung giao diện
              <ol type="i">
                <li>Các tin nhắn đã có trong phiên hiện tại.</li>
                <li>Ô nhập câu hỏi và nút gửi.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Thai phụ nhập câu hỏi và chọn gửi.</li>
        <li>Màn hình hiển thị câu hỏi và trạng thái đang chờ câu trả lời.</li>
        <li>Hệ thống tiếp tục cuộc trò chuyện đã có hoặc bắt đầu cuộc mới theo dữ liệu trả về. Nếu phiên đăng nhập được khôi phục sau khi hết hạn, hệ thống thử gửi lại.</li>
        <li>Hệ thống kiểm tra nội dung phản hồi nhận được.</li>
        <li>Màn hình hiển thị câu trả lời hợp lệ và cho phép thai phụ đặt câu hỏi tiếp theo.</li>
      </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>5a.</strong> Nếu kết nối thất bại hoặc trợ lý chưa sẵn sàng, cửa sổ báo chưa thể trả lời.</p>
        <p><strong>6a.</strong> Nếu phản hồi sai định dạng, cửa sổ báo lỗi cho lượt vừa gửi.</p>
      </td>
    </tr>
  </tbody>
</table>

**Biểu đồ tuần tự.** [Hình mục 4.5.22](../sequence/4-5-22-chatbot.svg) · [Mã PlantUML](../sequence/4-5-22-chatbot.puml)

**Nguồn dự án.** [ChatbotWidget.tsx](../../../../../frontend/src/modules/patient/components/chatbot/ChatbotWidget.tsx) · [chatbot.ts](../../../../../frontend/src/services/chatbot.ts) · [README.md](../../../../../README.md) · [ChatbotLauncher.tsx](../../../../../frontend/src/modules/patient/components/chatbot/ChatbotLauncher.tsx)

**Chi tiết triển khai.**

- `submitMessage` giữ `requestEpoch`, tạo `activeSession` khi thiếu, gửi `conversation_id` và `client_request_id`. Retry dùng `lastUserMessageRef.current` và bỏ qua việc thêm bong bóng tin nhắn người dùng lần thứ hai.
- `sendChatMessage` chỉ gửi lại sau `401` nếu có access token, hàm refresh, request chưa bị hủy và refresh trả token. Lỗi phân thành `assistant_unavailable`, `http_error`, `invalid_response`, `timeout`, `network_error`. Kết quả phiên cũ bị bỏ qua khi epoch thay đổi.

[SVG chi tiết](../sequence/4-5-22-chatbot--phien-va-loi-chatbot.svg) · [PlantUML](../sequence/4-5-22-chatbot--phien-va-loi-chatbot.puml) · [ChatbotWidget.tsx](../../../../../frontend/src/modules/patient/components/chatbot/ChatbotWidget.tsx) · [chatbot.ts](../../../../../frontend/src/services/chatbot.ts)

### UC-23

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Bác sĩ chạy đánh giá nguy cơ sinh non trong ca khám</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Ghi nhận bản đánh giá nguy cơ từ dịch vụ dự đoán trong ca khám.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td>Bác sĩ (<code>DOCTOR</code>)</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Bác sĩ được phân công vào ca đang khám. Ca chưa bị cập nhật kể từ lần xem gần nhất và chức năng đánh giá đã được bật.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Kết quả đánh giá được lưu vào ca khám và hiển thị cho bác sĩ khi xử lý thành công.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
      <ol>
        <li>Bác sĩ mở ca đang thực hiện và chọn Dự đoán sinh non.</li>
        <li>Hệ thống kiểm tra ca có hỗ trợ đánh giá và tải biểu mẫu theo phiên bản mô hình hiện hành.
          <ol type="a">
            <li>Dữ liệu nhập theo từng nhóm do biểu mẫu cung cấp
              <ol type="i">
                <li>Tên thông số và hướng dẫn hoặc đơn vị, khi có.</li>
                <li>Ô nhập số nguyên hoặc danh sách lựa chọn theo loại thông số.</li>
                <li>Lựa chọn chưa biết khi thông số cho phép khai báo thiếu dữ liệu.</li>
              </ol>
            </li>
            <li>Tiến độ nhập
              <ol type="i">
                <li>Số thông số đã khai báo, đã biết hoặc còn thiếu theo màn hình.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Bác sĩ nhập giá trị hoặc khai báo thông số chưa biết theo hướng dẫn ở từng nhóm.</li>
        <li>Màn hình kiểm tra giá trị và cập nhật tiến độ.</li>
        <li>Bác sĩ chọn chạy đánh giá khi biểu mẫu đủ điều kiện.</li>
        <li>Hệ thống xác nhận quyền với ca, trạng thái ca và dữ liệu hiện hành rồi xử lý yêu cầu.</li>
        <li>Hệ thống kiểm tra kết quả, đối chiếu ca chưa bị cập nhật trong lúc xử lý và lưu bản đánh giá.</li>
        <li>Màn hình hiển thị kết quả và cho phép xem nội dung diễn giải ở bản ghi có báo cáo.
          <ol type="a">
            <li>Kết quả
              <ol type="i">
                <li>Mức đánh giá hiển thị.</li>
                <li>Điểm, ngưỡng và thời điểm đánh giá trong báo cáo, khi có.</li>
              </ol>
            </li>
            <li>Phần giải thích
              <ol type="i">
                <li>Các mục cần kiểm tra về chất lượng dữ liệu.</li>
                <li>Nhóm thông tin làm điểm thay đổi và dữ liệu tham chiếu khi có.</li>
                <li>Yếu tố cần bác sĩ đối chiếu.</li>
              </ol>
            </li>
          </ol>
        </li>
      </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>2a.</strong> Nếu dịch vụ khám chưa bật đánh giá hoặc ca chưa bắt đầu, màn hình báo điều kiện chưa đáp ứng.</p>
        <p><strong>4a.</strong> Nếu thông số nằm ngoài giá trị hoặc lựa chọn cho phép, màn hình chỉ ra mục cần chỉnh.</p>
        <p><strong>7a.</strong> Nếu kết quả không hợp lệ hoặc ca vừa thay đổi, hệ thống chưa lưu bản đánh giá mới.</p>
      </td>
    </tr>
  </tbody>
</table>

**Biểu đồ tuần tự.** [Hình mục 4.5.23](../sequence/4-5-23-danh-gia-sinh-non.svg) · [Mã PlantUML](../sequence/4-5-23-danh-gia-sinh-non.puml)

**Nguồn dự án.** [prediction.ts](../../../../../frontend/src/services/prediction.ts) · [encounter-preterm.service.ts](../../../../../services/apps/medical-record-service/src/medical/encounter-preterm.service.ts) · [main.py](../../../../../prediction-model/api/main.py) · [EncounterPretermAssessment.tsx](../../../../../frontend/src/modules/doctor/components/EncounterPretermAssessment.tsx) · [encounter-preterm.controller.ts](../../../../../services/apps/medical-record-service/src/medical/encounter-preterm.controller.ts) · [encounter-preterm.gateway.ts](../../../../../services/apps/medical-record-service/src/medical/encounter-preterm.gateway.ts) · [medical.service.ts](../../../../../services/apps/medical-record-service/src/medical/medical.service.ts) · [prisma.service.ts](../../../../../services/apps/medical-record-service/src/database/prisma.service.ts) · [preterm-model.client.ts](../../../../../services/libs/platform/src/prediction/preterm-model.client.ts) · [docker-compose.yml](../../../../../docker-compose.yml) · [kong.yml](../../../../../docs/api-specs/kong.yml) · [DoctorPretermPrediction.tsx](../../../../../frontend/src/modules/doctor/components/DoctorPretermPrediction.tsx) · [PredictionReport.tsx](../../../../../frontend/src/modules/doctor/components/PredictionReport.tsx)

**Chi tiết triển khai.**

- `serviceForEncounter` lấy lịch bằng gRPC `getAppointment`, kiểm tra `serviceId` và `appointment.encounterId`, sau đó gọi `getServiceCapabilities`. Chỉ bật khi `capability.serviceId` khớp và `pretermPredictionEnabled === true`.
- `PretermModelClient` dùng `X-Prediction-Token` và timeout 15 giây. Lỗi 409/422/503 từ worker được giữ mã. REST status lỗi khác được ánh xạ thành 503. Bước lưu assessment nằm trong hình chính.

[SVG chi tiết](../sequence/4-5-23-danh-gia-sinh-non--gateway-va-worker-du-doan.svg) · [PlantUML](../sequence/4-5-23-danh-gia-sinh-non--gateway-va-worker-du-doan.puml) · [encounter-preterm.service.ts](../../../../../services/apps/medical-record-service/src/medical/encounter-preterm.service.ts) · [encounter-preterm.gateway.ts](../../../../../services/apps/medical-record-service/src/medical/encounter-preterm.gateway.ts) · [doctor-identity.gateway.ts](../../../../../services/apps/medical-record-service/src/medical/doctor-identity.gateway.ts) · [preterm-model.client.ts](../../../../../services/libs/platform/src/prediction/preterm-model.client.ts) · [main.py](../../../../../prediction-model/api/main.py)

### UC-24

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Hệ thống gửi thông báo đặt lịch thành công</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Hệ thống gửi thông báo để thai phụ nhận được thông tin lịch hẹn vừa xác nhận.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td>Thai phụ (<code>PATIENT</code>) nhận thông báo.</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Có lịch hẹn vừa được xác nhận và chức năng gửi thông báo đặt lịch đang hoạt động.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Thông báo đặt lịch xuất hiện trong hộp thư của thai phụ khi xử lý hoàn tất.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
      <ol>
        <li>Hệ thống ghi nhận lịch hẹn vừa được đặt thành công.</li>
        <li>Hệ thống đưa dữ liệu xác nhận lịch vào danh sách chờ xử lý.
          <ol type="a">
            <li>Thông tin phục vụ thông báo
              <ol type="i">
                <li>Lịch hẹn và người nhận tương ứng.</li>
                <li>Thông tin cần thiết để hiển thị nội dung xác nhận lịch.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Khi đến lượt, hệ thống tìm đúng tài khoản người đặt.</li>
        <li>Hệ thống đối chiếu xem thông báo cho lần đặt này đã được ghi hay chưa.</li>
        <li>Hệ thống tạo hoặc cập nhật thông báo trong hộp thư của tài khoản đó.</li>
        <li>Thai phụ mở mục thông báo.</li>
        <li>Hệ thống hiển thị mục xác nhận đặt lịch cùng nội dung sẵn có trong hộp thư.</li>
      </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>2a.</strong> Nếu chức năng phát thông báo chưa hoạt động hoặc bản ghi đang chờ xử lý, thông báo chưa xuất hiện ngay.</p>
        <p><strong>4a.</strong> Nếu nhận lại cùng lần đặt, hệ thống dùng dữ liệu đã ghi để tránh tạo mục trùng.</p>
      </td>
    </tr>
  </tbody>
</table>

**Biểu đồ tuần tự.** [Hình mục 4.5.24](../sequence/4-5-24-thong-bao-dat-lich.svg) · [Mã PlantUML](../sequence/4-5-24-thong-bao-dat-lich.puml)

**Nguồn dự án.** [appointment.service.ts](../../../../../services/apps/appointment-service/src/appointments/appointment.service.ts) · [notification.service.ts](../../../../../services/apps/notification-service/src/notification.service.ts) · [notification.controller.ts](../../../../../services/apps/notification-service/src/notification.controller.ts) · [NotificationBell.tsx](../../../../../frontend/src/shared/components/notifications/NotificationBell.tsx) · [notification-outbox.service.ts](../../../../../services/apps/appointment-service/src/appointments/notification-outbox.service.ts) · [inbox.service.ts](../../../../../services/apps/notification-service/src/inbox.service.ts) · [prisma.service.ts](../../../../../services/apps/notification-service/src/database/prisma.service.ts) · [kong.yml](../../../../../docs/api-specs/kong.yml)

**Chi tiết triển khai.**

- `consume` chuẩn hóa `eventId`, kiểm tra `eventVersion` và sự kiện được hỗ trợ. Hàng pending dùng upsert, rồi `flush` lấy lô tối đa 25 hàng đã tới `nextAttemptAt`.
- `flush` gọi `PatientInternalService.resolveNotificationAccount`. Giao dịch upsert notification theo bộ khóa sự kiện, tài khoản và template, tạo IN_APP và lên job push cho thiết bị active. Không có tài khoản liên kết dẫn tới `SUPPRESSED`. Lỗi xử lý đặt `PROCESSING_FAILED` và tính thời điểm thử lại.

[SVG chi tiết](../sequence/4-5-24-thong-bao-dat-lich--worker-thong-bao.svg) · [PlantUML](../sequence/4-5-24-thong-bao-dat-lich--worker-thong-bao.puml) · [notification.service.ts](../../../../../services/apps/notification-service/src/notification.service.ts) · [notification-outbox.service.ts](../../../../../services/apps/appointment-service/src/appointments/notification-outbox.service.ts)

### UC-25

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Quản lý hoặc quản trị viên xem và xuất báo cáo hoạt động</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Hiển thị tổng quan hoạt động và hỗ trợ xuất báo cáo PDF.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td>Quản lý phòng khám (<code>CLINIC_MANAGER</code>) hoặc quản trị viên (<code>ADMIN</code>)</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Quản lý phòng khám hoặc quản trị viên đã đăng nhập và có quyền xem báo cáo.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Người dùng xem được số liệu tổng quan. Khi xuất thành công, người dùng có tệp PDF theo khoảng đã chọn.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
      <ol>
        <li>Quản trị viên mở Tổng quan hệ thống. Người có quyền xem báo cáo có thể cung cấp cùng khoảng thống kê cho nghiệp vụ báo cáo.</li>
        <li>Hệ thống hiển thị khoảng đang xem, các lựa chọn thời gian và nút Xem trước PDF trên màn hình quản trị.</li>
        <li>Quản trị viên chọn ngày, tuần, tháng hoặc khoảng tùy chỉnh theo lựa chọn của màn hình.</li>
        <li>Hệ thống kiểm tra khoảng ngày, tổng hợp dữ liệu và hiển thị báo cáo.
          <ol type="a">
            <li>Lịch hẹn và lượt khám
              <ol type="i">
                <li>Số liệu đặt lịch và kết quả các lượt khám được tổng hợp cho kỳ.</li>
                <li>Số đặt lịch bình quân theo ngày và ngày có lượt đặt cao nhất khi có.</li>
              </ol>
            </li>
            <li>Thanh toán
              <ol type="i">
                <li>Số giao dịch thanh toán.</li>
                <li>Số thu và thu bình quân theo giao dịch khi có.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Quản trị viên chọn Xem trước PDF cho khoảng đang xem.</li>
        <li>Hệ thống kiểm tra quyền và ngày đầu, ngày cuối, rồi tạo tệp cho khoảng hợp lệ.</li>
        <li>Màn hình mở bản xem trước báo cáo vận hành.</li>
        <li>Quản trị viên chọn Tải PDF.</li>
        <li>Trình duyệt tải tệp báo cáo đang xem.</li>
      </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>4a.</strong> Nếu không tải được thống kê, màn hình thông báo lỗi và trạng thái của dữ liệu trên kỳ đó.</p>
        <p><strong>6a.</strong> Nếu ngày không hợp lệ hoặc ngày đầu sau ngày cuối, hệ thống từ chối tạo tệp.</p>
      </td>
    </tr>
  </tbody>
</table>

**Biểu đồ tuần tự.** [Hình mục 4.5.25](../sequence/4-5-25-bao-cao-quan-ly.svg) · [Mã PlantUML](../sequence/4-5-25-bao-cao-quan-ly.puml)

**Nguồn dự án.** [DashboardPage.tsx](../../../../../frontend/src/modules/admin/pages/DashboardPage.tsx) · [operations.ts](../../../../../frontend/src/services/operations.ts) · [reporting.controller.ts](../../../../../services/apps/reporting-service/src/reporting.controller.ts) · [reporting.service.ts](../../../../../services/apps/reporting-service/src/reporting.service.ts) · [reporting-pdf.service.ts](../../../../../services/apps/reporting-service/src/reporting-pdf.service.ts) · [prisma.service.ts](../../../../../services/apps/reporting-service/src/database/prisma.service.ts) · [kong.yml](../../../../../docs/api-specs/kong.yml)

**Chi tiết triển khai.**

- `ReportingService.consume` tuần tự hóa qua `mutex`, kiểm tra `consumedEvent` theo `eventId` và tính ngày nghiệp vụ UTC+7 từ `occurredAt`.
- Với `appointment.booked.v1`, giao dịch lưu `ConsumedEvent` và upsert `DailyMetric` theo `(businessDate, reportType, dimensionKey)`, tăng `measures.total` của `APPOINTMENT_DAILY`.

[SVG chi tiết](../sequence/4-5-25-bao-cao-quan-ly--projection-bao-cao.svg) · [PlantUML](../sequence/4-5-25-bao-cao-quan-ly--projection-bao-cao.puml) · [reporting.service.ts](../../../../../services/apps/reporting-service/src/reporting.service.ts) · [notification-outbox.service.ts](../../../../../services/apps/appointment-service/src/appointments/notification-outbox.service.ts)

### UC-26

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Tạo tài khoản nhân viên theo nhóm vai trò được phép</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Cho phép người có quyền tạo tài khoản theo nhóm vai trò nhân viên mà nghiệp vụ này hỗ trợ.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td>Quản lý phòng khám (<code>CLINIC_MANAGER</code>) hoặc quản trị viên (<code>ADMIN</code>)</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Quản lý phòng khám hoặc quản trị viên đã đăng nhập và có thông tin tài khoản cần tạo.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Tài khoản nhân viên được tạo với vai trò hợp lệ và thông tin xác thực.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
      <ol>
        <li>Quản lý phòng khám hoặc quản trị viên cung cấp thông tin để tạo tài khoản nhân viên.
          <ol type="a">
            <li>Dữ liệu đầu vào
              <ol type="i">
                <li>Email.</li>
                <li>Mật khẩu ban đầu.</li>
                <li>Vai trò dự kiến gồm bác sĩ, điều dưỡng, lễ tân hoặc quản lý phòng khám.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Hệ thống kiểm tra phiên và quyền quản lý nhân sự của người yêu cầu.</li>
        <li>Hệ thống kiểm tra vai trò đích thuộc nhóm cho phép và quyền cấp vai trò của người yêu cầu.</li>
        <li>Hệ thống kiểm tra email sau khi chuẩn hóa.</li>
        <li>Hệ thống tạo tài khoản và liên kết thông tin xác thực với vai trò đã chọn.</li>
        <li>Hệ thống trả thông tin của tài khoản vừa tạo.
          <ol type="a">
            <li>Thông tin kết quả
              <ol type="i">
                <li>Định danh, email và vai trò đã gán.</li>
              </ol>
            </li>
          </ol>
        </li>
      </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>3a.</strong> Nếu vai trò đích nằm ngoài phạm vi quản lý, hệ thống từ chối tạo.</p>
        <p><strong>3b.</strong> Nếu người yêu cầu là quản lý phòng khám nhưng vai trò đích cũng là quản lý phòng khám, hệ thống từ chối. Chỉ quản trị viên có quyền cấp vai trò này.</p>
        <p><strong>4a.</strong> Nếu email đã được đăng ký, hệ thống báo trùng.</p>
      </td>
    </tr>
  </tbody>
</table>

**Điểm vào đã đối chiếu.** API nghiệp vụ.

**Biểu đồ tuần tự.** [Hình mục 4.5.26](../sequence/4-5-26-tao-tai-khoan-nhan-vien.svg) · [Mã PlantUML](../sequence/4-5-26-tao-tai-khoan-nhan-vien.puml)

**Nguồn dự án.** [clinicManager.ts](../../../../../frontend/src/services/clinicManager.ts) · [auth.controller.ts](../../../../../services/apps/auth-service/src/auth/auth.controller.ts) · [auth.service.ts](../../../../../services/apps/auth-service/src/auth/auth.service.ts) · [accounts.repository.ts](../../../../../services/apps/auth-service/src/accounts/accounts.repository.ts) · [password-hasher.service.ts](../../../../../services/apps/auth-service/src/security/password-hasher.service.ts) · [kong.yml](../../../../../docs/api-specs/kong.yml)

### UC-27

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Quản trị viên tra cứu nhật ký hoạt động</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Cho phép ADMIN phân trang và lọc nhật ký hoạt động.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td>Quản trị viên (<code>ADMIN</code>)</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Quản trị viên đã đăng nhập và có quyền xem nhật ký hoạt động.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Quản trị viên nhận danh sách bản ghi theo bộ lọc và có thể chuyển giữa các trang kết quả.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
      <ol>
        <li>Quản trị viên mở Nhật ký và Kiểm toán hệ thống.</li>
        <li>Hệ thống tải trang đầu và hiển thị bộ lọc.
          <ol type="a">
            <li>Điều kiện tra cứu
              <ol type="i">
                <li>Từ khóa theo hành động, mã hoặc người sửa.</li>
                <li>Loại hành vi.</li>
                <li>Ngày bắt đầu và ngày kết thúc.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Quản trị viên nhập từ khóa hoặc chọn các bộ lọc cần dùng.</li>
        <li>Hệ thống kiểm tra quyền và điều kiện truy vấn, rồi hiển thị danh sách phù hợp.
          <ol type="a">
            <li>Thông tin theo dòng
              <ol type="i">
                <li>Thời gian của bản ghi.</li>
                <li>Hành động kiểm toán.</li>
                <li>Người thực hiện.</li>
                <li>Đối tượng chịu tác động và trạng thái hiển thị.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Quản trị viên chuyển trang nếu kết quả còn nhiều.</li>
        <li>Quản trị viên mở thao tác xem chi tiết một bản ghi.</li>
        <li>Hệ thống hiển thị thông tin chi tiết có sẵn để quản trị viên đối chiếu thay đổi.</li>
      </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>4a.</strong> Nếu người dùng không có quyền xem nhật ký, hệ thống từ chối truy cập.</p>
        <p><strong>4b.</strong> Nếu ngày hoặc thông tin phân trang không hợp lệ, hệ thống báo lỗi.</p>
      </td>
    </tr>
  </tbody>
</table>

**Biểu đồ tuần tự.** [Hình mục 4.5.27](../sequence/4-5-27-xem-nhat-ky.svg) · [Mã PlantUML](../sequence/4-5-27-xem-nhat-ky.puml)

**Nguồn dự án.** [AdminAuditLogsPage.tsx](../../../../../frontend/src/modules/admin/pages/AdminAuditLogsPage.tsx) · [adminAuditHealth.ts](../../../../../frontend/src/services/adminAuditHealth.ts) · [audit.controller.ts](../../../../../services/apps/audit-log-service/src/audit.controller.ts) · [audit.service.ts](../../../../../services/apps/audit-log-service/src/audit.service.ts) · [prisma.service.ts](../../../../../services/apps/audit-log-service/src/database/prisma.service.ts) · [kong.yml](../../../../../docs/api-specs/kong.yml)

### UC-28

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Đặt lại mật khẩu khi quên</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Khôi phục quyền truy cập bằng liên kết gửi đến địa chỉ email của tài khoản.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td>Người dùng có tài khoản chưa đăng nhập</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Người dùng có thể mở trang quên mật khẩu. Để hoàn tất, người dùng cần nhận được liên kết gửi đến hộp thư của mình.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Người dùng có thể đăng nhập bằng mật khẩu mới. Các phiên làm mới cũ của tài khoản bị thu hồi.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
      <ol>
        <li>Người dùng chọn Quên mật khẩu từ trang đăng nhập.</li>
        <li>Hệ thống mở biểu mẫu yêu cầu liên kết đặt lại với trường email.</li>
        <li>Người dùng nhập email của tài khoản và chọn Gửi liên kết đặt lại.</li>
        <li>Hệ thống kiểm tra email, xác nhận đã nhận yêu cầu và gửi liên kết nếu tài khoản đủ điều kiện.</li>
        <li>Người dùng mở hộp thư và chọn liên kết đặt lại nhận được.</li>
        <li>Hệ thống mở trang Đặt lại mật khẩu.
          <ol type="a">
            <li>Thông tin bắt buộc
              <ol type="i">
                <li>Mật khẩu mới.</li>
                <li>Xác nhận mật khẩu mới.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Người dùng nhập cả hai trường và gửi yêu cầu đặt lại.</li>
        <li>Hệ thống kiểm tra mật khẩu, liên kết còn hiệu lực và liên kết chưa được dùng.</li>
        <li>Hệ thống lưu mật khẩu mới và thu hồi các phiên làm mới cũ của tài khoản.</li>
        <li>Màn hình thông báo đặt lại thành công và đưa ra lựa chọn quay lại đăng nhập.</li>
      </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>4a.</strong> Nếu email nhập sai định dạng, biểu mẫu yêu cầu kiểm tra lại. Nếu email hợp lệ nhưng không có tài khoản đủ điều kiện, màn hình vẫn hiện thông báo chung.</p>
        <p><strong>8a.</strong> Nếu hai lần nhập không khớp hoặc mật khẩu chưa đạt yêu cầu, người dùng sửa trường được báo.</p>
        <p><strong>8b.</strong> Nếu liên kết hết hạn, đã dùng hoặc sai, hệ thống chưa đổi mật khẩu. Người dùng cần yêu cầu liên kết mới.</p>
      </td>
    </tr>
  </tbody>
</table>

**Nguồn dự án.** [ForgotPasswordForm.tsx](../../../../../frontend/src/shared/components/auth/ForgotPasswordForm.tsx) · [ResetPasswordForm.tsx](../../../../../frontend/src/shared/components/auth/ResetPasswordForm.tsx) · [password-management.service.ts](../../../../../services/apps/auth-service/src/password-management/password-management.service.ts) · [password-management.repository.ts](../../../../../services/apps/auth-service/src/password-management/password-management.repository.ts)

### UC-29

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Xác minh địa chỉ email</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Xác nhận thai phụ có quyền truy cập địa chỉ email gắn với tài khoản.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td><code>PATIENT</code> (thai phụ)</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Thai phụ có phiên đăng nhập và hiện có địa chỉ email chưa xác minh.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Địa chỉ email của tài khoản hiển thị trạng thái đã xác minh.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
      <ol>
        <li>Thai phụ mở Hồ sơ cá nhân.</li>
        <li>Hệ thống hiển thị thông tin email của tài khoản.
          <ol type="a">
            <li>Trạng thái email
              <ol type="i">
                <li>Địa chỉ đăng ký hiện hành.</li>
                <li>Tình trạng đã xác minh hoặc chưa xác minh.</li>
                <li>Nút Xác minh email khi email chưa được xác minh.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Thai phụ chọn Xác minh email.</li>
        <li>Hệ thống gửi yêu cầu xác minh đến email hiện hành và thông báo để thai phụ kiểm tra hộp thư.</li>
        <li>Thai phụ mở liên kết xác minh trong thư.</li>
        <li>Hệ thống mở trang xác minh. Trang yêu cầu đăng nhập bằng tài khoản thai phụ nếu phiên chưa có.</li>
        <li>Thai phụ chọn Xác minh địa chỉ email.</li>
        <li>Hệ thống kiểm tra thời hạn liên kết, đúng tài khoản và email chưa thay đổi.</li>
        <li>Hệ thống đánh dấu email đã xác minh và hiển thị kết quả.</li>
        <li>Thai phụ chọn về hồ sơ để kiểm tra trạng thái mới.</li>
      </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>4a.</strong> Nếu chưa được phép gửi lại hoặc gửi không thành công, màn hình hiển thị thông báo tương ứng.</p>
        <p><strong>6a.</strong> Nếu trang thiếu liên kết xác minh, màn hình hướng dẫn gửi lại từ hồ sơ.</p>
        <p><strong>8a.</strong> Nếu liên kết hết hạn hoặc thuộc tài khoản khác, hệ thống từ chối xác minh.</p>
      </td>
    </tr>
  </tbody>
</table>

**Nguồn dự án.** [EmailVerification.tsx](../../../../../frontend/src/modules/patient/components/EmailVerification.tsx) · [email-verification.service.ts](../../../../../services/apps/auth-service/src/email-verification/email-verification.service.ts)

### UC-30

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Đăng xuất khỏi hệ thống</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Kết thúc phiên truy cập của người dùng trên thiết bị hiện tại.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td>Người dùng đã đăng nhập</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Người dùng đang có phiên đăng nhập trên cổng thai phụ hoặc không gian làm việc của mình.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Phiên trên thiết bị được xóa. Phiên làm mới tương ứng được thu hồi khi hệ thống xử lý yêu cầu đăng xuất thành công.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
      <ol>
        <li>Người dùng đang đăng nhập mở trình đơn tài khoản hoặc dùng thao tác đăng xuất của không gian làm việc.</li>
        <li>Giao diện hiển thị lựa chọn Đăng xuất.</li>
        <li>Người dùng chọn Đăng xuất.</li>
        <li>Hệ thống thu hồi phiên làm mới tương ứng khi có dữ liệu phiên.</li>
        <li>Ứng dụng xóa thông tin xác thực đang lưu trên thiết bị.</li>
        <li>Hệ thống cập nhật trạng thái truy cập. Nếu đang ở khu vực yêu cầu đăng nhập, người dùng được chuyển khỏi khu vực đó.</li>
      </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>4a.</strong> Nếu yêu cầu thu hồi thất bại, ứng dụng vẫn xóa phiên trên thiết bị hiện tại.</p>
      </td>
    </tr>
  </tbody>
</table>

**Nguồn dự án.** [UserChip.tsx](../../../../../frontend/src/shared/components/navigation/UserChip.tsx) · [AuthSessionProvider.tsx](../../../../../frontend/src/app/AuthSessionProvider.tsx) · [auth.service.ts](../../../../../services/apps/auth-service/src/auth/auth.service.ts) · [sessions.service.ts](../../../../../services/apps/auth-service/src/sessions/sessions.service.ts)

### UC-31

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Tra cứu cẩm nang thai kỳ</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Cho khách và thai phụ đọc nội dung hướng dẫn theo giai đoạn hoặc chủ đề quan tâm.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td>Khách truy cập hoặc <code>PATIENT</code> (thai phụ)</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Người xem có thể mở trang cẩm nang trên cổng thông tin.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Người xem tra được nội dung cẩm nang theo chủ đề cần tìm hiểu.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
      <ol>
        <li>Khách hoặc thai phụ mở Cẩm nang thai kỳ từ cổng thông tin.</li>
        <li>Hệ thống hiển thị mục lục và các nội dung đã được biên soạn.
          <ol type="a">
            <li>Các giai đoạn
              <ol type="i">
                <li>Tam cá nguyệt 1, tuần 1–13.</li>
                <li>Tam cá nguyệt 2, tuần 14–27.</li>
                <li>Tam cá nguyệt 3, tuần 28–40.</li>
              </ol>
            </li>
            <li>Các chủ đề khác
              <ol type="i">
                <li>Lịch khám và xét nghiệm tiền sản.</li>
                <li>Chăm sóc sức khỏe toàn diện.</li>
                <li>Dấu hiệu cần đi khám ngay.</li>
                <li>Chuẩn bị sinh, chăm sóc sau sinh và hỏi đáp thường gặp.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Người xem chọn một giai đoạn hoặc một mục trong cẩm nang.</li>
        <li>Màn hình chuyển tới phần nội dung tương ứng.</li>
        <li>Trong mục lịch khám và xét nghiệm, người xem chọn một mốc muốn xem.</li>
        <li>Màn hình hiển thị chi tiết mốc vừa chọn.</li>
        <li>Người xem chọn một câu hỏi thường gặp để đọc.</li>
        <li>Màn hình mở nội dung giải đáp của câu hỏi đã chọn.</li>
      </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p>—</p>
      </td>
    </tr>
  </tbody>
</table>

**Nguồn dự án.** [AppRouter.tsx](../../../../../frontend/src/app/AppRouter.tsx) · [PatientPregnancyGuidePage.tsx](../../../../../frontend/src/modules/patient/pages/PatientPregnancyGuidePage.tsx)

### UC-32

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Theo dõi lịch hẹn và lượt chờ</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Giúp thai phụ biết lịch khám đang ở trạng thái nào và xem lượt chờ khi đã được tiếp nhận.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td><code>PATIENT</code> (thai phụ)</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Thai phụ đã đăng nhập và có hồ sơ hành chính.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Thai phụ xem được lịch của mình, mã lịch và thông tin hàng chờ hoặc hóa đơn khi đã có dữ liệu tương ứng.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
      <ol>
        <li>Thai phụ mở Lịch hẹn của tôi.</li>
        <li>Hệ thống tải các lịch thuộc tài khoản và hiển thị lựa chọn phân nhóm.
          <ol type="a">
            <li>Nhóm lịch hẹn
              <ol type="i">
                <li>Lịch sắp tới.</li>
                <li>Lịch đã qua.</li>
                <li>Lịch đã hủy.</li>
                <li>Tất cả lịch.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Thai phụ chọn nhóm và tìm lịch cần theo dõi.</li>
        <li>Hệ thống hiển thị danh sách phù hợp và thông tin tóm tắt của từng lịch.</li>
        <li>Thai phụ mở một lịch trong kết quả.</li>
        <li>Màn hình hiển thị phiếu hẹn và các dữ liệu đã có.
          <ol type="a">
            <li>Thông tin hẹn
              <ol type="i">
                <li>Mã lịch và trạng thái.</li>
                <li>Tên dịch vụ.</li>
                <li>Ngày, giờ, bác sĩ và thông tin phòng khi có.</li>
              </ol>
            </li>
            <li>Dữ liệu theo tiến độ
              <ol type="i">
                <li>Lượt chờ hoặc trạng thái chờ khi đã được ghi nhận.</li>
                <li>Tạm tính hoặc thông tin viện phí đã liên kết với lịch.</li>
                <li>Lựa chọn xem phiếu hoặc kết quả khi lịch có dữ liệu khám tương ứng.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Thai phụ có thể sao chép mã lịch hoặc kiểm tra thông tin theo dõi trên màn hình.</li>
        <li>Khi dữ liệu liên quan thay đổi, màn hình tải lại trạng thái đã được ghi nhận.</li>
      </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>4a.</strong> Nếu nhóm lịch không có kết quả, giao diện hiển thị trạng thái trống.</p>
        <p><strong>6a.</strong> Nếu thiếu dữ liệu lượt chờ hoặc hóa đơn, màn hình vẫn có thể hiển thị các thông tin lịch đã tải.</p>
      </td>
    </tr>
  </tbody>
</table>

**Nguồn dự án.** [PatientAppointmentsPage.tsx](../../../../../frontend/src/modules/patient/pages/PatientAppointmentsPage.tsx) · [appointment.ts](../../../../../frontend/src/services/appointment.ts) · [operations.ts](../../../../../frontend/src/services/operations.ts) · [appointment.controller.ts](../../../../../services/apps/appointment-service/src/appointments/appointment.controller.ts)

### UC-33

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Đọc và dọn hộp thư thông báo</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Theo dõi thông báo mới và cập nhật hộp thư theo nhu cầu.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td><code>PATIENT</code> (thai phụ)</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Thai phụ đã đăng nhập.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Thông báo được cập nhật trạng thái đã đọc hoặc được xóa theo thao tác đã xác nhận.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
      <ol>
        <li>Thai phụ mở mục Thông báo và Hóa đơn để vào hộp thư.</li>
        <li>Hệ thống tải các mục của hộp thư.
          <ol type="a">
            <li>Thông tin từng mục
              <ol type="i">
                <li>Tiêu đề và nội dung tóm tắt.</li>
                <li>Thời điểm gửi.</li>
                <li>Dấu hiệu đã đọc hoặc chưa đọc.</li>
              </ol>
            </li>
            <li>Điều hướng
              <ol type="i">
                <li>Trang trước và Trang sau khi có nhiều trang.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Thai phụ chọn một mục thông báo.</li>
        <li>Hệ thống đánh dấu mục đã đọc và mở nội dung liên quan khi có đích đi kèm.</li>
        <li>Để cập nhật hàng loạt, thai phụ chọn Đánh dấu tất cả đã đọc.</li>
        <li>Hệ thống cập nhật trạng thái và tải lại hộp thư.</li>
        <li>Để dọn hộp thư, thai phụ chọn Xóa tất cả.</li>
        <li>Hệ thống hiển thị hộp thoại xác nhận cho tất cả các trang.</li>
        <li>Thai phụ xác nhận xóa.</li>
        <li>Hệ thống tải lại hộp thư và số mục chưa đọc theo kết quả đã lưu.</li>
      </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>2a.</strong> Nếu lỗi lúc tải, màn hình thông báo để thai phụ thử lại.</p>
        <p><strong>9a.</strong> Nếu thai phụ chọn Hủy, các mục hiện có được giữ lại.</p>
      </td>
    </tr>
  </tbody>
</table>

**Nguồn dự án.** [NotificationInbox.tsx](../../../../../frontend/src/shared/components/notifications/NotificationInbox.tsx) · [inbox.service.ts](../../../../../services/apps/notification-service/src/inbox.service.ts)

### UC-34

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Tra cứu và cập nhật hồ sơ tại quầy</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Giúp lễ tân đối chiếu định danh người bệnh và bảo đảm hồ sơ dùng khi tiếp đón có thông tin hiện hành.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td><code>RECEPTIONIST</code> (lễ tân)</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Lễ tân đăng nhập vào bàn tiếp đón và có thông tin nhận diện người bệnh.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Lễ tân tìm được hồ sơ phù hợp và xem thông tin hành chính mới khi lưu thành công.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
      <ol>
        <li>Lễ tân mở chức năng tra cứu người bệnh tại bàn tiếp đón.</li>
        <li>Lễ tân nhập họ tên, số điện thoại hoặc thông tin căn cước đã biết.</li>
        <li>Hệ thống hiển thị hồ sơ phù hợp để lễ tân đối chiếu.</li>
        <li>Lễ tân chọn đúng người bệnh và mở biểu mẫu chỉnh sửa.</li>
        <li>Hệ thống hiển thị các trường có thể cập nhật.
          <ol type="a">
            <li>Thông tin người bệnh
              <ol type="i">
                <li>Họ và tên.</li>
                <li>Ngày sinh.</li>
                <li>Số điện thoại.</li>
                <li>Căn cước hoặc số định danh.</li>
                <li>Địa chỉ cư trú.</li>
              </ol>
            </li>
            <li>Thông tin liên hệ khẩn cấp khi cần cập nhật từ biểu mẫu
              <ol type="i">
                <li>Họ tên người thân.</li>
                <li>Mối quan hệ.</li>
                <li>Số điện thoại người thân.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Lễ tân sửa thông tin được người bệnh xác nhận rồi chọn lưu.</li>
        <li>Hệ thống kiểm tra quyền, dữ liệu nhập và hồ sơ hiện hành.</li>
        <li>Hệ thống lưu thông tin hợp lệ và cập nhật kết quả đang hiển thị.</li>
      </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>3a.</strong> Nếu không tìm thấy hồ sơ, lễ tân kiểm tra lại dữ liệu tra cứu.</p>
        <p><strong>7a.</strong> Nếu hồ sơ đã thay đổi hoặc dữ liệu nhập không hợp lệ, màn hình báo lỗi cho thao tác lưu.</p>
      </td>
    </tr>
  </tbody>
</table>

**Nguồn dự án.** [ReceptionistWorkspacePage.tsx](../../../../../frontend/src/modules/receptionist/pages/ReceptionistWorkspacePage.tsx) · [EditPatientModal.tsx](../../../../../frontend/src/modules/receptionist/components/EditPatientModal.tsx) · [receptionDesk.ts](../../../../../frontend/src/services/receptionDesk.ts) · [patients.controller.ts](../../../../../services/apps/patient-service/src/patients/patients.controller.ts)

### UC-35

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Nhận hoặc trả lại hồ sơ tiếp đón</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Ghi nhận người đang phụ trách hồ sơ và cho phép trả lại để lễ tân khác tiếp tục.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td><code>RECEPTIONIST</code> (lễ tân)</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Lễ tân đã đăng nhập và có hồ sơ xuất hiện trong danh sách công việc tiếp đón.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Hồ sơ có người chịu trách nhiệm xử lý hoặc được trả về danh sách có thể nhận.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
      <ol>
        <li>Lễ tân mở chuông công việc và xem danh sách Tiếp nhận cần xử lý.</li>
        <li>Hệ thống hiển thị trạng thái hồ sơ và các thao tác phù hợp với người đang phụ trách.
          <ol type="a">
            <li>Trạng thái và lựa chọn
              <ol type="i">
                <li>Hồ sơ chưa có người nhận có nút Nhận xử lý.</li>
                <li>Hồ sơ do lễ tân hiện tại phụ trách có Tiếp tục xử lý và Trả lại.</li>
                <li>Hồ sơ do người khác phụ trách có lựa chọn Xem trạng thái.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Lễ tân chọn Nhận xử lý trên một hồ sơ khả dụng.</li>
        <li>Hệ thống kiểm tra có thể nhận và ghi nhận người phụ trách.</li>
        <li>Lễ tân chọn Tiếp tục xử lý để mở hồ sơ.</li>
        <li>Khi cần trả việc, lễ tân chọn Trả lại trên hồ sơ do mình phụ trách.</li>
        <li>Hệ thống kiểm tra quyền, gỡ người phụ trách và trả hồ sơ về danh sách có thể nhận.</li>
      </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>4a.</strong> Nếu một lễ tân khác vừa nhận, hệ thống báo hồ sơ đã có người xử lý.</p>
        <p><strong>7a.</strong> Nếu hồ sơ đang có thao tác chưa kết thúc hoặc người dùng không đủ quyền, hệ thống từ chối trả lại.</p>
      </td>
    </tr>
  </tbody>
</table>

**Nguồn dự án.** [ReceptionCaseWork.tsx](../../../../../frontend/src/modules/receptionist/components/ReceptionCaseWork.tsx) · [reception-work.controller.ts](../../../../../services/apps/receptionist-service/src/admission/reception-work.controller.ts) · [reception-work.service.ts](../../../../../services/apps/receptionist-service/src/admission/reception-work.service.ts)

### UC-36

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Đưa lịch hẹn vào danh sách cần phân công lại bác sĩ</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Ghi nhận lịch cần được bố trí bác sĩ khác để bàn tiếp đón theo dõi.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td><code>RECEPTIONIST</code> (lễ tân)</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Lễ tân có quyền thao tác trên lịch hẹn đang ở trạng thái cho phép yêu cầu phân công lại.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Lịch được đánh dấu cần phân công lại và hiển thị ở trạng thái để bàn tiếp đón xử lý tiếp.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
      <ol>
        <li>Lễ tân tìm và mở chi tiết lịch hẹn.</li>
        <li>Hệ thống hiển thị thông tin lịch và nút Yêu cầu đổi bác sĩ khi lịch ở trạng thái phù hợp.</li>
        <li>Lễ tân chọn Yêu cầu đổi bác sĩ.</li>
        <li>Hệ thống mở hộp thoại Yêu cầu phân công lại bác sĩ.
          <ol type="a">
            <li>Dữ liệu yêu cầu
              <ol type="i">
                <li>Lý do cần đổi bác sĩ.</li>
                <li>Nút Tạo công việc chỉ bật khi lý do sau khi bỏ khoảng trắng có ít nhất ba ký tự.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Lễ tân nhập lý do và chọn Tạo công việc.</li>
        <li>Hệ thống kiểm tra quyền tiếp đón, người đang xử lý, trạng thái và phiên bản lịch.</li>
        <li>Hệ thống lưu yêu cầu, đánh dấu lịch cần phân công lại và làm mới chi tiết.</li>
        <li>Màn hình báo lịch đã được đưa vào danh sách cần phân công lại.</li>
      </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>6a.</strong> Nếu hồ sơ do người khác xử lý, đang có thao tác khác hoặc lịch vừa thay đổi, hệ thống báo lỗi và không đánh dấu lịch.</p>
      </td>
    </tr>
  </tbody>
</table>

**Nguồn dự án.** [ReceptionistWorkspacePage.tsx](../../../../../frontend/src/modules/receptionist/pages/ReceptionistWorkspacePage.tsx) · [AppointmentDrawer.tsx](../../../../../frontend/src/modules/receptionist/components/AppointmentDrawer.tsx) · [appointment.service.ts](../../../../../services/apps/appointment-service/src/appointments/appointment.service.ts)

### UC-37

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Xếp ca làm việc và điều chỉnh giờ khả dụng</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Thiết lập các khoảng thời gian làm việc có thể dùng để bố trí lịch khám.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td><code>CLINIC_MANAGER</code> (quản lý phòng khám)</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Quản lý đăng nhập vào khu vực xếp ca. Bác sĩ cần xếp ca đã có hồ sơ.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Ca làm hoặc khoảng giờ điều chỉnh được lưu và cập nhật trên lịch của bác sĩ.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
      <ol>
        <li>Quản lý phòng khám mở Lịch toàn phòng khám và chọn tuần cần xem.</li>
        <li>Hệ thống tải danh sách bác sĩ, ca hiện có và thông tin khả dụng.</li>
        <li>Quản lý mở Xếp ca bác sĩ và chọn bác sĩ.</li>
        <li>Hệ thống hiển thị các ca đang hiệu lực và biểu mẫu Tạo ca định kỳ. Quản lý có thể chọn Sửa với ca chưa bắt đầu.
          <ol type="a">
            <li>Khung thời gian
              <ol type="i">
                <li>Thứ trong tuần.</li>
                <li>Giờ bắt đầu và giờ kết thúc.</li>
                <li>Ngày bắt đầu và ngày kết thúc, nếu lịch có hạn.</li>
              </ol>
            </li>
            <li>Tổ chức ca
              <ol type="i">
                <li>Số phút mỗi lượt.</li>
                <li>Phòng, nếu muốn gán phòng.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Quản lý điền thông tin ca và chọn tạo hoặc lưu thay đổi.</li>
        <li>Hệ thống kiểm tra thời điểm, tình trạng ca và trùng lịch trước khi lưu.</li>
        <li>Nếu cần thay đổi riêng, quản lý mở Ca bổ sung / ngày nghỉ và chọn loại thay đổi.
          <ol type="a">
            <li>Dữ liệu điều chỉnh
              <ol type="i">
                <li>Thời điểm bắt đầu và kết thúc.</li>
                <li>Lý do khi đặt lịch nghỉ hoặc phòng khi thêm ca.</li>
                <li>Ghi chú tùy chọn.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Quản lý điền dữ liệu điều chỉnh và chọn Lưu thay đổi ca.</li>
        <li>Hệ thống lưu thay đổi hợp lệ và tải lại danh sách.</li>
        <li>Quản lý chọn ngày khám và dịch vụ ở mục kiểm tra giờ có thể đặt, rồi yêu cầu xem kết quả.</li>
        <li>Hệ thống hiển thị giờ còn đặt được và phòng tương ứng khi có.</li>
      </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>6a.</strong> Nếu ca định kỳ bị trùng hoặc thời điểm không hợp lệ, hệ thống báo và chưa lưu ca.</p>
        <p><strong>9a.</strong> Nếu giờ kết thúc của khoảng điều chỉnh không sau giờ bắt đầu, khoảng đó chưa được lưu.</p>
        <p><strong>11a.</strong> Nếu không còn giờ phù hợp, màn hình hiển thị trạng thái không có giờ khả dụng.</p>
      </td>
    </tr>
  </tbody>
</table>

**Nguồn dự án.** [ClinicManagerScheduleWorkspace.tsx](../../../../../frontend/src/modules/clinic-manager/components/ClinicManagerScheduleWorkspace.tsx) · [DoctorScheduling.tsx](../../../../../frontend/src/modules/clinic-manager/components/DoctorScheduling.tsx) · [doctor.controller.ts](../../../../../services/apps/doctor-service/src/doctors/doctor.controller.ts) · [doctor.service.ts](../../../../../services/apps/doctor-service/src/doctors/doctor.service.ts)

### UC-38

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Bác sĩ cập nhật hồ sơ chuyên môn của mình</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Cho bác sĩ chỉnh sửa nội dung giới thiệu, ngôn ngữ và ảnh hiển thị của mình.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td><code>DOCTOR</code> (bác sĩ)</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Bác sĩ đã đăng nhập và tài khoản có hồ sơ bác sĩ tương ứng.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Phần giới thiệu và ngôn ngữ được cập nhật nếu hợp lệ. Ảnh đại diện thay đổi khi thao tác ảnh hoàn tất.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
      <ol>
        <li>Bác sĩ mở Hồ sơ cá nhân trong không gian làm việc.</li>
        <li>Hệ thống tải hồ sơ và hiển thị phần chuyên môn.
          <ol type="a">
            <li>Thông tin hiện có
              <ol type="i">
                <li>Tên và ảnh đại diện.</li>
                <li>Số chứng chỉ hành nghề, hạng tư vấn và năm bắt đầu hành nghề.</li>
                <li>Phòng khám, chuyên khoa và dấu hiệu chuyên khoa chính nếu có.</li>
              </ol>
            </li>
            <li>Thông tin bác sĩ có thể tự sửa
              <ol type="i">
                <li>Phần giới thiệu chuyên môn.</li>
                <li>Ngôn ngữ sử dụng.</li>
                <li>Ảnh đại diện.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Bác sĩ mở phần chỉnh sửa và cập nhật giới thiệu hoặc danh sách ngôn ngữ.</li>
        <li>Nếu đổi ảnh, bác sĩ chọn ảnh mới hoặc chọn xóa ảnh hiện tại.</li>
        <li>Bác sĩ gửi thay đổi.</li>
        <li>Hệ thống kiểm tra quyền và dữ liệu, lưu nội dung rồi xử lý ảnh nếu có thay đổi.</li>
        <li>Hệ thống hiển thị hồ sơ đã cập nhật và thông báo kết quả.</li>
      </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>6a.</strong> Nếu ngôn ngữ bị trùng hoặc vượt giới hạn, dữ liệu cần được sửa trước khi lưu.</p>
        <p><strong>7a.</strong> Nếu chỉ phần cập nhật ảnh gặp lỗi, màn hình báo lỗi ảnh và nội dung đã lưu vẫn được giữ.</p>
      </td>
    </tr>
  </tbody>
</table>

**Nguồn dự án.** [DoctorProfileSchedule.tsx](../../../../../frontend/src/modules/doctor/components/DoctorProfileSchedule.tsx) · [doctor.ts](../../../../../frontend/src/services/doctor.ts) · [doctor.controller.ts](../../../../../services/apps/doctor-service/src/doctors/doctor.controller.ts)

### UC-39

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Bác sĩ xem lịch làm việc và lịch khám của mình</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Giúp bác sĩ phân biệt khoảng đang làm việc và khoảng đã có người đặt khám.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td><code>DOCTOR</code> (bác sĩ)</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Bác sĩ đã đăng nhập và tài khoản được gắn với hồ sơ bác sĩ.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Bác sĩ xem được ca làm và khung giờ đã có lịch khám trong phạm vi được tải.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
      <ol>
        <li>Bác sĩ mở Lịch làm việc trong không gian bác sĩ.</li>
        <li>Hệ thống hiển thị ngày bắt đầu và phạm vi Ngày hoặc Tuần.</li>
        <li>Bác sĩ chọn ngày bắt đầu và phạm vi muốn xem.</li>
        <li>Hệ thống tải ca làm, các điều chỉnh và thời gian bận trong phạm vi đã chọn.</li>
        <li>Màn hình hiển thị Lịch và thời gian bận.
          <ol type="a">
            <li>Dữ liệu từng khoảng
              <ol type="i">
                <li>Thời điểm bắt đầu và kết thúc.</li>
                <li>Nhãn Bận hoặc Khả dụng.</li>
                <li>Tên hoặc mã phòng khi có.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Bác sĩ đối chiếu lịch và có thể thay đổi ngày để xem kỳ khác.</li>
      </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>4a.</strong> Nếu tải không thành công, màn hình hiển thị lỗi và nút Thử lại.</p>
        <p><strong>5a.</strong> Nếu không có khoảng khả dụng, màn hình báo không có giờ trong phạm vi đã chọn.</p>
      </td>
    </tr>
  </tbody>
</table>

**Nguồn dự án.** [DoctorProfileSchedule.tsx](../../../../../frontend/src/modules/doctor/components/DoctorProfileSchedule.tsx) · [appointment.ts](../../../../../frontend/src/services/appointment.ts) · [appointment.controller.ts](../../../../../services/apps/appointment-service/src/appointments/appointment.controller.ts)

### UC-40

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Điều dưỡng xem tổng quan dữ liệu lâm sàng</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Cho điều dưỡng xem số mục được trả về ở từng nhóm dữ liệu lâm sàng trong không gian làm việc.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td><code>NURSE</code> (điều dưỡng)</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Điều dưỡng đăng nhập vào không gian điều dưỡng và có quyền đọc các nguồn dữ liệu cần tải.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Màn hình hiển thị số mục ca khám, đơn thuốc và kế hoạch điều trị nhận được.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
      <ol>
        <li>Điều dưỡng mở Tổng quan trong không gian làm việc.</li>
        <li>Hệ thống hiển thị trạng thái đang tải và kiểm tra dữ liệu tài khoản được phép đọc.</li>
        <li>Hệ thống lấy danh sách ở từng nhóm. Khi mọi nguồn tải thành công, màn hình đếm số mục được trả về.</li>
        <li>Hệ thống hiển thị các thẻ tổng quan.
          <ol type="a">
            <li>Số liệu hiển thị
              <ol type="i">
                <li>Số ca khám mà tài khoản nhận được.</li>
                <li>Số đơn thuốc liên quan.</li>
                <li>Số kế hoạch điều trị.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Điều dưỡng đối chiếu số liệu trên các thẻ.</li>
      </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>3a.</strong> Nếu nguồn không khả dụng, màn hình báo tính năng chưa khả dụng. Nếu tài khoản không có quyền, màn hình báo không thể xem dữ liệu.</p>
        <p><strong>3b.</strong> Nếu một nguồn tải lỗi, màn hình hiển thị lỗi thay cho phần tóm tắt và có thể cho phép thử lại.</p>
      </td>
    </tr>
  </tbody>
</table>

**Nguồn dự án.** [NurseWorkspacePage.tsx](../../../../../frontend/src/modules/nurse/pages/NurseWorkspacePage.tsx) · [clinical.ts](../../../../../frontend/src/services/clinical.ts) · [medical.service.ts](../../../../../services/apps/medical-record-service/src/medical/medical.service.ts) · [prescription.controller.ts](../../../../../services/apps/prescription-service/src/prescription.controller.ts) · [treatment.controller.ts](../../../../../services/apps/treatment-plan-service/src/treatment.controller.ts)

### UC-41

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Quản trị tài khoản người dùng</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Quản lý quyền truy cập thông qua vai trò và trạng thái tài khoản.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td><code>ADMIN</code> (quản trị viên)</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Quản trị viên đã đăng nhập và mở khu vực quản lý người dùng.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Danh sách phản ánh tài khoản được tạo, sửa, khóa, mở lại hoặc xóa sau khi thao tác thành công.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
      <ol>
        <li>Quản trị viên mở Quản lý người dùng.</li>
        <li>Hệ thống hiển thị danh sách và công cụ tìm kiếm.
          <ol type="a">
            <li>Bộ lọc
              <ol type="i">
                <li>Email.</li>
                <li>Vai trò.</li>
                <li>Trạng thái.</li>
              </ol>
            </li>
            <li>Thông tin theo tài khoản
              <ol type="i">
                <li>Người dùng, vai trò và trạng thái hiện hành.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Quản trị viên tìm một tài khoản, hoặc chọn tạo tài khoản mới.</li>
        <li>Hệ thống mở biểu mẫu tương ứng.
          <ol type="a">
            <li>Khi tạo
              <ol type="i">
                <li>Địa chỉ email.</li>
                <li>Mật khẩu và xác nhận mật khẩu.</li>
                <li>Vai trò.</li>
              </ol>
            </li>
            <li>Khi sửa
              <ol type="i">
                <li>Email và vai trò.</li>
                <li>Mật khẩu mới tùy chọn, kèm xác nhận khi chọn đổi.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Quản trị viên nhập hoặc chỉnh dữ liệu và chọn lưu.</li>
        <li>Hệ thống kiểm tra quyền, email, mật khẩu và vai trò, rồi lưu nếu hợp lệ.</li>
        <li>Để tạm khóa hoặc kích hoạt lại, quản trị viên chọn thao tác trên tài khoản và xác nhận. Nếu tạm khóa, quản trị viên nhập lý do.</li>
        <li>Hệ thống lưu trạng thái mới khi đủ điều kiện.</li>
        <li>Để xóa, quản trị viên chọn đúng tài khoản rồi xác nhận trong hộp thoại.</li>
        <li>Hệ thống thực hiện xóa khi được phép, thông báo kết quả và cập nhật danh sách.</li>
      </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>6a.</strong> Nếu email bị trùng hoặc dữ liệu không hợp lệ, hệ thống giữ bản hiện hành và báo lỗi.</p>
        <p><strong>8a.</strong> Nếu thiếu lý do tạm khóa hoặc tài khoản không thể đổi trạng thái, trang báo điều kiện chưa đáp ứng.</p>
        <p><strong>10a.</strong> Nếu không thể xóa, trang báo lỗi và tài khoản vẫn có trong danh sách.</p>
      </td>
    </tr>
  </tbody>
</table>

**Nguồn dự án.** [AdminUsersPage.tsx](../../../../../frontend/src/modules/admin/pages/AdminUsersPage.tsx) · [adminUsers.ts](../../../../../frontend/src/services/adminUsers.ts) · [admin-users.controller.ts](../../../../../services/apps/auth-service/src/admin-users/admin-users.controller.ts)

### UC-42

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Quản trị hồ sơ bác sĩ</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Duy trì thông tin chuyên môn, tài khoản liên kết và trạng thái hoạt động của bác sĩ.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td><code>ADMIN</code> (quản trị viên)</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Quản trị viên đã đăng nhập và có thông tin cần thiết về bác sĩ, chuyên khoa hoặc hạng khám.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Hồ sơ bác sĩ và tài khoản liên kết phản ánh những thay đổi đã lưu thành công.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
      <ol>
        <li>Quản trị viên mở Quản lý bác sĩ.</li>
        <li>Hệ thống hiển thị danh sách và các bộ lọc theo tên hoặc số chứng chỉ, chuyên khoa và trạng thái.</li>
        <li>Quản trị viên chọn thêm bác sĩ hoặc mở hồ sơ để chỉnh sửa.</li>
        <li>Hệ thống hiển thị biểu mẫu thích hợp.
          <ol type="a">
            <li>Nhận diện và thông tin đăng nhập
              <ol type="i">
                <li>Họ và tên.</li>
                <li>Học hàm hoặc học vị.</li>
                <li>Email đăng nhập.</li>
                <li>Mật khẩu khi tạo tài khoản bác sĩ.</li>
                <li>Ảnh đại diện khi được chọn.</li>
              </ol>
            </li>
            <li>Thông tin chuyên môn
              <ol type="i">
                <li>Số chứng chỉ hành nghề.</li>
                <li>Hạng tư vấn.</li>
                <li>Chuyên khoa chính.</li>
                <li>Năm bắt đầu hành nghề.</li>
                <li>Tiểu sử hoặc quá trình công tác.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Quản trị viên nhập dữ liệu và xác nhận lưu.</li>
        <li>Khi tạo mới, hệ thống tạo tài khoản rồi liên kết hồ sơ bác sĩ. Khi chỉnh sửa, hệ thống lưu dữ liệu của hồ sơ hiện có.</li>
        <li>Hệ thống xử lý ảnh nếu có thay đổi và cập nhật danh sách.</li>
        <li>Quản trị viên mở chi tiết để kiểm tra dữ liệu đã lưu.</li>
        <li>Khi cần, quản trị viên chọn kích hoạt, tạm khóa hoặc xóa và xác nhận theo biểu mẫu.</li>
        <li>Hệ thống thực hiện thay đổi được phép và thông báo kết quả.</li>
      </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>6a.</strong> Nếu tài khoản đã tạo nhưng hồ sơ bác sĩ không lưu được, giao diện thử thu hồi tài khoản vừa tạo và báo lỗi.</p>
        <p><strong>7a.</strong> Nếu ảnh chưa lưu được sau khi hồ sơ được ghi, giao diện thông báo riêng về ảnh.</p>
        <p><strong>10a.</strong> Nếu thiếu lý do tạm khóa hoặc thao tác trạng thái hoặc xóa bị từ chối, giao diện hiển thị lý do.</p>
      </td>
    </tr>
  </tbody>
</table>

**Nguồn dự án.** [AdminDoctorsPage.tsx](../../../../../frontend/src/modules/admin/pages/AdminDoctorsPage.tsx) · [adminDoctors.ts](../../../../../frontend/src/services/adminDoctors.ts) · [doctor.controller.ts](../../../../../services/apps/doctor-service/src/doctors/doctor.controller.ts) · [admin-users.controller.ts](../../../../../services/apps/auth-service/src/admin-users/admin-users.controller.ts)

### UC-43

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Quản trị danh mục chuyên khoa</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Duy trì các chuyên khoa dùng để phân loại bác sĩ và dịch vụ khám.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td><code>ADMIN</code> (quản trị viên)</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Quản trị viên đã đăng nhập và mở danh mục chuyên khoa.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Danh mục phản ánh thông tin hoặc trạng thái chuyên khoa đã lưu.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
      <ol>
        <li>Quản trị viên mở Quản lý chuyên khoa.</li>
        <li>Hệ thống hiển thị danh sách, ô tìm theo tên hoặc mã và bộ lọc trạng thái.</li>
        <li>Quản trị viên chọn thêm mới hoặc chỉnh sửa một chuyên khoa.</li>
        <li>Hệ thống hiển thị biểu mẫu.
          <ol type="a">
            <li>Thông tin khi tạo
              <ol type="i">
                <li>Mã chuyên khoa viết hoa, không dấu.</li>
                <li>Tên chuyên khoa.</li>
                <li>Mô tả phạm vi chuyên môn, nếu có.</li>
              </ol>
            </li>
            <li>Thông tin khi sửa
              <ol type="i">
                <li>Tên và mô tả chuyên khoa.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Quản trị viên nhập dữ liệu và chọn lưu.</li>
        <li>Hệ thống kiểm tra và ghi thông tin hợp lệ. Chuyên khoa mới ở trạng thái chưa hoạt động.</li>
        <li>Quản trị viên mở chi tiết chuyên khoa.</li>
        <li>Hệ thống hiển thị thông tin chuyên khoa và các bác sĩ phụ trách khi có.
          <ol type="a">
            <li>Bác sĩ phụ trách
              <ol type="i">
                <li>Tên bác sĩ.</li>
                <li>Số chứng chỉ hành nghề.</li>
                <li>Trạng thái.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Khi cần, quản trị viên chọn kích hoạt, tạm khóa hoặc xóa và xác nhận.</li>
        <li>Hệ thống kiểm tra điều kiện theo thao tác và cập nhật danh sách sau khi xử lý.</li>
      </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>6a.</strong> Nếu dữ liệu chuyên khoa không hợp lệ hoặc không lưu được, trang báo lỗi.</p>
        <p><strong>10a.</strong> Nếu chuyên khoa còn được sử dụng và không được phép tạm khóa hoặc xóa, màn hình hiển thị lý do.</p>
      </td>
    </tr>
  </tbody>
</table>

**Nguồn dự án.** [AdminSpecialtiesPage.tsx](../../../../../frontend/src/modules/admin/pages/AdminSpecialtiesPage.tsx) · [adminDoctors.ts](../../../../../frontend/src/services/adminDoctors.ts) · [doctor.controller.ts](../../../../../services/apps/doctor-service/src/doctors/doctor.controller.ts)

### UC-44

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Quản trị hồ sơ hành chính của người bệnh</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Cập nhật thông tin hành chính, liên hệ khẩn cấp và trạng thái tài khoản gắn với hồ sơ người bệnh.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td><code>ADMIN</code> (quản trị viên)</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Quản trị viên đã đăng nhập và có quyền truy cập khu vực bệnh nhân.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Hồ sơ, liên hệ khẩn cấp hoặc trạng thái tài khoản liên kết phản ánh thay đổi đã lưu thành công.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
      <ol>
        <li>Quản trị viên mở Quản lý bệnh nhân.</li>
        <li>Hệ thống hiển thị danh sách và ô tra cứu theo họ tên, số điện thoại hoặc căn cước.</li>
        <li>Quản trị viên tìm và mở hồ sơ hoặc chọn tạo hồ sơ mới.</li>
        <li>Hệ thống hiển thị chi tiết hoặc biểu mẫu tương ứng.
          <ol type="a">
            <li>Dữ liệu hành chính
              <ol type="i">
                <li>Họ tên.</li>
                <li>Ngày sinh.</li>
                <li>Số điện thoại.</li>
                <li>Căn cước hoặc số định danh.</li>
                <li>Địa chỉ cư trú.</li>
              </ol>
            </li>
            <li>Thông tin bổ sung ở màn hình chi tiết
              <ol type="i">
                <li>Mã bệnh nhân.</li>
                <li>Email đăng nhập nếu có.</li>
                <li>Trạng thái.</li>
                <li>Phiên bản hồ sơ.</li>
                <li>Ngày tạo.</li>
                <li>Thời điểm cập nhật lần cuối.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Quản trị viên nhập hoặc sửa thông tin và chọn lưu.</li>
        <li>Hệ thống kiểm tra dữ liệu, tạo hồ sơ mới chưa liên kết tài khoản hoặc cập nhật hồ sơ hiện hành.</li>
        <li>Quản trị viên mở vùng liên hệ khẩn cấp trong hồ sơ để thêm, sửa, xóa hoặc sắp xếp lại.
          <ol type="a">
            <li>Dữ liệu từng liên hệ
              <ol type="i">
                <li>Họ tên.</li>
                <li>Mối quan hệ.</li>
                <li>Số điện thoại.</li>
                <li>Thứ tự ưu tiên hiển thị.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Hệ thống lưu thay đổi và cập nhật danh sách liên hệ.</li>
        <li>Nếu có tài khoản liên kết, quản trị viên có thể chọn kích hoạt hoặc tạm khóa. Khi tạm khóa, quản trị viên nhập lý do.</li>
        <li>Hệ thống ghi nhận kết quả và tải lại chi tiết.</li>
      </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>6a.</strong> Nếu hồ sơ vừa thay đổi hoặc dữ liệu không hợp lệ, hệ thống từ chối lưu.</p>
        <p><strong>8a.</strong> Nếu thao tác với liên hệ thất bại, màn hình báo lỗi để quản trị viên kiểm tra.</p>
        <p><strong>10a.</strong> Nếu chưa có tài khoản liên kết hoặc thiếu lý do tạm khóa, trang yêu cầu cung cấp thông tin tương ứng.</p>
      </td>
    </tr>
  </tbody>
</table>

**Nguồn dự án.** [AdminPatientsPage.tsx](../../../../../frontend/src/modules/admin/pages/AdminPatientsPage.tsx) · [adminPatients.ts](../../../../../frontend/src/services/adminPatients.ts) · [patients.controller.ts](../../../../../services/apps/patient-service/src/patients/patients.controller.ts)

### UC-45

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Quản trị danh mục dịch vụ khám</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Duy trì thông tin và phân loại của các dịch vụ khám được cấu hình trong hệ thống.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td><code>ADMIN</code> (quản trị viên) trong giao diện quản trị</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Quản trị viên đã đăng nhập và mở trang Dịch vụ &amp; giá.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Dịch vụ, danh mục hoặc thẻ có thông tin và trạng thái đã cập nhật.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
      <ol>
        <li>Quản trị viên mở Dịch vụ và giá.</li>
        <li>Hệ thống hiển thị các danh sách dịch vụ, nhóm danh mục và thẻ phân loại.</li>
        <li>Quản trị viên chọn danh sách cần quản lý rồi chọn thêm mới hoặc chỉnh sửa một mục.</li>
        <li>Hệ thống hiển thị biểu mẫu theo loại mục.
          <ol type="a">
            <li>Với dịch vụ
              <ol type="i">
                <li>Mã dịch vụ.</li>
                <li>Tên dịch vụ.</li>
                <li>Loại hình dịch vụ.</li>
                <li>Nhóm, chuyên khoa liên kết và thẻ phân loại theo biểu mẫu.</li>
                <li>Tóm tắt giới thiệu, quy trình và mô tả.</li>
                <li>Chính sách phụ thu theo hạng.</li>
              </ol>
            </li>
            <li>Với nhóm danh mục hoặc thẻ
              <ol type="i">
                <li>Mã và tên.</li>
                <li>Đường dẫn định danh, thứ tự hiển thị và mô tả.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Quản trị viên nhập thông tin rồi xác nhận lưu.</li>
        <li>Hệ thống kiểm tra dữ liệu và ghi mục hợp lệ.</li>
        <li>Quản trị viên kiểm tra mục đã lưu. Khi cần, quản trị viên chọn kích hoạt, tạm khóa hoặc xóa.</li>
        <li>Hệ thống kiểm tra điều kiện và áp dụng thao tác được phép.</li>
        <li>Màn hình thông báo kết quả và tải lại danh sách tương ứng.</li>
      </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>6a.</strong> Nếu thiếu dữ liệu bắt buộc hoặc dữ liệu không hợp lệ, màn hình báo để sửa.</p>
        <p><strong>8a.</strong> Nếu mục không đủ điều kiện đổi trạng thái hoặc xóa, giao diện báo lỗi và giữ lại dữ liệu hiện hành.</p>
      </td>
    </tr>
  </tbody>
</table>

**Nguồn dự án.** [AdminServicesPage.tsx](../../../../../frontend/src/modules/admin/pages/AdminServicesPage.tsx) · [adminCatalog.ts](../../../../../frontend/src/services/adminCatalog.ts) · [catalog-admin.controller.ts](../../../../../services/apps/service-catalog-service/src/catalog/catalog-admin.controller.ts) · [catalog.service.ts](../../../../../services/apps/service-catalog-service/src/catalog/catalog.service.ts)

### UC-46

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Lập lịch áp dụng giá khám và phụ thu theo hạng</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Ấn định số tiền và thời điểm áp dụng cho giá khám hoặc khoản phụ thu theo hạng bác sĩ.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td><code>ADMIN</code> (quản trị viên) trong giao diện quản trị</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Dịch vụ hoặc hạng bác sĩ để cấu hình giá đã có trong danh mục.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Giá cơ bản hoặc phụ thu được lưu với khoảng hiệu lực và xuất hiện trong lịch sử cấu hình.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
      <ol>
        <li>Quản trị viên mở Dịch vụ và giá, rồi chọn dịch vụ cần đặt giá hoặc hạng bác sĩ cần đặt phụ thu.</li>
        <li>Hệ thống hiển thị giá hoặc phụ thu hiện có và lựa chọn thêm mức mới.</li>
        <li>Quản trị viên chọn thiết lập giá hoặc phụ thu mới.</li>
        <li>Hệ thống hiển thị biểu mẫu phù hợp.
          <ol type="a">
            <li>Giá dịch vụ
              <ol type="i">
                <li>Số tiền viện phí mới tính bằng đồng Việt Nam.</li>
                <li>Trạng thái giá.</li>
              </ol>
            </li>
            <li>Phụ thu theo hạng
              <ol type="i">
                <li>Hạng chuyên môn bác sĩ.</li>
                <li>Số tiền phụ thu mới và trạng thái áp dụng.</li>
              </ol>
            </li>
            <li>Hiệu lực
              <ol type="i">
                <li>Thời điểm bắt đầu.</li>
                <li>Thời điểm kết thúc, có thể để trống nếu áp dụng vô thời hạn.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Quản trị viên nhập số tiền, trạng thái và thời điểm rồi xác nhận.</li>
        <li>Hệ thống kiểm tra dữ liệu và đối chiếu với các khoảng hiệu lực hiện có.</li>
        <li>Hệ thống lưu mức mới và hiển thị lịch áp dụng.</li>
        <li>Nếu cần bỏ mức đã lập lịch, quản trị viên chọn hủy và xác nhận.</li>
        <li>Hệ thống kiểm tra quyền hủy rồi cập nhật trạng thái nếu đủ điều kiện.</li>
      </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>6a.</strong> Nếu thời điểm kết thúc không sau thời điểm bắt đầu hoặc trùng khoảng giá đã có, hệ thống từ chối lưu.</p>
        <p><strong>9a.</strong> Nếu mức giá hoặc phụ thu không thể hủy, màn hình báo lỗi và giữ trạng thái hiện hành.</p>
      </td>
    </tr>
  </tbody>
</table>

**Nguồn dự án.** [AdminServicesPage.tsx](../../../../../frontend/src/modules/admin/pages/AdminServicesPage.tsx) · [adminCatalog.ts](../../../../../frontend/src/services/adminCatalog.ts) · [catalog.service.ts](../../../../../services/apps/service-catalog-service/src/catalog/catalog.service.ts)

### UC-47

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Theo dõi tình trạng các dịch vụ của hệ thống</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Giúp quản trị viên theo dõi trạng thái hoạt động của các dịch vụ trong hệ thống.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td><code>ADMIN</code> (quản trị viên)</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Quản trị viên đã đăng nhập vào khu vực giám sát.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Màn hình hiển thị trạng thái dịch vụ lấy được và thông báo riêng về phần dữ liệu sao lưu nếu truy xuất thất bại.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
      <ol>
        <li>Quản trị viên mở Giám sát dịch vụ và Sao lưu.</li>
        <li>Hệ thống hiển thị trạng thái tải và đọc kết quả kiểm tra dịch vụ.</li>
        <li>Hệ thống hiển thị tổng quan và các thẻ dịch vụ có phản hồi.
          <ol type="a">
            <li>Tổng quan
              <ol type="i">
                <li>Trạng thái chung và thời điểm kiểm tra gần nhất.</li>
                <li>Số dịch vụ được kiểm tra.</li>
                <li>Số dịch vụ hoạt động, suy giảm hoặc ngừng hoạt động.</li>
              </ol>
            </li>
            <li>Dữ liệu theo dịch vụ
              <ol type="i">
                <li>Tên và trạng thái.</li>
                <li>Nhóm và dữ liệu phản hồi được màn hình cung cấp.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Quản trị viên chọn tất cả hoặc lọc theo nhóm dịch vụ muốn kiểm tra.</li>
        <li>Màn hình cập nhật các thẻ tương ứng với nhóm đã chọn.</li>
        <li>Quản trị viên chọn làm mới khi cần đo lại tình trạng.</li>
        <li>Hệ thống cập nhật thời điểm và trạng thái khi nhận được dữ liệu mới.</li>
      </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>2a.</strong> Nếu không tải được dữ liệu giám sát, màn hình báo lỗi cho phép kiểm tra lại.</p>
        <p><strong>2b.</strong> Nếu nguồn giám sát sao lưu chưa được cấu hình, trang báo trạng thái của phần sao lưu. Dữ liệu giám sát dịch vụ đã tải vẫn có thể xem.</p>
      </td>
    </tr>
  </tbody>
</table>

**Nguồn dự án.** [AdminSystemHealthPage.tsx](../../../../../frontend/src/modules/admin/pages/AdminSystemHealthPage.tsx) · [adminAuditHealth.ts](../../../../../frontend/src/services/adminAuditHealth.ts) · [audit.controller.ts](../../../../../services/apps/audit-log-service/src/audit.controller.ts)

### UC-48

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Đổi mật khẩu khi biết mật khẩu hiện tại</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Cho người dùng đang đăng nhập thay mật khẩu của chính mình.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td>Người dùng đã đăng nhập</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Tài khoản đang hoạt động và người dùng biết mật khẩu hiện tại.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Mật khẩu mới có hiệu lực và các phiên làm mới của tài khoản bị thu hồi.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
      <ol>
        <li>Người dùng đang đăng nhập cung cấp thông tin đổi mật khẩu của tài khoản mình.
          <ol type="a">
            <li>Dữ liệu đầu vào
              <ol type="i">
                <li>Mật khẩu hiện tại.</li>
                <li>Mật khẩu mới.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Hệ thống kiểm tra phiên và tài khoản còn hoạt động.</li>
        <li>Hệ thống đối chiếu mật khẩu hiện tại với thông tin xác thực đã lưu.</li>
        <li>Hệ thống kiểm tra mật khẩu mới đạt yêu cầu và khác mật khẩu hiện tại.</li>
        <li>Hệ thống lưu mật khẩu mới, hủy các yêu cầu đặt lại còn hiệu lực và thu hồi các phiên làm mới đã cấp.</li>
        <li>Hệ thống trả kết quả đổi mật khẩu.</li>
      </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>3a.</strong> Nếu mật khẩu hiện tại sai, hệ thống từ chối thay đổi.</p>
        <p><strong>4a.</strong> Nếu mật khẩu mới không hợp lệ hoặc trùng mật khẩu hiện tại, hệ thống yêu cầu chọn mật khẩu khác.</p>
      </td>
    </tr>
  </tbody>
</table>

**Điểm vào đã đối chiếu.** API nghiệp vụ.

**Nguồn dự án.** [password-management.controller.ts](../../../../../services/apps/auth-service/src/password-management/password-management.controller.ts) · [password-management.service.ts](../../../../../services/apps/auth-service/src/password-management/password-management.service.ts) · [password-management.repository.ts](../../../../../services/apps/auth-service/src/password-management/password-management.repository.ts)

### UC-49

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Mở và phân công cuộc tư vấn theo lịch khám</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Tạo cuộc tư vấn gắn với một lịch hẹn và xác định bác sĩ chịu trách nhiệm.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td><code>PATIENT</code>, <code>RECEPTIONIST</code>, <code>ADMIN</code> khi mở. <code>RECEPTIONIST</code> hoặc <code>ADMIN</code> khi phân công.</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Có lịch hẹn hợp lệ thuộc đúng người bệnh và tác nhân có quyền thực hiện bước tương ứng.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Cuộc tư vấn gắn với người bệnh và lịch hẹn. Bác sĩ phụ trách được ghi nhận khi phân công thành công.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
      <ol>
        <li>Thai phụ, lễ tân hoặc quản trị viên cung cấp thông tin mở cuộc tư vấn.
          <ol type="a">
            <li>Bệnh nhân và lịch cần tư vấn
              <ol type="i">
                <li>Người bệnh và lịch hẹn tương ứng.</li>
              </ol>
            </li>
            <li>Nội dung ban đầu
              <ol type="i">
                <li>Chủ đề nếu có, mặc định Hỏi đáp thai kỳ.</li>
                <li>Tin nhắn mở đầu bắt buộc.</li>
                <li>Bác sĩ dự kiến phụ trách, nếu đã có.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Hệ thống kiểm tra quyền đối với người bệnh và xác nhận lịch thuộc người bệnh đó.</li>
        <li>Hệ thống kiểm tra tin nhắn mở đầu và điều kiện của bác sĩ nếu người yêu cầu đã chỉ định.</li>
        <li>Hệ thống tạo cuộc tư vấn, lưu tin đầu tiên và ghi nhận đã phân công nếu có bác sĩ hợp lệ ngay từ đầu.</li>
        <li>Khi cần phân công sau, lễ tân hoặc quản trị viên cung cấp cuộc tư vấn và bác sĩ muốn giao.</li>
        <li>Hệ thống kiểm tra quyền phân công, bác sĩ và tình trạng cuộc tư vấn.</li>
        <li>Hệ thống ghi nhận bác sĩ phụ trách và trả trạng thái mới của cuộc tư vấn.</li>
      </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>2a.</strong> Nếu thiếu lịch hoặc lịch không thuộc đúng người bệnh, hệ thống từ chối mở cuộc tư vấn.</p>
        <p><strong>3a.</strong> Nếu thiếu tin mở đầu, nội dung vượt giới hạn hoặc bác sĩ không đủ điều kiện, hệ thống chưa tạo cuộc tư vấn.</p>
        <p><strong>6a.</strong> Nếu cuộc tư vấn đã đóng hoặc không còn đủ điều kiện phân công, hệ thống giữ bản hiện hành.</p>
      </td>
    </tr>
  </tbody>
</table>

**Điểm vào đã đối chiếu.** API nghiệp vụ.

**Nguồn dự án.** [consultation.controller.ts](../../../../../services/apps/consultation-service/src/consultation.controller.ts) · [consultation.service.ts](../../../../../services/apps/consultation-service/src/consultation.service.ts)

### UC-50

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Tra cứu dữ liệu vận hành trong khu vực quản trị</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Cho quản trị viên xem các bản ghi vận hành từ từng danh sách trong khu vực quản trị.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td>Quản trị viên (<code>ADMIN</code>)</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Quản trị viên đã đăng nhập vào khu vực quản trị.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Quản trị viên xem được danh sách hoặc chi tiết của dữ liệu được phép truy cập.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
      <ol>
        <li>Quản trị viên mở mục vận hành cần kiểm tra trong khu vực quản trị.</li>
        <li>Hệ thống xác định nhóm dữ liệu, kiểm tra quyền và tải danh sách.</li>
        <li>Màn hình hiển thị các cột của danh sách tương ứng.
          <ol type="a">
            <li>Lịch hẹn
              <ol type="i">
                <li>Mã lịch, giờ bắt đầu và kết thúc.</li>
                <li>Trạng thái, mã bác sĩ được phân công và hạng bác sĩ.</li>
                <li>Số tiền tạm tính nếu có.</li>
              </ol>
            </li>
            <li>Hóa đơn
              <ol type="i">
                <li>Số và loại hóa đơn.</li>
                <li>Trạng thái, tổng tiền, số còn nợ và hạn thanh toán.</li>
              </ol>
            </li>
            <li>Hàng đợi
              <ol type="i">
                <li>Tên hoặc mã công đoạn và các thông tin có trong bản ghi công đoạn.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Quản trị viên nhập từ khóa để lọc trong dữ liệu đã tải hoặc chuyển trang.</li>
        <li>Màn hình cập nhật các bản ghi phù hợp.</li>
        <li>Quản trị viên chọn một bản ghi.</li>
        <li>Hệ thống mở ngăn chi tiết và liệt kê các thuộc tính có trong bản ghi đã chọn.</li>
        <li>Quản trị viên đóng chi tiết và chọn Làm mới khi cần lấy dữ liệu mới.</li>
      </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>2a.</strong> Nếu tài khoản thiếu quyền hoặc nguồn chưa khả dụng, màn hình thông báo tình trạng tương ứng.</p>
        <p><strong>2b.</strong> Nếu đọc danh sách thất bại, màn hình báo lỗi và cho phép thử lại.</p>
        <p><strong>5a.</strong> Nếu không có mục khớp với từ khóa, bảng hiển thị trạng thái trống.</p>
      </td>
    </tr>
  </tbody>
</table>

**Nguồn dự án.** [AdminWorkspacePage.tsx](../../../../../frontend/src/modules/admin/AdminWorkspacePage.tsx) · [resources.tsx](../../../../../frontend/src/modules/admin/resources.tsx) · [ResourcePage.tsx](../../../../../frontend/src/modules/admin/pages/ResourcePage.tsx) · [DataTable.tsx](../../../../../frontend/src/modules/admin/components/DataTable.tsx) · [appointment.controller.ts](../../../../../services/apps/appointment-service/src/appointments/appointment.controller.ts) · [queue.controller.ts](../../../../../services/apps/queue-service/src/queue/queue.controller.ts) · [billing.controller.ts](../../../../../services/apps/billing-service/src/billing/billing.controller.ts)

### UC-51

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Quản lý liên hệ khẩn cấp của thai phụ</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Duy trì thông tin và thứ tự những người có thể được liên lạc khi cần.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td>Thai phụ (<code>PATIENT</code>)</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Thai phụ đã đăng nhập và đã có hồ sơ hành chính.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Danh sách liên hệ phản ánh nội dung và thứ tự ưu tiên mới. Người đầu tiên được hiển thị là liên hệ chính.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
      <ol>
        <li>Thai phụ mở Hồ sơ cá nhân và xem Người liên hệ khẩn cấp.</li>
        <li>Hệ thống hiển thị danh sách hiện có.
          <ol type="a">
            <li>Thông tin từng người
              <ol type="i">
                <li>Họ tên.</li>
                <li>Mối quan hệ.</li>
                <li>Số điện thoại.</li>
                <li>Thứ tự ưu tiên và dấu hiệu liên hệ chính.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Thai phụ chọn thêm mới hoặc sửa một liên hệ.</li>
        <li>Hệ thống hiển thị biểu mẫu để nhập họ tên, quan hệ và số điện thoại.</li>
        <li>Thai phụ nhập thông tin và chọn lưu.</li>
        <li>Hệ thống kiểm tra dữ liệu, ghi thay đổi và cập nhật danh sách.</li>
        <li>Nếu cần đổi thứ tự, thai phụ dùng nút tăng hoặc giảm ưu tiên trên liên hệ.</li>
        <li>Hệ thống lưu thứ tự mới và hiển thị người đứng đầu là liên hệ chính.</li>
        <li>Nếu cần xóa, thai phụ chọn xóa và xác nhận đúng tên người muốn gỡ.</li>
        <li>Hệ thống xóa liên hệ, cập nhật thứ tự và hiển thị danh sách sau thao tác.</li>
      </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>6a.</strong> Nếu thông tin thiếu hoặc không hợp lệ, màn hình chỉ ra trường cần sửa.</p>
        <p><strong>8a.</strong> Nếu không lưu được thứ tự mới, màn hình thông báo lỗi.</p>
        <p><strong>9a.</strong> Nếu thai phụ hủy xác nhận, hệ thống giữ lại liên hệ.</p>
        <p><strong>10a.</strong> Nếu xóa thất bại, màn hình thông báo lỗi và liên hệ vẫn còn.</p>
      </td>
    </tr>
  </tbody>
</table>

**Nguồn dự án.** [PatientProfilePage.tsx](../../../../../frontend/src/modules/patient/pages/PatientProfilePage.tsx) · [patients.controller.ts](../../../../../services/apps/patient-service/src/patients/patients.controller.ts) · [patients.service.ts](../../../../../services/apps/patient-service/src/patients/patients.service.ts)

### UC-52

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Cập nhật ảnh đại diện lễ tân</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Cho lễ tân thay hoặc gỡ ảnh hiển thị trên bàn tiếp đón.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td>Lễ tân (<code>RECEPTIONIST</code>)</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Lễ tân đã đăng nhập vào bàn tiếp đón.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Ảnh mới xuất hiện trên giao diện bàn tiếp đón hoặc ảnh hiện tại được gỡ sau khi hệ thống lưu thành công.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
      <ol>
        <li>Lễ tân mở bàn tiếp đón và chọn Ảnh đại diện.</li>
        <li>Hệ thống mở hộp thoại ảnh đại diện lễ tân.
          <ol type="a">
            <li>Thông tin và lựa chọn
              <ol type="i">
                <li>Ảnh hiện tại khi đã có.</li>
                <li>Lựa chọn tệp ảnh để thay ảnh.</li>
                <li>Thao tác gỡ ảnh khi đã có ảnh.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Lễ tân chọn tệp, điều chỉnh vùng ảnh và xác nhận phần muốn dùng. Nếu muốn gỡ ảnh, lễ tân chọn xóa.</li>
        <li>Hệ thống lưu ảnh đã chọn hoặc gỡ ảnh của đúng tài khoản đang đăng nhập.</li>
        <li>Hệ thống tải lại ảnh cho bàn tiếp đón và thông báo kết quả.</li>
      </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>4a.</strong> Nếu không thể lưu hoặc gỡ ảnh, màn hình báo lỗi cho thao tác vừa chọn.</p>
      </td>
    </tr>
  </tbody>
</table>

**Nguồn dự án.** [ReceptionistWorkspacePage.tsx](../../../../../frontend/src/modules/receptionist/pages/ReceptionistWorkspacePage.tsx) · [receptionists.controller.ts](../../../../../services/apps/receptionist-service/src/receptionists/receptionists.controller.ts)

### UC-53

<table>
  <thead>
    <tr><th scope="col">Nội dung</th><th scope="col">Đặc tả</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row" align="left" valign="top">Tên trường hợp</th><td>Bác sĩ ghi nhận thu viện phí cận lâm sàng tại phòng khám</td></tr>
    <tr><th scope="row" align="left" valign="top">Mô tả</th><td>Ghi nhận khoản thanh toán cho các dịch vụ phát sinh trong ca khám ngay tại phòng khám.</td></tr>
    <tr><th scope="row" align="left" valign="top">Tác nhân</th><td>Bác sĩ (<code>DOCTOR</code>) được phân công vào ca khám</td></tr>
    <tr><th scope="row" align="left" valign="top">Điều kiện tiên quyết</th><td>Ca khám có chỉ định phát sinh phí và bác sĩ có quyền xử lý hóa đơn bổ sung của ca.</td></tr>
    <tr><th scope="row" align="left" valign="top">Kết quả sau</th><td>Khoản thu tiền mặt được ghi nhận. Khoản chuyển khoản đã khai báo được chuyển sang chờ lễ tân xác minh.</td></tr>
    <tr>
      <th scope="row" align="left" valign="top">Luồng sự kiện chính</th>
      <td>
      <ol>
        <li>Bác sĩ mở phần chỉ định cận lâm sàng trong ca được phân công.</li>
        <li>Hệ thống tải các chỉ định và hóa đơn viện phí phát sinh.</li>
        <li>Bác sĩ chọn thu tại phòng khám.</li>
        <li>Hệ thống mở hộp thoại thu tiền.
          <ol type="a">
            <li>Thông tin đối chiếu
              <ol type="i">
                <li>Tổng viện phí phát sinh.</li>
                <li>Số đã thu trước đó.</li>
                <li>Số tiền còn phải thu.</li>
              </ol>
            </li>
            <li>Phương thức trên biểu mẫu
              <ol type="i">
                <li>Tiền mặt tại phòng khám.</li>
                <li>Chuyển khoản.</li>
              </ol>
            </li>
          </ol>
        </li>
        <li>Bác sĩ đối chiếu số tiền, chọn hình thức và xác nhận khoản thu.</li>
        <li>Hệ thống kiểm tra quyền, hóa đơn hiện hành và số tiền còn lại.</li>
        <li>Hệ thống ghi khoản tiền mặt hoặc ghi khoản chuyển vào diện chờ lễ tân xác minh.</li>
        <li>Màn hình hiển thị kết quả và tải lại viện phí cùng các chỉ định.</li>
        <li>Hệ thống gửi thông tin để bàn tiếp đón theo dõi thay đổi.</li>
      </ol>
      </td>
    </tr>
    <tr>
      <th scope="row" align="left" valign="top">Ngoại lệ</th>
      <td>
        <p><strong>4a.</strong> Nếu không tìm thấy hóa đơn phát sinh, màn hình báo chưa thể ghi khoản thu.</p>
        <p><strong>6a.</strong> Nếu hóa đơn vừa thay đổi hoặc bác sĩ không có quyền, hệ thống báo lỗi và chưa ghi thêm thanh toán.</p>
      </td>
    </tr>
  </tbody>
</table>

**Nguồn dự án.** [DoctorClinicalServiceOrders.tsx](../../../../../frontend/src/modules/doctor/components/DoctorClinicalServiceOrders.tsx) · [billing.controller.ts](../../../../../services/apps/billing-service/src/billing/billing.controller.ts) · [billing.service.ts](../../../../../services/apps/billing-service/src/billing/billing.service.ts) · [billing-access.service.ts](../../../../../services/apps/billing-service/src/billing/billing-access.service.ts)
