"""Versioned, deterministic report; no generated diagnoses or invented averages.

Reference statistics are checkpoint TRAIN preprocessing statistics, not local
clinical ranges. Ablation replaces raw inputs by NaN, exercising the original
missingness channel as well as median imputation. Deltas are non-additive.
"""
from __future__ import annotations

from .feature_guide import FEATURE_GUIDES

CDC_PRETERM = "https://www.cdc.gov/maternal-infant-health/preterm-birth/"
ABLATION_SOURCE = "https://captum.ai/api/feature_ablation.html"
WHO_PRETERM = "https://www.who.int/news-room/fact-sheets/detail/preterm-birth"
OUTLIER_DISTANCE = 3.0
EFFECT_TOLERANCE = 1e-6
REVIEW_HINTS = {
    "x_previs": "Số lần khám phụ thuộc thời điểm thai kỳ và độ đầy đủ của sổ khám. Giá trị thấp không tự chứng minh thiếu chăm sóc; mô hình dùng hồ sơ sinh.",
    "x_precare": "Xác minh tháng thai kỳ bắt đầu khám, không dùng tháng dương lịch; đối chiếu chỉ báo tam cá nguyệt đầu và mã converter.",
    "x_cig_3": "Xác minh điếu/ngày, không nhầm với bao/ngày. Nếu chưa tới tam cá nguyệt III, ghi Chưa biết thay vì Không hút; đối chiếu converter.",
    "cig_1": "Xác minh điếu/ngày và đúng tam cá nguyệt I; 98 là mã từ 98 điếu trở lên, không nhất thiết là số đo chính xác.",
    "fagecomb": "Xác minh tuổi tại cuộc sinh, không nhầm năm sinh; đối chiếu chỉ báo thiếu tuổi cha và mã nguồn.",
    "mager": "Xác minh tuổi tại cuộc sinh và nhóm tuổi; mã 12/50 có thể đại diện cho nhóm tuổi bị gộp trong NVSS.",
    "rf_cesarn": "Xác minh số lần sinh mổ trước, không tính cuộc sinh hiện tại và không nhầm với tổng số lần mang thai.",
    "priorlive": "Đây là số con từ các lần sinh trước hiện còn sống; không phải tổng số lần mang thai hay số con tính cả thai kỳ hiện tại.",
}

# Mutually exclusive groups keep redundant encodings together. These are
# explanation groups, not feature importance learned during training.
GROUPS = [
    ("maternal_age", "Tuổi mẹ và nhóm tuổi", ["mager", "mager9"]),
    ("prenatal_care", "Chăm sóc thai", ["x_previs", "x_precare", "x_precare5", "precare_1st_tri"]),
    ("history", "Tiền sử và bệnh lý được ghi nhận", ["no_risks", "rf_ppterm", "rf_ghype", "rf_phype", "rf_pdiab", "rf_inftr"]),
    ("tobacco", "Thông tin hút thuốc", ["cig_1", "x_cig_3"]),
    ("obstetric_history", "Lịch sử sinh và số con", ["illb_r", "rf_cesarn", "priorlive"]),
    ("father_age", "Tuổi cha và chỉ báo thiếu tuổi", ["fagecomb", "father_age_missing"]),
    ("maternal_background", "Các mã nguồn gốc và nơi sinh của mẹ", ["mracehisp", "mhisp_r", "mrace6", "mbrace", "mrace15", "mbstate_rec"]),
    ("paternal_background", "Các mã nguồn gốc của cha", ["fhisp_r", "frace6"]),
    ("social", "Học vấn, hôn nhân và thanh toán", ["feduc", "meduc", "dmar", "pay_rec", "mar_p"]),
]


def ablation_cases(values: dict) -> tuple[list[dict], list[tuple[str, str, str, list[str]]]]:
    descriptors = [("feature", key, key, [key]) for key, value in values.items() if value is not None]
    descriptors += [("group", key, label, keys) for key, label, keys in GROUPS
                    if any(values[k] is not None for k in keys)]
    return [{**values, **dict.fromkeys(keys)} for _, _, _, keys in descriptors], descriptors


