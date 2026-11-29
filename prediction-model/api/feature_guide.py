"""Interview prompts and input presentation, independent of the model weights.

Binary semantics: supplied manuscript §3.4/Table 9. Native NVSS codes/units:
CDC User Guide 2024, file layout pp. 12–27 and 32. A native codebook does not
establish the numeric category mapping of MAR_P, MBRACE or X_PRECARE5 after the
external converter, so those fields deliberately retain manual-code entry.
"""

CDC_GUIDE = "https://ftp.cdc.gov/pub/Health_Statistics/NCHS/Dataset_Documentation/DVS/natality/UserGuide2024.pdf"


def options(labels, start=1):
    return [{"value": i, "label": label} for i, label in enumerate(labels, start)]


EDUCATION = options([
    "Lớp 8 trở xuống", "Lớp 9–12, chưa có bằng tốt nghiệp",
    "Tốt nghiệp THPT / GED", "Đã học đại học, chưa có bằng",
    "Associate degree (AA/AS)", "Cử nhân", "Thạc sĩ",
    "Tiến sĩ / bằng chuyên môn (MD, JD…)", "Không rõ trong hồ sơ nguồn",
])
RACE6 = options([
    "White", "Black", "American Indian / Alaska Native", "Asian",
    "Native Hawaiian / Other Pacific Islander", "Nhiều hơn một nhóm",
])
HISPANIC = options([
    "Không có nguồn gốc Hispanic", "Mexico", "Puerto Rico", "Cuba",
    "Trung / Nam Mỹ", "Hispanic khác hoặc chưa rõ nhóm",
], start=0) + [{"value": 9, "label": "Không được ghi nhận trong hồ sơ nguồn"}]
RACE15 = options([
    "White", "Black", "American Indian / Alaska Native", "Asian Indian",
    "Chinese", "Filipino", "Japanese", "Korean", "Vietnamese", "Other Asian",
    "Hawaiian", "Guamanian", "Samoan", "Other Pacific Islander", "Nhiều hơn một nhóm",
])


def guide(question, instruction, *, unit=None, minimum=None, maximum=None,
          choices=None, manual=False, page=None, special=None):
    result = {"question": question, "instruction": instruction,
              "inputKind": "code" if manual else "select" if choices else "number"}
    if unit:
        result["unit"] = unit
    if minimum is not None:
        result["minimum"] = minimum
    if maximum is not None:
        result["maximum"] = maximum
    if choices:
        result["options"] = choices
    if special:
        result["specialValues"] = special
    if page:
        result["sourceUrl"] = f"{CDC_GUIDE}#page={page}"
    return result


