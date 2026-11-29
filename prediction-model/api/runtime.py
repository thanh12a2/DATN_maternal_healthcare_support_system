"""Load the supplied checkpoint and the MAII inference code from its notebook."""
from __future__ import annotations

import hashlib
import math
import threading
from pathlib import Path

import numpy as np
import torch
from .maii import MAIIPredictor
from .feature_guide import FEATURE_GUIDES
from .report import ablation_cases, build_report

DEFAULT_CHECKPOINT = Path(__file__).resolve().parents[1] / "MAII_v1_rerun/NAT2024_MAIIv1_FULL_MODEL.pt"
MODEL_NOTE = (
    "Điểm MAII-v1 chưa được hiệu chỉnh thành xác suất sinh non. "
    "Kết quả hỗ trợ đánh giá của bác sĩ, không thay thế chẩn đoán."
)
NOT_READY = "Mô hình chưa được nạp. Vui lòng thử lại sau hoặc liên hệ quản trị hệ thống."

# Manuscript §3.4 and Table 9: these yes/no indicators are explicitly 0/1.
# DMAR is left numeric because its prepared-file coding is not documented here.
# RF_CESARN is a count, not the separate binary RF_CESAR variable.
BINARY_FEATURES = frozenset({
    "no_risks", "rf_ppterm", "rf_ghype", "rf_phype", "precare_1st_tri",
    "rf_pdiab", "rf_inftr", "father_age_missing",
})

# Labels describe the checkpoint's column names; they do not define a codebook.
# In particular, x_* and recoded fields must be confirmed by the training author.
LABELS = {
    "x_previs": ("Chăm sóc thai", "Số lần khám thai (biến xử lý)"),
    "no_risks": ("Tiền sử và bệnh lý", "Chỉ báo không có yếu tố nguy cơ"),
    "rf_ppterm": ("Tiền sử và bệnh lý", "Tiền sử sinh non"),
    "rf_ghype": ("Tiền sử và bệnh lý", "Tăng huyết áp thai kỳ"),
    "rf_phype": ("Tiền sử và bệnh lý", "Tăng huyết áp trước thai kỳ"),
    "x_precare": ("Chăm sóc thai", "Thời điểm bắt đầu khám thai (biến xử lý)"),
    "mracehisp": ("Thông tin mã hóa", "Nhóm chủng tộc / nguồn gốc của mẹ"),
    "precare_1st_tri": ("Chăm sóc thai", "Khám thai trong tam cá nguyệt đầu"),
    "x_cig_3": ("Chăm sóc thai", "Hút thuốc tam cá nguyệt 3 (biến xử lý)"),
    "illb_r": ("Tiền sử và bệnh lý", "Khoảng cách lần sinh sống trước (mã)"),
    "feduc": ("Thông tin mã hóa", "Trình độ học vấn cha (mã)"),
    "rf_pdiab": ("Tiền sử và bệnh lý", "Đái tháo đường trước thai kỳ"),
    "dmar": ("Thông tin mã hóa", "Tình trạng hôn nhân (mã)"),
    "meduc": ("Thông tin mã hóa", "Trình độ học vấn mẹ (mã)"),
    "cig_1": ("Chăm sóc thai", "Hút thuốc tam cá nguyệt 1 (mã)"),
    "pay_rec": ("Thông tin mã hóa", "Nguồn thanh toán (mã)"),
    "fagecomb": ("Thông tin mã hóa", "Tuổi cha (biến kết hợp)"),
    "x_precare5": ("Chăm sóc thai", "Nhóm bắt đầu khám thai (biến xử lý)"),
    "rf_inftr": ("Tiền sử và bệnh lý", "Điều trị hỗ trợ sinh sản"),
    "mager9": ("Thông tin mã hóa", "Nhóm tuổi mẹ (mã)"),
    "rf_cesarn": ("Tiền sử và bệnh lý", "Số lần sinh mổ trước (mã)"),
    "mar_p": ("Thông tin mã hóa", "Ghi nhận quan hệ cha con (mã)"),
    "father_age_missing": ("Thông tin mã hóa", "Chỉ báo thiếu tuổi cha"),
    "priorlive": ("Tiền sử và bệnh lý", "Số con từ lần sinh trước hiện còn sống"),
    "fhisp_r": ("Thông tin mã hóa", "Nguồn gốc Hispanic của cha (mã)"),
    "frace6": ("Thông tin mã hóa", "Nhóm chủng tộc cha, 6 nhóm"),
    "mhisp_r": ("Thông tin mã hóa", "Nguồn gốc Hispanic của mẹ (mã)"),
    "mrace6": ("Thông tin mã hóa", "Nhóm chủng tộc mẹ, 6 nhóm"),
    "mager": ("Thông tin mã hóa", "Tuổi mẹ (mã huấn luyện)"),
    "mbrace": ("Thông tin mã hóa", "Chủng tộc mẹ (biến kết hợp)"),
    "mrace15": ("Thông tin mã hóa", "Nhóm chủng tộc mẹ, 15 nhóm"),
    "mbstate_rec": ("Thông tin mã hóa", "Nơi sinh của mẹ (mã)"),
}


