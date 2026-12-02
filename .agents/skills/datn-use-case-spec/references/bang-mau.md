# Mẫu bảng đặc tả hai cột

Dùng bố cục hai cột của mục 4.2.2 trong Báo cáo DATN. Tách thao tác và phản hồi thành từng bước đánh số. Nhóm dữ liệu trong một bước bằng a, b, c và liệt kê trường bằng i, ii, iii. Đặt mã ngoại lệ theo số bước. Với Markdown, dùng bảng HTML và danh sách lồng trong ô để giữ cấp mục trong bản xem trước. Giữ các liên kết đối chiếu dưới bảng.

### UC-TIEP-NHAN · Đặc tả trường hợp lễ tân tiếp nhận người bệnh theo lịch hẹn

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

**Phối hợp dịch vụ.** `AdmissionService.admit` điều phối qua `AdmissionGrpcGateway`. Gateway gọi `validateAppointment`, `createInvoice`, `paymentCondition`, `openEncounter`, `checkIn` và `createQueue` bằng gRPC. Các lệnh dùng khóa idempotency ổn định theo bước.

**Đối chiếu.** [AdmissionController](../../../../services/apps/receptionist-service/src/admission/admission.controller.ts) · [AdmissionService](../../../../services/apps/receptionist-service/src/admission/admission.service.ts) · [AdmissionGrpcGateway](../../../../services/apps/receptionist-service/src/admission/admission-grpc.gateway.ts)
