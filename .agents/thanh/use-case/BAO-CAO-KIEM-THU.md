> Báo cáo này ghi kết quả của bảy bảng trước khi gộp. Các mã UC trong báo cáo là mã cũ, xem [danh mục đối chiếu mã mới](DANH-MUC-USE-CASE.md).

# Bằng chứng kiểm tra bảy use case

Mã nguồn được đối chiếu tại nhánh `mvp`, commit `2144b7a`. Bảy bảng dùng mã UC-09, UC-10, UC-11, UC-12, UC-35 và hai mã tạm UC-56, UC-57. Các trạng thái và đường dẫn cụ thể nằm trong `DOI-CHIEU.md` của từng thư mục.

## Quan sát trên môi trường phát triển

- Docker Compose đang chạy giao diện và các dịch vụ liên quan. Trình duyệt Chrome headless mở `http://localhost:3000/dang-nhap`, đăng nhập bằng tài khoản lễ tân thử được nêu trong tài liệu seed, tới `/workspace/receptionist/overview`, và mở được bảng “Tiếp nhận cần xử lý” từ chuông công việc.
- Lần đăng nhập khác chưa chuyển khỏi trang đăng nhập trong khoảng chờ chín giây; lần chạy lại với thời gian chờ dài hơn mở được bàn tiếp đón và bảng công việc. Kết quả này chỉ chứng minh các màn hình đã quan sát được trong phiên tương ứng.
- Giao diện và dịch vụ đang dùng image Docker có sẵn, chưa xác định được chúng được dựng từ commit `2144b7a`. Vì vậy bằng chứng trình duyệt được ghi riêng với đối chiếu source và không dùng để xác nhận các nhãn hoặc hành vi cụ thể của commit đó.
- Chưa tạo dữ liệu người bệnh và lịch giả lập cho bảy kịch bản, chưa thực hiện thu tiền, ghi nhận hoặc quyết định chuyển khoản, giao dịch VNPAY, tiếp nhận và gọi số đầu cuối trên trình duyệt. Không có request/response hoặc ảnh chụp cho các kịch bản này. Cần tiếp tục kiểm thử trên môi trường xác nhận đúng phiên bản, dữ liệu giả lập độc lập và VNPAY sandbox có cấu hình phù hợp.

## Kiểm tra tự động với dữ liệu giả lập

- Chạy Vitest trên `ReceptionCaseWork.test.tsx`, `ReceptionWorkBell.test.tsx`, `receptionDesk.payment.test.ts` từ mã nguồn hiện tại. Kết quả **3 file, 4 kiểm tra đạt**. Các kiểm tra dùng request giả lập, gồm mở công việc đã chọn, đánh dấu đã đọc, mở chuông và tạo payload chuyển khoản.
- Chạy Jest trên `transfer-decision.spec.ts` trong container tạm, gắn mã nguồn chỉ đọc. Kết quả **1 bộ, 2 kiểm tra đạt**, gồm từ chối cập nhật khi giao dịch bị thay đổi đồng thời và cập nhật hóa đơn đã thanh toán khi xác minh. Bài kiểm tra dùng database giả lập.
- Lần chạy Jest trên máy với ba bộ có **2 bộ đạt, 1 bộ không chạy được** vì thiếu `@aws-sdk/client-s3`. Bộ xác minh chuyển khoản sau đó được chạy lại thành công trong container như trên. Hai bộ còn lại chỉ là kiểm tra hỗ trợ, không chứng minh bảy luồng đầu cuối.

Không ghi thông tin xác thực hoặc dữ liệu cá nhân vào báo cáo này.