def load_checkpoint(path: Path) -> dict:
    # Only the NumPy types actually present in this locally supplied artifact
    # are allowed, while torch retains its restricted weights-only unpickler.
    with torch.serialization.safe_globals([
        np._core.multiarray._reconstruct, np._core.multiarray.scalar,
        np.ndarray, np.dtype, np.dtypes.Float32DType, np.dtypes.Float64DType,
    ]):
        return torch.load(path, map_location="cpu", weights_only=True)


class InvalidFeatures(ValueError):
    pass


class ModelUnavailable(RuntimeError):
    pass


class ModelRuntime:
    def __init__(self, path: Path = DEFAULT_CHECKPOINT, *, load_builtin: bool = True):
        self.sha256 = hashlib.sha256(path.read_bytes()).hexdigest()
        self.checkpoint = load_checkpoint(path)
        self.features = list(self.checkpoint["features"])
        self.threshold = float(self.checkpoint["val_selected_threshold"])
        if (len(self.features) != 32 or len(set(self.features)) != 32
                or not all(isinstance(k, str) for k in self.features)
                or not 0 < self.threshold < 1):
            raise ValueError("Invalid checkpoint metadata")
        for key in ("median", "iqr"):
            values = np.asarray(self.checkpoint[key])
            if values.shape != (32,) or not np.isfinite(values).all():
                raise ValueError(f"Invalid checkpoint {key}")
        if np.any(np.asarray(self.checkpoint["iqr"]) <= 0):
            raise ValueError("Invalid checkpoint iqr")
        self.predictor = None
        self.lock = threading.Lock()
        self.status = "not_loaded"
        self.reason = NOT_READY
        if load_builtin:
            self.predictor = MAIIPredictor(self.checkpoint)
            self.status = "ready"
            self.reason = None

    def validate_features(self, values: dict) -> dict:
        missing = set(self.features) - values.keys()
        extra = values.keys() - set(self.features)
        if missing or extra:
            raise InvalidFeatures(
                "Sai danh sách đầu vào. Thiếu: " + ", ".join(sorted(missing))
                + "; không hỗ trợ: " + ", ".join(sorted(extra))
            )
        for key, value in values.items():
            if value is None:
                continue
            if type(value) not in (int, float) or not math.isfinite(value):
                raise InvalidFeatures(f"{key}: cần số hữu hạn hoặc null khi chưa biết.")
            if abs(value) > 1_000_000:
                raise InvalidFeatures(f"{key}: giá trị vượt giới hạn đầu vào.")
            if key in BINARY_FEATURES and value not in (0, 1):
                raise InvalidFeatures(f"{key}: chỉ nhận 0 (Không), 1 (Có) hoặc null khi chưa biết.")
        if all(v is None for v in values.values()):
            raise InvalidFeatures("Cần nhập dữ liệu; không thể dự đoán khi tất cả đầu vào đều chưa biết.")
        return {key: values[key] for key in self.features}

    @staticmethod
    def _score(value) -> float:
        score = float(value)
        if not math.isfinite(score) or not 0 <= score <= 1:
            raise ValueError("Invalid model score")
        return score

    def predict(self, values: dict) -> float:
        values = self.validate_features(values)
        if self.predictor is None:
            raise ModelUnavailable(self.reason)
        with self.lock, torch.inference_mode():
            return self._score(self.predictor(values))

    @staticmethod
    def metadata_label(key: str) -> str:
        return LABELS.get(key, ("Thông tin mã hóa", key))[1]

    def assess(self, values: dict) -> tuple[float, dict]:
        values = self.validate_features(values)
        if self.predictor is None:
            raise ModelUnavailable(self.reason)
        cases, descriptors = ablation_cases(values)
        with self.lock, torch.inference_mode():
            # Keep the original scalar execution for the reported score.
            score = self._score(self.predictor(values))
            if hasattr(self.predictor, "predict_batch"):
                masked = self.predictor.predict_batch(cases)
            else:
                masked = [self.predictor(case) for case in cases]
            masked = [self._score(value) for value in masked]
        return score, build_report(self, values, score, descriptors, masked)

    def metadata(self) -> dict:
        return {
            "modelId": "MAII-v1-NAT2024", "modelSha256": self.sha256,
            "status": self.status, "ready": self.predictor is not None,
            "reason": self.reason, "threshold": self.threshold,
            "scoreMeaning": "uncalibrated_model_score", "note": MODEL_NOTE,
            "features": [
                {"key": key, "group": LABELS.get(key, ("Thông tin mã hóa", key))[0],
                 "label": LABELS.get(key, ("Thông tin mã hóa", key))[1],
                 "valueType": "binary" if key in BINARY_FEATURES else "number",
                 "guide": FEATURE_GUIDES.get(key),
                 "encoding": "training_numeric_code", "nullable": True}
                for key in self.features
            ],
        }
