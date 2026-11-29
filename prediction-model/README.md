# MAII-v1 inference contract

Lệnh cài đặt, cấu hình và chạy nằm tại [README gốc, phần 12](../README.md#12-dự-đoán-sinh-non-trong-cổng-bác-sĩ).

## Nguồn mô hình

Repository giữ mã inference, checkpoint dùng để chạy và notebook MAII dùng để đối chiếu trong `api/test_model.py`. Các thư mục kết quả nghiên cứu, biểu đồ, predictions Parquet, notebook tiền xử lý và PDF bài báo là tài liệu local được bỏ qua bởi Git; những đường dẫn đến chúng dưới đây chỉ có khi đã bổ sung bộ tài liệu nghiên cứu trên máy. Docker và API không cần các kết quả nghiên cứu này.

- Checkpoint: `MAII_v1_rerun/NAT2024_MAIIv1_FULL_MODEL.pt`.
- SHA-256: `1a673a52f4b280ffefb6b2a346d2c8307df502804a0ea26a92a634e74943da70`.
- Mạng và tiền xử lý: cell 14 trong `cdc-2024-traditional-maii-v1-rerun (1).ipynb`.
- Đã đối chiếu kiến trúc, 32 biến và kiểu biến với `MAII_manuscript_LaTeX.pdf`, mục 3.4–3.6 và Bảng 9 (trang 7–8, 17).
- Ngưỡng validation lấy trực tiếp từ checkpoint: `0.4809117019176483`.
- Mô hình chạy CPU, `eval()` và `inference_mode()`, nạp state dict với `strict=True`. Checkpoint dùng [restricted weights-only loading của PyTorch](https://docs.pytorch.org/docs/stable/generated/torch.load.html), chỉ allowlist các kiểu NumPy thực sự có trong artifact.

## Đầu vào

API nhận **32 biến số đã mã hóa theo bộ dữ liệu huấn luyện**, trước bước robust scaling. Không nhận trực tiếp tên dân tộc, trình độ học vấn dạng chữ, tuổi thai hay bệnh án tự do. Giao diện hiển thị tên lựa chọn của các biến NVSS đã được đối chiếu với [User Guide 2024 chính thức của CDC](https://ftp.cdc.gov/pub/Health_Statistics/NCHS/Dataset_Documentation/DVS/natality/UserGuide2024.pdf) và gửi mã số tương ứng; không suy diễn mã từ dân tộc hoặc quốc tịch Việt Nam. Notebook tiền xử lý tham chiếu `convert_nat2024.py` bên ngoài, chưa có trong thư mục. Ba biến sau chuẩn hóa `mar_p`, `mbrace`, `x_precare5` vì thế vẫn nhận mã thủ công đã xác minh hoặc Chưa biết.

`features` phải có chính xác các khóa dưới đây; thứ tự JSON không ảnh hưởng đến thứ tự đưa vào mạng:

```text
x_previs, no_risks, rf_ppterm, rf_ghype, rf_phype, x_precare,
mracehisp, precare_1st_tri, x_cig_3, illb_r, feduc, rf_pdiab,
dmar, meduc, cig_1, pay_rec, fagecomb, x_precare5, rf_inftr,
mager9, rf_cesarn, mar_p, father_age_missing, priorlive,
fhisp_r, frace6, mhisp_r, mrace6, mager, mbrace, mrace15, mbstate_rec
```

Mỗi giá trị là số hữu hạn có trị tuyệt đối không quá 1.000.000 hoặc `null` nếu thiếu. Giới hạn này là kiểm tra kích thước đầu vào, không phải kiểm định miền giá trị lâm sàng của từng biến. Tất cả giá trị null bị từ chối. `null` được chuyển thành NaN để tạo missingness mask **trước** khi bù thiếu; giá trị số 0 được giữ như dữ liệu thật. Các mã sentinel số vẫn được xử lý như số, đúng hợp đồng đầu vào sau converter; cần chuyển dữ liệu theo cùng quy tắc converter trước khi gửi.

Riêng 8 chỉ báo `no_risks`, `rf_ppterm`, `rf_ghype`, `rf_phype`, `precare_1st_tri`, `rf_pdiab`, `rf_inftr` và `father_age_missing` nhận **0/1/null**, theo quy tắc 0/1 trong mục 3.4 và kiểu biến trong Bảng 9 của bài báo. Metadata trả `valueType=binary` cho các trường này; giao diện hiển thị Có/Không cùng lựa chọn Chưa biết. `no_risks` dùng nhãn riêng để tránh đảo nghĩa: Đã xác nhận không có yếu tố nguy cơ = 1; Có ghi nhận yếu tố nguy cơ = 0. `rf_cesarn` là **số lần** sinh mổ trước, không phải biến Có/Không `rf_cesar`. `dmar` dùng lựa chọn 1 = Đang có vợ/chồng (hợp pháp), 2 = Hiện không có vợ/chồng theo bảng mã Hoa Kỳ ở trang 16 của User Guide.

### Hướng dẫn cho bác sĩ và điều khiển nhập số

Mỗi trường trong metadata có `guide` từ `api/feature_guide.py`: câu hỏi để khai thác thông tin, hướng dẫn nhập, đơn vị, tên lựa chọn, giới hạn ô số và nguồn đối chiếu khi phù hợp. Giao diện hiển thị câu hỏi ngay dưới nhãn, mục Cách nhập cho từng trường và Hướng dẫn hỏi bệnh chung. Trường cần mã sau chuẩn hóa được gắn nhãn Cần mã từ hồ sơ, không yêu cầu bệnh nhân tự đoán mã.

Các mục phân nhóm dùng checkbox chọn một: chọn mục khác sẽ bỏ mục trước, bấm lại mục đang chọn sẽ xóa câu trả lời. Lựa chọn không áp dụng của `illb_r` cũng là checkbox riêng. “Chưa biết” vẫn gửi null và khóa các lựa chọn / ô số tương ứng. Cách trình bày này không thay đổi mã hoặc số lượng biến đưa vào mạng.

Các trường đếm / tuổi dùng hai nút − / + riêng, mỗi thao tác thay đổi đúng 1. Phím lên/xuống dùng cùng quy tắc. Nút giảm bị khóa khi ô trống hoặc ở giới hạn dưới; nút tăng ở ô trống bắt đầu từ giới hạn dưới. Giá trị ngoài phạm vi hoặc số thập phân được giữ nguyên để báo lỗi, không tự ép thành một giá trị khác và không được gửi dự đoán. Đây là kiểm tra biểu mẫu; hợp đồng numeric API hiện tại vẫn giữ để nhận các mã đã chuẩn hóa từ hệ thống khác.

`illb_r` có lựa chọn Chưa từng sinh con sống / không áp dụng để gửi 888, tách khỏi ô số tháng 0–300. Chưa biết gửi null; mã không rõ được ghi sẵn trong hồ sơ nguồn (nếu có trong danh sách chọn) được giữ nguyên. `priorlive` là số con từ các lần sinh trước **hiện còn sống**, không phải tổng số con từng sinh sống.

Pipeline giữ nguyên notebook:

1. Đưa các biến về đúng thứ tự `features` trong checkpoint, dạng float32.
2. Ghi nhận missingness trước imputation.
3. Chuẩn hóa `(X - median) / IQR` bằng thống kê TRAIN trong checkpoint; clip về [-6, 6], NaN sau scaling thành 0.
4. Tạo ảnh 4 × 32 × 32: trung bình cặp, tích cặp, độ chênh tuyệt đối và missingness cực đại của cặp.
5. Chạy CNN residual rồi sigmoid; so sánh `score >= threshold`.

## HTTP contract

Endpoint bác sĩ qua gateway: `GET /api/doctors/me/preterm-prediction/model` và `POST /api/doctors/me/preterm-prediction/predict`, chỉ role `DOCTOR`. Direct Doctor Service dùng tiền tố `/doctors/me/preterm-prediction`.

Body POST có hai trường: `modelSha256` lấy từ metadata và `features` chứa đủ 32 khóa. Không nhận tên hay mã định danh bệnh nhân. Endpoint worker `/model` và `/predict` chỉ dùng nội bộ, yêu cầu `X-Prediction-Token`; `/health` là liveness, `/ready` yêu cầu token và chỉ trả 200 khi mạng đã nạp.

[Payload thử API](examples/numeric-request.json) là vector tổng hợp từ median trong checkpoint, không phải bệnh án. Với checkpoint hiện tại, điểm CPU xấp xỉ `0.099431`, dưới ngưỡng `0.480912`.

Kết quả nằm trong `data`:

| Trường | Ý nghĩa |
| --- | --- |
| `predictionId` | UUID của lần tính |
| `modelId`, `modelSha256` | Định danh mô hình/checkpoint |
| `score` | Điểm sigmoid thang 0–1, chưa hiệu chỉnh |
| `threshold` | Ngưỡng từ validation |
| `classification` | `ABOVE_THRESHOLD` hoặc `BELOW_THRESHOLD` |
| `scoreMeaning` | Luôn là `uncalibrated_model_score` |
| `unknownFeatures` | Những đầu vào đã khai báo null |
| `createdAt` | Thời gian UTC theo ISO 8601 |
| `note` | Hướng dẫn diễn giải điểm |
| `report` | Báo cáo v1.0: đối chiếu đầu vào, độ nhạy điểm khi ẩn thông tin, vấn đề dữ liệu và lưu ý có nguồn |

### Báo cáo giải thích

`report` được tính phía worker từ đúng vector đã dự đoán và cùng checkpoint; không gọi LLM, không tạo nguyên nhân bệnh hoặc thống kê giả. Mỗi `fields[]` chứa giá trị/nhãn, trạng thái, thống kê tham chiếu nếu phù hợp, gợi ý đối chiếu và `effect`. Kết quả hiện chứa dữ liệu đầu vào trong báo cáo, vì vậy không ghi response vào access log/telemetry hoặc lưu trên trình duyệt.

- **Tham chiếu:** dùng `median` và `iqr` TRAIN trong checkpoint, trước clipping. Không có mean, Q1/Q3, percentile hay khoảng lâm sàng theo tuổi thai. `meanAvailable=false`; `reference.mean=null`. IQR có thể đã được pipeline thay thế khi độ phân tán bằng 0. Không diễn giải đây là trung bình dân số Việt Nam.
- **Lệch xa:** quy tắc rà soát `abs((value - median) / iqr) >= 3`. Đây không phải Tukey fence, z-score hoặc ngưỡng chẩn đoán. Trên/dưới trung vị được hiển thị riêng với lệch xa, không suy ra chiều nguy cơ từ dấu của độ lệch.
- **Mã và thiếu:** không so sánh số học biến phân loại, nhị phân, mã converter chưa xác minh hoặc `illb_r` có phân bố lẫn mã không áp dụng 888. `null` không được suy thành Không/0; không có hiệu ứng riêng cho biến đã thiếu. Giá trị ngoài codebook/miền nhập liệu được đánh dấu cần xác minh, không gán outlier định lượng.
- **Giải thích điểm:** feature ablation dùng `null` làm baseline, chạy lại đúng missingness + imputation + mạng. `delta = score - scoreWhenHidden`; dương nghĩa điểm hiện tại cao hơn khi ẩn, âm nghĩa thấp hơn. Tính riêng từng biến và 9 nhóm có các mã liên quan. Các delta **không cộng thành score**, không phải SHAP, không phải causal effect hoặc lợi ích điều trị. Nhóm vẫn có thể tương quan; ẩn thông tin cũng thay đổi missingness. [Phương pháp Feature Ablation](https://captum.ai/api/feature_ablation.html).
- **Chất lượng dữ liệu:** kiểm tra xung đột `no_risks` với bệnh sử dương tính, tuổi cha với chỉ báo thiếu, tuổi mẹ với nhóm tuổi, tháng khám với tam cá nguyệt; ghi nhận mã chưa xác minh và dữ liệu ngoài miền thông thường. Những kiểm tra này hỗ trợ rà soát, chưa thay thế việc xác thực converter hoặc đánh giá đủ dữ liệu lâm sàng.
- **Diễn giải chuyên môn:** các quy tắc có nguồn [CDC](https://www.cdc.gov/maternal-infant-health/preterm-birth/) và [WHO](https://www.who.int/news-room/fact-sheets/detail/preterm-birth) chỉ ghi nhận yếu tố đã khai báo và câu hỏi cần làm rõ. Chúng độc lập với ảnh hưởng đo được trong mô hình; không tự chẩn đoán hoặc kê đơn. Không có quy tắc khớp cũng không đồng nghĩa không có nguy cơ.

Giao diện hiển thị báo cáo ngay dưới kết quả ở giữa trang, gồm tổng quan, cảnh báo dữ liệu, biểu đồ độ nhạy, bảng tham chiếu định lượng, lưu ý chuyên môn và bảng mã đầy đủ. Nút In / Lưu PDF dùng hộp thoại in của trình duyệt và mở cả phần chi tiết khi in. Không tự lưu báo cáo vào hồ sơ bệnh nhân. Demo có ca C tổng hợp để thử outliers và dữ liệu mâu thuẫn.

`api/test_report.py` kiểm tra thống kê thực, sentinel/mã/thiếu, mâu thuẫn, dấu delta và đối chiếu phép ẩn thủ công trên trọng số thật. Các kiểm tra này xác nhận cách tính báo cáo, không xác nhận giá trị ứng dụng lâm sàng của mô hình.

Lỗi public: 400 sai DTO, 401 chưa xác thực, 403 sai vai trò, 409 checkpoint thay đổi, 422 sai features, 503 worker/mô hình chưa sẵn sàng. Worker lỗi xác thực được Doctor Service chuyển thành 503 để không làm hết phiên bác sĩ. Phản hồi dùng `Cache-Control: no-store`; không lưu payload hoặc kết quả vào DB, file hay storage trình duyệt. Biểu mẫu hiện chỉ nằm trong bộ nhớ của component, rời trang sẽ xóa.

## Kiểm chứng và giới hạn

### Phân biệt bản checkpoint với kết quả trong bài báo

Bài báo và checkpoint cùng kiến trúc 481.857 tham số, cùng thứ tự 32 biến NAT2024, nhưng các chỉ số được cung cấp thuộc các lần phân tích khác nhau:

| Nội dung | Artifact NAT2024 hiện tại | Bài báo |
| --- | --- | --- |
| Test AUROC NAT2024 | 0,7914219 (CSV đi kèm checkpoint) | 0,7388 (mục 4.6, trang 16) |
| Số dòng test NAT2024 | 528.278 (tổng TN+FP+FN+TP trong CSV) | 523.452 (Bảng 3, trang 11) |
| Ngưỡng đang dùng | 0,4809117019176483, từ checkpoint | 0,466 là ngưỡng NAT2016, không áp dụng cho checkpoint này |
| Hiệu chỉnh xác suất | Không có hệ số hiệu chỉnh kèm checkpoint | a = -2,328; b = 0,895 được fit trên validation NAT2016 (mục 4.4, trang 14) |

API giữ ngưỡng và trọng số của checkpoint hiện tại, không áp dụng hệ số NAT2016 hoặc gắn các chỉ số trong bài báo cho artifact này. Cần đồng bộ phiên bản bài báo và artifact nếu sử dụng để báo cáo kết quả nghiên cứu.

`api/test_model.py` đối chiếu production inference với định nghĩa gốc được trích bằng AST từ notebook, trên các vector tổng hợp: median, có thiếu, giá trị bị clip và dữ liệu hỗn hợp. Kiểm tra thêm missingness, thứ tự khóa, tính lặp lại và API dùng trọng số thật. Đây là xác minh triển khai; chưa đánh giá lại toàn bộ tập test vì không có feature matrix gốc trong các file predictions.

Mô hình huấn luyện trên NAT2024 của Hoa Kỳ, nhóm thai đơn. Một số biến như số lần khám thai và hút thuốc tam cá nguyệt 3 phụ thuộc thời điểm thu thập. Mục 3.3 và 5.8 của bài báo xác định đây là phân tầng từ hồ sơ sinh, chưa phải dự đoán sớm trong thai kỳ. Chưa có kiểm định cho một mốc dự đoán sớm cụ thể hoặc nhóm bệnh nhân Việt Nam trong artifact được cung cấp. Các điểm sigmoid được huấn luyện bằng weighted BCE và không được diễn giải như xác suất tuyệt đối; xem `FINAL_MAII_NAT2024_ANALYSIS/FINAL_MAII_EXTRA_FIGURES/README_FINAL_RESULTS.txt`.

Kết quả hỗ trợ bác sĩ, chưa tự động ghi chẩn đoán hoặc đưa ra chỉ định điều trị.