def display_value(key: str, value: float | None) -> str:
    if value is None:
        return "Chưa biết"
    guide = FEATURE_GUIDES[key]
    for option in guide.get("options", []) + guide.get("specialValues", []):
        if value == option["value"]:
            return option["label"]
    return f"{value:g}" + (f" {guide['unit']}" if guide.get("unit") else " (mã)")


def quality_findings(values: dict) -> list[dict]:
    findings = []

    def add(code, keys, message):
        findings.append({"code": code, "featureKeys": keys, "message": message})

    for key, value in values.items():
        guide = FEATURE_GUIDES[key]
        if value is None:
            continue
        if guide["inputKind"] == "code":
            add("UNVERIFIED_ENCODING", [key], f"{key}: mã sau converter chưa được xác minh; không diễn giải như đại lượng lâm sàng.")
        elif guide.get("options"):
            if value not in [o["value"] for o in guide["options"]]:
                add("OUTSIDE_CODEBOOK", [key], f"{key}: mã không thuộc danh sách lựa chọn đã đối chiếu; cần kiểm tra nguồn dữ liệu.")
        elif value not in [o["value"] for o in guide.get("specialValues", [])]:
            if (not float(value).is_integer() or value < guide.get("minimum", value)
                    or value > guide.get("maximum", value)):
                add("OUTSIDE_INPUT_RANGE", [key], f"{key}: ngoài miền nhập liệu thông thường hoặc không phải số nguyên; đây không phải ngưỡng bệnh lý.")
    positive = [k for k in ("rf_ppterm", "rf_ghype", "rf_phype", "rf_pdiab", "rf_inftr") if values[k] == 1]
    if values["no_risks"] == 1 and positive:
        add("CONFLICTING_RISK_HISTORY", ["no_risks", *positive], "Đã chọn không có yếu tố nguy cơ nhưng đồng thời ghi nhận bệnh lý hoặc tiền sử; cần đối chiếu hồ sơ.")
    if values["fagecomb"] is not None and values["father_age_missing"] == 1:
        add("CONFLICTING_FATHER_AGE", ["fagecomb", "father_age_missing"], "Đã nhập tuổi cha nhưng chỉ báo vẫn ghi thiếu tuổi cha.")
    if values["fagecomb"] is None and values["father_age_missing"] == 0:
        add("CONFLICTING_FATHER_AGE", ["fagecomb", "father_age_missing"], "Tuổi cha chưa biết nhưng chỉ báo lại ghi đã biết tuổi cha.")
    month, first = values["x_precare"], values["precare_1st_tri"]
    if month is not None and first is not None and 0 <= month <= 10:
        if first != int(1 <= month <= 3):
            add("CONFLICTING_PRENATAL_TIMING", ["x_precare", "precare_1st_tri"], "Tháng bắt đầu khám thai không khớp chỉ báo khám trong tam cá nguyệt đầu; kiểm tra cả quy tắc converter.")
    age, band = values["mager"], values["mager9"]
    if age is not None and band is not None and 12 <= age < 50:
        expected = 1 if age < 15 else min(9, int((age - 15) // 5) + 2)
        if band != expected:
            add("CONFLICTING_MATERNAL_AGE", ["mager", "mager9"], "Tuổi mẹ không khớp nhóm tuổi mẹ; cần đối chiếu mã nguồn.")
    return findings


def clinical_observations(values: dict) -> list[dict]:
    observations = []
    for key, text, action in [
        ("rf_ppterm", "Ghi nhận tiền sử sinh non. CDC ghi nhận nhóm có tiền sử này có tỷ lệ sinh non cao hơn.", "Xác minh tuần sinh và hoàn cảnh của lần sinh trước trong hồ sơ sản khoa."),
        ("rf_ghype", "Ghi nhận tăng huyết áp thai kỳ. CDC liệt kê tăng huyết áp trong thai kỳ là yếu tố liên quan sinh non.", "Đối chiếu chẩn đoán và diễn biến; một chỉ báo Có/Không không thể hiện mức độ bệnh."),
        ("rf_phype", "Ghi nhận tăng huyết áp trước thai kỳ; cần xem xét trong bối cảnh bệnh lý huyết áp khi mang thai.", "Xác minh thời điểm chẩn đoán và hồ sơ theo dõi huyết áp."),
        ("rf_inftr", "Ghi nhận điều trị hỗ trợ sinh sản. CDC lưu ý mối liên quan với sinh non, chủ yếu qua đa thai; không suy ra mức tăng nguy cơ ở một thai phụ thai đơn.", "Xác minh phương pháp hỗ trợ sinh sản và số thai; mô hình hiện chỉ được xây dựng trên nhóm thai đơn."),
    ]:
        if values[key] == 1:
            observations.append({"featureKeys": [key], "observation": text, "review": action,
                                 "sourceTitle": "CDC — Preterm Birth", "sourceUrl": CDC_PRETERM})
    smoking = [key for key in ("cig_1", "x_cig_3") if values[key] is not None and 0 < values[key] <= 98]
    if smoking:
        observations.append({"featureKeys": smoking,
            "observation": "Ghi nhận hút thuốc. CDC liệt kê sử dụng thuốc lá là yếu tố liên quan sinh non; số điếu không tự xác định xác suất của cá nhân.",
            "review": "Xác minh số điếu/ngày và giai đoạn thai kỳ. Với x_cig_3, kiểm tra mã sau converter và thời điểm thu thập.",
            "sourceTitle": "CDC — Preterm Birth", "sourceUrl": CDC_PRETERM})
    if values["mager"] is not None and 35 < values["mager"] <= 50:
        observations.append({"featureKeys": ["mager"],
            "observation": "Tuổi mẹ được ghi nhận trên 35. CDC liệt kê nhóm mang thai trên 35 tuổi có tỷ lệ sinh non cao hơn; đây không phải ngưỡng chẩn đoán sinh non.",
            "review": "Xác minh tuổi tại thời điểm ghi nhận; mã NVSS 50 bao gồm từ 50 tuổi trở lên. Đánh giá cùng bệnh sử và diễn biến thai kỳ.",
            "sourceTitle": "CDC — Preterm Birth", "sourceUrl": CDC_PRETERM})
    if values["rf_pdiab"] == 1:
        observations.append({"featureKeys": ["rf_pdiab"],
            "observation": "Ghi nhận đái tháo đường trước thai kỳ. WHO nêu đái tháo đường trong nhóm bệnh mạn tính liên quan sinh non; chưa thể xác định nguyên nhân ở cá nhân này.",
            "review": "Đối chiếu chẩn đoán có trước thai kỳ; chỉ báo này không thể hiện mức độ kiểm soát bệnh.",
            "sourceTitle": "WHO — Preterm birth", "sourceUrl": WHO_PRETERM})
    return observations


def build_report(runtime, values: dict, score: float, descriptors: list, masked_scores: list[float]) -> dict:
    effects, groups = {}, []
    for (kind, key, label, keys), masked in zip(descriptors, masked_scores, strict=True):
        delta = score - masked
        effect = {"key": key, "label": label, "featureKeys": keys,
                  "scoreWhenHidden": masked, "delta": delta,
                  "direction": "increase" if delta > EFFECT_TOLERANCE else "decrease" if delta < -EFFECT_TOLERANCE else "negligible"}
        if kind == "feature":
            effects[key] = effect
        else:
            groups.append(effect)
    findings = quality_findings(values)
    invalid = {key for finding in findings if finding["code"] in ("OUTSIDE_CODEBOOK", "OUTSIDE_INPUT_RANGE")
               for key in finding["featureKeys"]}
    fields = []
    for i, (key, value) in enumerate(values.items()):
        guide = FEATURE_GUIDES[key]
        reference = None
        status = "missing" if value is None else "not_comparable"
        reason = "Biến phân loại hoặc mã xử lý: không so sánh lớn/nhỏ với trung vị."
        if key == "illb_r":
            reason = "Phân bố checkpoint có thể chứa mã không áp dụng 888; chưa có thống kê đã loại mã đặc biệt để so sánh số tháng."
        elif guide["inputKind"] == "number":
            median, iqr = float(runtime.checkpoint["median"][i]), float(runtime.checkpoint["iqr"][i])
            reference = {"median": median, "iqr": iqr, "mean": None}
            reason = "So với trung vị TRAIN của checkpoint; không phải chuẩn lâm sàng hoặc trung bình thai phụ Việt Nam."
            if value is not None and key not in invalid:
                distance = (value - median) / iqr
                status = "outlier" if abs(distance) >= OUTLIER_DISTANCE else "above_median" if distance > 0 else "below_median" if distance < 0 else "at_median"
                reference.update({"difference": value - median, "scaledDistance": distance})
        if key in invalid:
            status = "needs_verification"
        fields.append({"key": key, "label": runtime.metadata_label(key), "value": value,
                       "displayValue": display_value(key, value), "status": status,
                       "reference": reference, "comparisonNote": reason,
                       "reviewHint": REVIEW_HINTS.get(key), "effect": effects.get(key)})
    return {
        "version": "1.0", "referencePopulation": "TRAIN NAT2024 Hoa Kỳ, thai đơn; thống kê tiền xử lý gắn với SHA-256 của checkpoint.",
        "referenceMethod": "So sánh (giá trị − trung vị) / IQR của checkpoint trước clipping. Đánh dấu lệch xa khi trị tuyệt đối ≥ 3; đây là quy tắc rà soát dữ liệu, không phải Tukey fence, z-score hay ngưỡng bệnh lý. IQR có thể đã được pipeline thay thế khi độ phân tán bằng 0.",
        "meanAvailable": False,
        "explanationMethod": "Ẩn lần lượt từng biến và từng nhóm bằng null, rồi chạy lại chính mô hình. Chênh lệch = điểm hiện tại − điểm khi ẩn. Các nhóm giữ chung mã dẫn xuất liên quan; phép ẩn cũng thay đổi kênh thiếu dữ liệu.",
        "explanationSourceUrl": ABLATION_SOURCE,
        "limitations": [
            "Các chênh lệch không cộng lại thành điểm dự đoán; đây không phải SHAP, quan hệ nhân quả hay hiệu quả của một can thiệp điều trị.",
            "Ẩn một biến riêng có thể làm lệch quan hệ với biến dẫn xuất. Ưu tiên xem nhóm thông tin; tương tác và tương quan giữa nhóm vẫn ảnh hưởng kết quả.",
            "Không có dữ liệu TRAIN gốc, trung bình, Q1/Q3, percentile hoặc khoảng tham chiếu lâm sàng theo tuổi thai; không tự tạo những số liệu này.",
            "Biến chủng tộc, học vấn và thanh toán phản ánh mẫu dữ liệu và có thể mang thiên lệch; không diễn giải thành nguyên nhân sinh học hoặc khuyến nghị thay đổi đặc điểm cá nhân.",
            "Mô hình từ hồ sơ sinh, chưa được kiểm định cho dự đoán sớm hoặc thai phụ Việt Nam. Số lần khám thai và thông tin cuối thai kỳ phụ thuộc thời điểm ghi nhận.",
        ],
        "summary": {"knownCount": sum(v is not None for v in values.values()), "totalCount": len(values),
                    "outlierCount": sum(f["status"] == "outlier" for f in fields),
                    "aboveMedianCount": sum(f["reference"] is not None and f["reference"].get("difference", 0) > 0 for f in fields),
                    "qualityIssueCount": len(findings)},
        "fields": fields, "groupEffects": sorted(groups, key=lambda e: abs(e["delta"]), reverse=True),
        "qualityFindings": findings, "clinicalObservations": clinical_observations(values),
    }
