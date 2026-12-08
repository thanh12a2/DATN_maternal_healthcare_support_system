Prompt vẽ biểu đồ tuần tự 
Hãy đọc đặc tả, truy vết mã nguồn và chạy thử hệ thống để vẽ biểu đồ tuần tự cho tất cả Use Case trong phạm vi dưới đây. Mỗi Use Case xuất thành một file .puml độc lập để mở bằng công cụ PlantUML của Visual Paradigm.
1. Đầu vào và phạm vi
Dự án D:\Learning\Tài liệu học\Đồ Án\DATN_maternal_healthcare_support_system
Nhánh mvp
folder đặc tả D:\Learning\Tài liệu học\Đồ Án\DATN_maternal_healthcare_support_system\.agents\thanh\use-case
Thư mục đầu ra D:\Learning\Tài liệu học\Đồ Án\DATN_maternal_healthcare_support_system\sequence
Phạm vi Tất cả Use Case có trong file đặc tả tại thời điểm thực hiện. Lấy đúng mã, tên và tác nhân từ từng bảng.
Sản phẩm bàn giao Mỗi Use Case có một file UC-XX-ten-chuc-nang.puml. Chỉ bàn giao các file .puml.
2. Đọc đặc tả và truy vết mã nguồn
Xác nhận nhánh mvp và ghi lại commit đang phân tích. Kiểm tra phiên bản ứng dụng dùng để chạy thử khi môi trường cung cấp thông tin này.
Đọc toàn bộ từng bảng đặc tả. Xác định điều kiện tiên quyết, thao tác đầu tiên thuộc Use Case, luồng chính, các nhánh và kết quả cuối cùng tác nhân nhìn thấy.
Lần theo từng thao tác từ component nhận sự kiện, hàm xử lý hoặc điều hướng, API client, route hoặc controller, service đến ORM, kho dữ liệu hoặc dịch vụ ngoài. Theo tiếp đường trả kết quả đến component hiển thị. Chỉ xét các thành phần thực sự tham gia thao tác đó.
Mở cả vị trí gọi và phần triển khai của các phương thức nghiệp vụ. Ghi lại nội bộ bước đặc tả, bên gọi, bên nhận, tên phương thức, đường dẫn và số dòng. Kiểm tra quyền của tác nhân và các điều kiện làm thay đổi luồng.
Nếu đặc tả khác mã nguồn hoặc hành vi quan sát được, vẽ theo luồng có bằng chứng và nêu rõ điểm khác khi bàn giao.
3. Chạy thử luồng nghiệp vụ
Dùng Playwright với Chrome hoặc Chromium headless trong môi trường phát triển hoặc kiểm thử. Sử dụng tài khoản kiểm thử đúng vai trò.
Tạo điều kiện tiên quyết qua quy trình nghiệp vụ hợp lệ. Bắt đầu sơ đồ từ thao tác khởi tạo Use Case. Không sửa mã nghiệp vụ, ép trạng thái trong cơ sở dữ liệu hoặc ghi lên production.
Chạy luồng chính đến kết quả cuối cùng. Với từng lượt thao tác, đối chiếu màn hình trước và sau, request/response phát sinh và hàm xử lý trong mã nguồn.
Xác định thao tác nào chỉ thay đổi giao diện, thao tác nào gửi request, thời điểm nào dữ liệu được tự lưu hoặc tải thêm. Dùng mã nguồn hoặc log để xác minh các lời gọi nội bộ.
Nếu một bước bị chặn, ghi rõ bước, nguyên nhân và phần mới xác minh được bằng mã nguồn.
4. Vẽ lifeline và thông điệp
Bố trí các bên tham gia. Đặt actor bên trái, tiếp theo là boundary cho màn hình hoặc component, control cho controller, handler hoặc service, rồi đến thành phần dữ liệu hoặc hệ thống ngoài. Dùng tên file, lớp hoặc đối tượng thực sự có trong mã. Đặt alias ASCII ngắn và duy nhất. Với luồng đơn giản, chỉ dùng số lifeline cần thiết để người đọc theo được thao tác và kết quả.
Vẽ theo từng lượt thao tác. Bắt đầu bằng mũi tên từ tác nhân đến đúng giao diện nhận thao tác. Đặt lời gọi xử lý ngay sau sự kiện thực sự kích hoạt nó. Hai thao tác liên tiếp của cùng tác nhân có thể là hai mũi tên liên tiếp. Nếu giao diện xử lý tại chỗ, chỉ vẽ tương tác tại giao diện. Kết thúc lượt bằng nội dung tác nhân thực sự thấy, nếu có.
Ghi rõ các hàm quan trọng. Trên mũi tên kỹ thuật, ưu tiên Gọi <tên phương thức thật>() ở những điểm cần biết hệ thống thực hiện nghiệp vụ nào. Dùng Gọi cho bước chuyển tiếp đơn giản nếu tên hai lifeline đã đủ rõ. Thể hiện các hàm quyết định kết quả hoặc điều kiện đi tiếp của luồng. Với phần xử lý nội bộ phức tạp, có thể thể hiện ở mức lời gọi vào thành phần và kết quả trả về để giữ sơ đồ gọn.
Vẽ thông điệp tự thân đúng vị trí. Khi một phương thức gọi phương thức khác trên cùng đối tượng và lời gọi đó có ý nghĩa với luồng, vẽ mũi tên quay về chính lifeline ấy, dạng Svc -> Svc: tenHam(). Nếu phương thức gọi chính nó, thể hiện lời gọi đệ quy bằng thanh kích hoạt lồng. Không lặp tên phương thức thành một self-message ngay sau khi đã ghi chính phương thức đó trên mũi tên gọi đến. Đặt lời gọi ORM tại đối tượng thực sự gọi ORM.
Thể hiện lời gọi và phản hồi. Dùng mũi tên liền -> cho lời gọi và mũi tên nét đứt --> cho phản hồi về đúng bên nhận. Dùng activate và deactivate theo khoảng xử lý thực tế. Chỉ dùng ký hiệu bất đồng bộ khi có bằng chứng về việc phát sự kiện, gửi vào hàng đợi hoặc cơ chế tương ứng.
Giữ nhãn ngắn. Dùng cách viết “Chọn …”, “Nhập …”, “Gọi …”, “Trả về …”, “Hiển thị …”. Ghi rõ nội dung được trả hoặc hiển thị nếu cần để hiểu kết quả. Mỗi mũi tên thể hiện một thông điệp trên một hàng. Dùng opt hoặc alt khi điều kiện làm thay đổi luồng và cần thể hiện trên sơ đồ.
5. Định dạng từng file .puml
Đặt tiêu đề ngắn, giữ đúng mã và tên Use Case trong bảng đặc tả. Ghi tác nhân bằng tiếng Việt có dấu trên lifeline bên trái.
Dùng nền trắng #FFFFFF, chữ và mũi tên màu tối #202427, biểu tượng participant và thanh kích hoạt màu xanh nhạt #7ACFF4. Giữ lifeline dọc nét đứt.
Dùng autonumber để đánh số liên tục từ 1 và hide footbox để ẩn phần chân. Khai báo màu, participant và bố cục ngay trong từng file.
Lưu UTF-8 không BOM. Byte đầu tiên phải là @. Dòng đầu đúng nguyên văn @startuml, dòng nội dung cuối đúng nguyên văn @enduml. Mỗi file có đúng một cặp chỉ thị này.
File chỉ chứa mã PlantUML, không có hàng rào Markdown, lời dẫn hoặc hướng dẫn sử dụng. Ưu tiên cú pháp cơ bản mà trình nhập của Visual Paradigm hỗ trợ.
6. Kiểm tra và bàn giao
Đọc lại từng file từ đĩa. Kiểm tra mã hóa, hai chỉ thị đầu/cuối, khai báo alias, thứ tự thông điệp, hướng trả về và các cặp kích hoạt.
Đối chiếu sơ đồ với đặc tả và mã nguồn một lần cuối. Kiểm tra đặc biệt thao tác kích hoạt request, bên thực sự gọi từng phương thức, mũi tên tự thân và kết quả cuối cùng trên giao diện.
Chạy trình kiểm tra cú pháp PlantUML trên từng file nếu có. Nếu có thể dùng trình nhập PlantUML của Visual Paradigm, mở thử chính file cuối cùng và kiểm tra trực quan mũi tên quay lại, phản hồi nét đứt, thanh kích hoạt và tiếng Việt.
Gửi liên kết đến từng .puml kèm mã và tên Use Case. Báo riêng ba kết quả chạy thử nghiệp vụ, kiểm tra cú pháp PlantUML và mở bằng Visual Paradigm. Nêu ngắn gọn bước bị chặn hoặc sai khác đã phát hiện.