FEATURE_GUIDES = {
    "x_previs": guide("Trong thai kỳ này, chị đã khám thai bao nhiêu lần?",
        "Đối chiếu sổ khám thai và nhập số lần. Không dùng số lần khám dự kiến; chưa có số liệu thì chọn Chưa biết.",
        unit="lần", minimum=0, maximum=98, page=22),
    "no_risks": guide("Hồ sơ có xác nhận không ghi nhận yếu tố nguy cơ nào không?",
        "Đây là câu hỏi phủ định: chỉ chọn Đã xác nhận không có khi hồ sơ xác nhận. Chưa khai thác đủ tiền sử thì chọn Chưa biết.",
        choices=[{"value": 1, "label": "Đã xác nhận không có yếu tố nguy cơ"}, {"value": 0, "label": "Có ghi nhận yếu tố nguy cơ"}], page=27),
    "rf_ppterm": guide("Trong các lần mang thai trước, chị có từng sinh trước 37 tuần không?",
        "Đối chiếu tiền sử sản khoa. Có / Không là kết quả khai thác tiền sử; nếu không rõ tuần sinh trước thì chọn Chưa biết."),
    "rf_ghype": guide("Trong thai kỳ này, chị có được chẩn đoán tăng huyết áp thai kỳ không?",
        "Xác nhận bằng hồ sơ hoặc chẩn đoán của bác sĩ; không kết luận chỉ từ một lần đo huyết áp."),
    "rf_phype": guide("Trước khi mang thai, chị có được chẩn đoán tăng huyết áp không?",
        "Phân biệt bệnh có từ trước thai kỳ với tăng huyết áp xuất hiện trong thai kỳ hiện tại."),
    "x_precare": guide("Chị bắt đầu khám thai từ tháng thứ mấy của thai kỳ?",
        "Nhập tháng thai kỳ bắt đầu khám, không phải tháng dương lịch. Ví dụ bắt đầu tháng thứ 3: nhập 3; chưa từng khám: 0.",
        unit="tháng thai kỳ", minimum=0, maximum=10, page=22),
    "mracehisp": guide("Hồ sơ nguồn ghi nhóm race / Hispanic của mẹ như thế nào?",
        "Chọn đúng phân nhóm trong hồ sơ NVSS. Không suy đoán từ tên, quốc tịch hoặc dân tộc Việt Nam.",
        choices=options(["Non-Hispanic White", "Non-Hispanic Black", "Non-Hispanic AIAN", "Non-Hispanic Asian",
                         "Non-Hispanic NHOPI", "Non-Hispanic nhiều nhóm", "Hispanic", "Không rõ trong hồ sơ nguồn"]), page=16),
    "precare_1st_tri": guide("Chị có bắt đầu khám thai trong 3 tháng đầu không?",
        "Đối chiếu tháng bắt đầu khám thai. Nếu chưa xác định được thời điểm bắt đầu thì chọn Chưa biết."),
    "x_cig_3": guide("Trong 3 tháng cuối thai kỳ, trung bình chị hút bao nhiêu điếu thuốc mỗi ngày?",
        "Nhập số điếu/ngày, không phải số bao. Không hút trong giai đoạn đã được ghi nhận: 0; chưa tới giai đoạn này hoặc thiếu thông tin: Chưa biết.",
        unit="điếu/ngày", minimum=0, maximum=98, page=23),
    "illb_r": guide("Lần sinh con sống gần nhất của chị cách lần sinh đang được ghi nhận bao nhiêu tháng?",
        "Nhập khoảng cách theo tháng trong hồ sơ sinh, không phải số tháng từ lần mang thai trước. Nếu chưa từng sinh con sống, chọn mục Không áp dụng bên dưới.",
        unit="tháng", minimum=0, maximum=300,
        special=[{"value": 888, "label": "Chưa từng sinh con sống / không áp dụng"}], page=20),
    "feduc": guide("Bậc học cao nhất cha của bé đã hoàn thành là gì?",
        "Chọn theo hệ phân loại học vấn của hồ sơ NVSS; không đồng nhất mọi loại bằng cao đẳng với Associate degree.", choices=EDUCATION, page=19),
    "rf_pdiab": guide("Trước khi mang thai, chị có được chẩn đoán đái tháo đường không?",
        "Không dùng chẩn đoán đái tháo đường thai kỳ để trả lời trường bệnh có trước thai kỳ này."),
    "dmar": guide("Tình trạng hôn nhân được ghi trên hồ sơ nguồn là gì?",
        "Đây là tình trạng hôn nhân pháp lý. Mã được giữ theo hồ sơ Hoa Kỳ, không thay thế bằng tình trạng sống chung.",
        choices=options(["Đang có vợ/chồng (hợp pháp)", "Hiện không có vợ/chồng"]), page=16),
    "meduc": guide("Bậc học cao nhất chị đã hoàn thành là gì?",
        "Ghi bậc đã hoàn thành và đối chiếu hệ phân loại NVSS; không dùng bậc đang theo học nếu chưa hoàn thành.", choices=EDUCATION, page=17),
    "cig_1": guide("Trong 3 tháng đầu thai kỳ, trung bình chị hút bao nhiêu điếu thuốc mỗi ngày?",
        "Nhập số điếu/ngày. Không hút: 0. Mã 98 của hồ sơ nguồn nghĩa là từ 98 điếu/ngày trở lên; thiếu dữ liệu: Chưa biết.",
        unit="điếu/ngày", minimum=0, maximum=98, page=23),
    "pay_rec": guide("Hồ sơ ghi nguồn thanh toán chính cho cuộc sinh là gì?",
        "Phân loại này thuộc hệ thống Hoa Kỳ. Không mặc định BHYT Việt Nam là Medicaid hoặc bảo hiểm tư nhân; chưa có phân loại tương ứng thì chọn Chưa biết.",
        choices=options(["Medicaid (Hoa Kỳ)", "Bảo hiểm tư nhân", "Tự chi trả", "Nguồn khác"]) + [{"value": 9, "label": "Không rõ trong hồ sơ nguồn"}], page=32),
    "fagecomb": guide("Cha của bé bao nhiêu tuổi tại thời điểm cuộc sinh đang được ghi nhận?",
        "Nhập tuổi tròn, không phải năm sinh. Nếu không biết tuổi cha, chọn Chưa biết và đối chiếu chỉ báo thiếu tuổi cha.",
        unit="tuổi", minimum=9, maximum=98, page=17),
    "x_precare5": guide("Hồ sơ chuẩn hóa xếp thời điểm bắt đầu khám thai vào nhóm nào?",
        "Đây là nhóm dẫn xuất từ thời điểm khám thai. Chỉ nhập mã x_precare5 đã được pipeline tạo; không nhập số tháng vào ô này. Chưa có mã đã xác minh: Chưa biết.", manual=True),
    "rf_inftr": guide("Thai kỳ này có sử dụng điều trị hỗ trợ sinh sản không?",
        "Đối chiếu hồ sơ điều trị hỗ trợ sinh sản của thai kỳ hiện tại, không chỉ tiền sử đã từng điều trị hiếm muộn."),
    "mager9": guide("Tuổi mẹ tại thời điểm cuộc sinh thuộc nhóm nào?",
        "Chọn nhóm khớp tuổi mẹ, không nhập số tuổi vào mã nhóm này.",
        choices=options(["Dưới 15 tuổi", "15–19 tuổi", "20–24 tuổi", "25–29 tuổi", "30–34 tuổi", "35–39 tuổi", "40–44 tuổi", "45–49 tuổi", "50–54 tuổi"]), page=13),
    "rf_cesarn": guide("Trước lần sinh này, chị đã sinh mổ bao nhiêu lần?",
        "Nhập số lần, không chọn Có/Không. Chưa từng sinh mổ: 0; không tính cuộc sinh hiện tại.",
        unit="lần", minimum=0, maximum=30, page=27),
    "mar_p": guide("Trên giấy tờ nguồn, quan hệ cha con đã được ghi nhận chưa?",
        "Mã MAR_P gốc là ký tự; pipeline đã chuyển thành số. Không suy ra Có = 1. Chỉ nhập mã số sau chuẩn hóa đã xác minh, nếu chưa có thì chọn Chưa biết.", manual=True),
    "father_age_missing": guide("Hồ sơ có thiếu thông tin tuổi cha của bé không?",
        "Đây là chỉ báo về dữ liệu: Thiếu tuổi cha = 1; Đã biết tuổi cha = 0. Không nhập tuổi của cha vào trường này.",
        choices=[{"value": 0, "label": "Đã biết tuổi cha"}, {"value": 1, "label": "Thiếu thông tin tuổi cha"}]),
    "priorlive": guide("Trong những người con sinh sống trước đây, hiện chị còn bao nhiêu người con đang sống?",
        "Không tính bé của thai kỳ hiện tại. Đây là số con từ các lần sinh trước hiện còn sống, không phải tổng số lần mang thai.",
        unit="người con", minimum=0, maximum=30, page=20),
    "fhisp_r": guide("Hồ sơ ghi nguồn gốc Hispanic của cha của bé như thế nào?",
        "Hispanic là nguồn gốc theo phân loại NVSS, khác với chủng tộc và quốc tịch. Chỉ chọn khi được ghi nhận rõ trong hồ sơ.", choices=HISPANIC, page=19),
    "frace6": guide("Cha của bé tự khai nhóm race nào trong hồ sơ NVSS?",
        "Chọn theo hồ sơ tự khai; không suy đoán từ họ tên. Nếu chưa có thông tin tương ứng thì chọn Chưa biết.",
        choices=RACE6 + [{"value": 9, "label": "Không rõ trong hồ sơ nguồn"}], page=18),
    "mhisp_r": guide("Hồ sơ ghi nguồn gốc Hispanic của mẹ như thế nào?",
        "Đối chiếu nguồn gốc tự khai trong hồ sơ, độc lập với trường race của mẹ.", choices=HISPANIC, page=16),
    "mrace6": guide("Mẹ tự khai nhóm race nào trong hồ sơ NVSS (6 nhóm)?",
        "Đối chiếu cùng hồ sơ được dùng cho nhóm race chi tiết; không mặc định một mã từ quốc tịch.", choices=RACE6, page=15),
    "mager": guide("Chị bao nhiêu tuổi tại thời điểm cuộc sinh đang được ghi nhận?",
        "Nhập tuổi tròn theo hồ sơ. Mã NVSS: 10–12 tuổi ghi 12; từ 50 tuổi trở lên ghi 50. Không nhập năm sinh.",
        unit="tuổi (mã NVSS)", minimum=12, maximum=50, page=12),
    "mbrace": guide("Hồ sơ chuẩn hóa ghi mã nhóm race kết hợp của mẹ là bao nhiêu?",
        "Đây là biến tổng hợp từ dữ liệu race. Không sao chép mã từ mrace6/mrace15 khi chưa xác minh quy tắc; chưa có mã thì chọn Chưa biết.", manual=True),
    "mrace15": guide("Mẹ tự khai nhóm race chi tiết nào trong hồ sơ NVSS (15 nhóm)?",
        "Chọn đúng nhóm tự khai. Nhóm Vietnamese của NVSS là một mục dữ liệu riêng; không suy ra từ quốc tịch hoặc nơi cư trú.", choices=RACE15, page=15),
    "mbstate_rec": guide("Mẹ được sinh tại Hoa Kỳ hay ngoài Hoa Kỳ?",
        "Hỏi nơi sinh của mẹ, không phải nơi sinh của bé, quốc tịch hoặc nơi đang sống.",
        choices=options(["Sinh tại Hoa Kỳ (50 bang)", "Sinh ngoài Hoa Kỳ", "Không rõ trong hồ sơ nguồn"]), page=13),
}
