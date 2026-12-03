# Render và kiểm tra hình

Mỗi tệp `.puml` dùng UTF-8 không BOM và có một cặp `@startuml` / `@enduml`. Để import biểu đồ tuần tự, đặt `@startuml` ngay tại dòng đầu tiên, chú thích ở các dòng tiếp theo và `@enduml` trên dòng nội dung cuối cùng. Sao chép các thiết lập từ mẫu vào từng tệp để có thể mở độc lập trong trình sửa mã sơ đồ. Đặt caption dưới hình trong Word và ghi lại trong danh mục hình.

## Render cục bộ

Dùng PlantUML đã có trong môi trường. Với bản JAR, tìm Java từ PATH, `JAVA_HOME` hoặc JDK đã cài. Ví dụ PowerShell khi chạy ở thư mục gốc repository. Đổi `$taskOutput` theo đầu ra được yêu cầu. [PlantUML CLI](https://plantuml.com/command-line)

```powershell
$taskOutput = '.agents/skills/datn-chapter4/output'
$taskJar = Join-Path ([System.IO.Path]::GetTempPath()) 'plantuml-1.2026.10.jar'
if (-not (Test-Path -LiteralPath $taskJar)) {
    Invoke-WebRequest -UseBasicParsing 'https://repo.maven.apache.org/maven2/net/sourceforge/plantuml/plantuml/1.2026.10/plantuml-1.2026.10.jar' -OutFile $taskJar
}
$taskJava = 'java' # Hoặc đường dẫn tới java.exe của JDK đã cài
$taskSources = @(Get-ChildItem -LiteralPath $taskOutput -Recurse -File -Filter '*.puml' | ForEach-Object FullName)
if ($taskSources.Count -eq 0) { throw "Không tìm thấy tệp .puml trong $taskOutput" }
$taskOptions = @('-DPLANTUML_SECURITY_PROFILE=SANDBOX', '-DPLANTUML_LIMIT_SIZE=8192', '-jar', $taskJar, '-charset', 'UTF-8', '-failfast2', '-nometadata')
& $taskJava @taskOptions -tsvg @taskSources
if ($LASTEXITCODE -ne 0) { throw "PlantUML lỗi khi render SVG ($LASTEXITCODE)" }
```

Để tạo PNG độ phân giải cao, chạy lại lệnh với `-tpng '-Sdpi=192'` thay cho `-tsvg`. Nếu chỉ sửa một hình, truyền đường dẫn của tệp nguồn đó. Mẫu Class và ERD dùng Graphviz với `skinparam linetype ortho`. Khi dùng lại nguồn cũ có `!pragma layout smetana`, bỏ dòng đó để PlantUML dùng Graphviz. Có thể kiểm tra Graphviz bằng tùy chọn `-testdot` của PlantUML.

Sau khi render Class hoặc ERD, dùng [place_svg_labels.py](../scripts/place_svg_labels.py) để dời các nhãn đang chạm đường nối hoặc ô thực thể. Script chỉ cập nhật vị trí nhãn trong SVG. Chạy lại với các SVG vừa tạo mỗi khi render lại từ PlantUML. Nếu script báo thiếu chỗ, chỉnh bố cục nguồn rồi render lại.

```powershell
$taskSkill = '.agents/skills/datn-chapter4'
$taskSvg = @(foreach ($taskKind in @('class', 'erd')) {
    $taskFolder = Join-Path $taskOutput $taskKind
    if (Test-Path -LiteralPath $taskFolder -PathType Container) {
        Get-ChildItem -LiteralPath $taskFolder -File -Filter '*.svg' | ForEach-Object FullName
    }
})
if ($taskSvg.Count) {
    python -X utf8 (Join-Path $taskSkill 'scripts/place_svg_labels.py') @taskSvg
    if ($LASTEXITCODE -ne 0) { throw 'Cần chỉnh bố cục trước khi bàn giao SVG' }
}
```

## Bố cục đường nối

- **Class và ERD.** Căn lớp hoặc bảng theo hàng/cột trong nhóm sở hữu và chọn hướng đọc nhất quán. Đặt các thực thể liên quan gần nhau, chừa khoảng trống giữa các nhóm. Mỗi đường nối chỉ đi ngang hoặc dọc, gấp góc 90°, dùng lối đi và điểm bám riêng kể cả khi nhiều quan hệ có chung hai đầu. Dời ô hoặc nới khoảng cách để loại bỏ đoạn đi trùng, điểm giao cắt và đoạn xuyên qua ô khác. Đặt nhãn, bội số và ký hiệu đầu nối sát quan hệ tương ứng, chừa khoảng trống để đọc.
- **Tuần tự.** Xếp các lifeline theo luồng gọi chính. Mỗi thông điệp có hàng riêng theo thứ tự thực thi. Chừa chỗ cho đầu mũi tên, self-message và nhãn. Ghi điều kiện ngắn trên thông điệp và trình bày các nhánh theo [skill biểu đồ tuần tự](../../datn-vp-sequence/SKILL.md). Khi tách một luồng dài, giữ mã use case và dẫn liên kết giữa các hình theo thứ tự.
- **Hình nhiều quan hệ.** Nếu đổi vị trí, hướng hoặc khoảng cách vẫn còn điểm giao cắt, tách hình theo phân hệ hoặc luồng nghiệp vụ và liên kết các hình trong danh mục. Kiểm tra bộ hình chi tiết vẫn thể hiện đủ quan hệ, hướng, bội số và đầu nối đã đối chiếu từ code.

## Kiểm tra đầu ra

- Mỗi nguồn có một SVG cùng tên, đọc được và chứa đúng nhãn. Kiểm tra vài hình đại diện cùng những hình dày nhất ở chiều rộng trang Word dự định sử dụng. Sửa nhãn chồng, phần bị cắt, dấu tiếng Việt lỗi, kết nối khó theo dõi và chữ quá nhỏ. Ưu tiên SVG khi chèn Word và dùng PNG nếu trình soạn thảo cần ảnh raster.
- Với Class và ERD, đối chiếu số đường nối, tên hai đầu và nhãn quan hệ trong SVG với nguồn PlantUML. Kiểm tra đầu mũi tên, chân quạ và bội số nhìn thấy được. Rà các model hoặc bảng không có đường nối và ghi lý do đã xác minh.
- Trên từng SVG, lần theo mỗi mũi tên từ đầu đến đích. Kiểm tra đoạn đi trùng, giao cắt giữa các mũi tên, đường xuyên qua ô khác, đầu nối bị che và nhãn đè lên đường hoặc chữ. Với Class và ERD, kiểm tra cả các góc 90° của đường tự nối và ký hiệu UML hoặc chân quạ. Sửa bố cục và render lại cho đến khi các đường nối và nhãn đọc được ở kích thước sử dụng.
- Đối chiếu tên hiển thị, thành viên lớp, bảng, cột, quan hệ và bội số với khai báo tương ứng. Rà soát mã actor, định danh lifeline, route, hành động trên mũi tên, nhánh lỗi và nơi nhận kết quả trong biểu đồ tuần tự. Xác nhận mỗi phản hồi HTTP nêu mã trạng thái cùng dữ liệu trả về hoặc lý do thực tế. Dùng [quy tắc đối chiếu mã](map-code.md) trước khi xác nhận hình. Với yêu cầu trọn bộ, đối chiếu số hình trong danh mục với số ảnh thực tế.

## Nếu người dùng cần project .vpp

Mở mã PlantUML trong Visual Paradigm VPasCode. Chọn **Export** để gửi biểu đồ qua **Visual Paradigm Pipeline**, sau đó import trong Visual Paradigm Desktop và lưu project `.vpp`. Rà lại ký hiệu, màu, liên kết và bố cục sau khi import. Xác nhận tệp `.vpp` bằng cách mở lại project đã lưu. Nếu phiên làm việc thiếu ứng dụng hoặc quyền truy cập cần thiết, bàn giao cặp `.puml` và `.svg` cùng trạng thái của bước lưu project. Giữ quy trình mặc định cục bộ. Chỉ gửi nội dung dự án qua dịch vụ khi người dùng đã cho phép. [Visual Paradigm VPasCode → Desktop](https://s.visual-paradigm.com/features/export-diagrams-from-vpascode-to-vp-desktop/) · [Định dạng project Visual Paradigm](https://circle.visual-paradigm.com/docs/export-and-import/exporting/exporting-visual-paradigm-project/)
