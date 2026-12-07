Bạn đóng vai trò Business Analyst và QA Engineer. Hãy đọc mã nguồn, vận hành hệ thống trong môi trường kiểm thử và viết đặc tả cho các Use Case tôi cung cấp. Tài liệu dùng cho báo cáo đồ án tốt nghiệp, phải phản ánh đúng những gì tác nhân thực hiện và nhìn thấy trên phiên bản đang chạy.

ĐẦU VÀO

- Dự án: [thư mục hoặc repository]
- Nhánh cần kiểm tra: [tên nhánh]
- Danh sách Use Case: [mã – chức năng – tác nhân dự kiến, nếu có]
- Môi trường và tài khoản kiểm thử: [nếu đã có]
- File Markdown đầu ra: [đường dẫn hoặc tên file]

1. ĐỌC MÃ NGUỒN VÀ XÁC ĐỊNH NGHIỆP VỤ

- Xác nhận đúng nhánh, cập nhật phiên bản mới nhất khi có thể thực hiện an toàn và ghi lại commit thực tế dùng để kiểm tra. Bảo toàn các thay đổi đang có trong workspace.
- Với từng Use Case, lần theo luồng từ thao tác trên giao diện đến request, phân quyền, kiểm tra dữ liệu, xử lý nghiệp vụ, dữ liệu được lưu, phản hồi và kết quả hiển thị lại trên màn hình.
- Xác định tác nhân nào được thao tác, trạng thái nào cho phép bắt đầu, trường nào bắt buộc, thao tác nào tùy chọn, điều kiện nào ngăn hoàn thành và dữ liệu nào còn được sửa sau đó.
- Phân biệt thứ tự bố trí các mục trên màn hình với thứ tự nghiệp vụ bắt buộc. Phân biệt điều kiện phải có trước khi bắt đầu với thao tác thuộc chính Use Case.
- Kiểm tra mã thực thi tại các vị trí dùng làm căn cứ. Tên file, tên API, README, ảnh chụp hoặc tài liệu cũ chỉ là đầu mối để tra cứu.

2. CHẠY HỆ THỐNG VÀ KIỂM THỬ

- Tự khởi chạy các dịch vụ cần thiết nếu cấu hình dự án cho phép. Sử dụng Chrome hoặc Chromium ở chế độ headless qua Playwright hoặc công cụ tương đương.
- Chỉ dùng môi trường phát triển/kiểm thử, tài khoản kiểm thử và dữ liệu giả lập. Không ghi dữ liệu lên production, sửa mã nguồn nghiệp vụ, commit hoặc chỉnh trực tiếp trạng thái trong database để chạy qua một bước.
- Chuẩn bị dữ liệu theo đúng hành trình nghiệp vụ. Nếu chức năng phụ thuộc bước do vai trò khác thực hiện, hãy đăng nhập đúng vai trò, thực hiện bước đó và kiểm tra trạng thái trước khi tiếp tục. Theo dõi cùng một đối tượng xuyên suốt bằng mã nhận dạng nội bộ.
- Chạy ít nhất một luồng thành công cho mỗi Use Case khi môi trường cho phép. Với các Use Case có liên hệ, chạy một kịch bản đầu cuối để kiểm tra dữ liệu mà vai trò trước tạo có thực sự xuất hiện cho vai trò sau hay không.
- Kiểm tra các nhánh tùy chọn và ngoại lệ quan trọng mà mã nguồn có triển khai. Dùng dữ liệu kiểm thử độc lập nếu một thao tác sẽ khóa, hủy hoặc kết thúc đối tượng đang thử.
- Sau thao tác lưu, xác nhận, phát hành hoặc hoàn tất, kiểm tra kết quả bằng cách mở lại màn hình, tải lại dữ liệu hoặc xem từ vai trò tiếp theo nếu phù hợp. Việc bấm được nút chưa đủ để kết luận thành công.
- Nếu một bước không chạy được, kiểm tra phương án hợp lệ khác và ghi rõ nguyên nhân. Phân biệt nội dung đã quan sát trên trình duyệt, nội dung mới xác nhận bằng mã nguồn và nội dung chưa đủ căn cứ.

3. VIẾT ĐẶC TẢ

Viết bằng tiếng Việt tự nhiên, ngắn gọn, dùng đúng thuật ngữ và nhãn trên giao diện. Mỗi Use Case có tiêu đề dạng “UC-XX – [Tác nhân] [mục tiêu nghiệp vụ]” và một bảng hai cột “Trường | Nội dung”. Mỗi bảng có đúng 7 trường:

1. Tên — Tên ngắn gọn, có tác nhân và hành động thể hiện mục tiêu.
2. Mô tả — Viết 2–4 câu nêu tác nhân dùng chức năng để làm gì và đạt kết quả gì.
3. Tác nhân — Ghi đúng vai trò thực hiện. Nếu có vai trò phối hợp, nêu rõ vai trò đó tham gia ở khâu nào.
4. Điều kiện tiên quyết — Chỉ ghi điều kiện thực sự phải thỏa mãn trước bước đầu tiên, như quyền truy cập, dữ liệu đầu vào hoặc trạng thái nghiệp vụ.
5. Kết quả sau — Nêu kết quả khi Use Case thành công, trạng thái nghiệp vụ và thông tin tác nhân có thể xem hoặc sử dụng tiếp. Dùng chính xác các khái niệm như lưu nháp, xác nhận, phát hành và hoàn tất.
6. Luồng sự kiện chính — Đánh số liên tục từ 1, bắt đầu bằng thao tác khởi tạo của tác nhân và kết thúc khi đạt mục tiêu.
7. Ngoại lệ — Gắn từng ngoại lệ hoặc nhánh thay thế với đúng số bước trong luồng chính. Nêu điều kiện phát sinh, phản hồi tác nhân nhìn thấy và bước tiếp tục hoặc điểm kết thúc. Phân biệt lỗi với lựa chọn nghiệp vụ bình thường.

4. CÁCH VIẾT LUỒNG SỰ KIỆN

- Mỗi số là một bước nghiệp vụ, có một chủ thể rõ ràng: “Bác sĩ…”, “Thai phụ…”, “Lễ tân…”, “Hệ thống…”. Đặt hành động của tác nhân và phản hồi của hệ thống ở hai bước riêng.
- Khi cùng một tác nhân nhập hoặc chọn dữ liệu rồi bấm nút xác nhận trên cùng biểu mẫu, có thể viết thành một bước nếu đó là một lần gửi yêu cầu. Nếu thao tác đầu làm xuất hiện danh sách, hộp thoại hoặc biểu mẫu mà tác nhân phải dùng tiếp, hãy dành một bước riêng cho phản hồi đó.
- Với bước của hệ thống, ghi cụ thể màn hình hiển thị gì: tên cửa sổ, danh sách, các trường thông tin, nút, thông báo hoặc trạng thái mới. Khi liệt kê các trường cùng hiển thị, viết trên một dòng, phân cách bằng dấu phẩy. Không chia thành mục a, b, c.
- Chỉ nêu bước kiểm tra tính đầy đủ hoặc hợp lệ khi việc kiểm tra ảnh hưởng đến luồng. Lỗi cụ thể và cách người dùng tiếp tục được ghi ở trường “Ngoại lệ”.
- Không đưa các thao tác xử lý ngầm như gọi API, ghi bảng, gán tệp hoặc cập nhật quan hệ dữ liệu vào luồng chính. Không tự thêm hộp xác nhận, nút lưu, thông báo thành công hoặc bước chuyển màn hình để tạo nhịp xen kẽ.
- Giữ từng bước trên một dòng trong ô bảng Markdown, dùng <br> để xuống dòng. Không đặt hai câu mô tả hai hành động độc lập dưới cùng một số.

Mẫu cách diễn đạt, chỉ áp dụng khi khớp với giao diện thực tế:
1. Bác sĩ nhập tên dịch vụ vào ô tìm kiếm trong mục “Chỉ định cận lâm sàng”.<br>
2. Hệ thống hiển thị danh sách dịch vụ phù hợp với từ khóa.<br>
3. Bác sĩ chọn dịch vụ cần chỉ định và nhấn “Thêm chỉ định”.<br>
4. Hệ thống hiển thị chỉ định vừa thêm trong bảng cận lâm sàng, gồm tên dịch vụ, phân loại, đơn giá và trạng thái thực hiện.

5. ĐỐI CHIẾU VÀ BÀN GIAO

- Rà lại từng bảng với mã nguồn và kết quả chạy thực tế, đặc biệt là tên nút, tác nhân, trạng thái trước và sau, tính bắt buộc của từng thao tác và số bước được tham chiếu trong ngoại lệ.
- Xuất một file Markdown chứa các bảng đặc tả theo thứ tự mã Use Case. Giữ đường dẫn mã nguồn, API, log và ảnh chụp ngoài bảng đặc tả.
- Lưu riêng bằng chứng đối chiếu cho từng Use Case: đường dẫn file và số dòng đã đọc, kịch bản đã chạy, vai trò, trạng thái trước và sau, request/response liên quan, kết quả quan sát và vị trí ảnh hoặc log. Loại bỏ thông tin xác thực và dữ liệu cá nhân nhạy cảm.
- Khi bàn giao, đưa liên kết tới file Markdown, vị trí bằng chứng và nêu ngắn gọn những bước chưa thể kiểm chứng. Chỉ kết luận đã kiểm thử thành công đối với luồng có bằng chứng thực tế.


