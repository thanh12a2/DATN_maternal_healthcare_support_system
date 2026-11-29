"""MAII-v1, transcribed from training notebook cell 14 without architectural changes.

Source: cdc-2024-traditional-maii-v1-rerun (1).ipynb, MAIIV1FullMetrics,
MAIIResidualBlock and maii_robust_transform. Tests compare against the actual
notebook definitions, executed in isolation (never its training cells).
"""
from __future__ import annotations

import numpy as np
import torch
from torch import nn


class MAIIResidualBlock(nn.Module):
    def __init__(self, channels):
        super().__init__()
        self.block = nn.Sequential(
            nn.Conv2d(channels, channels, kernel_size=3, padding=1, bias=False),
            nn.BatchNorm2d(channels), nn.ReLU(inplace=True),
            nn.Conv2d(channels, channels, kernel_size=3, padding=1, bias=False),
            nn.BatchNorm2d(channels),
        )
        self.relu = nn.ReLU(inplace=True)

    def forward(self, x):
        return self.relu(x + self.block(x))


class MAIIV1FullMetrics(nn.Module):
    def __init__(self):
        super().__init__()
        self.stem = nn.Sequential(
            nn.Conv2d(4, 32, kernel_size=3, padding=1, bias=False),
            nn.BatchNorm2d(32), nn.ReLU(inplace=True),
        )
        self.stage1 = nn.Sequential(MAIIResidualBlock(32), nn.MaxPool2d(2))
        self.stage2 = nn.Sequential(
            nn.Conv2d(32, 64, kernel_size=3, padding=1, bias=False),
            nn.BatchNorm2d(64), nn.ReLU(inplace=True),
            MAIIResidualBlock(64), nn.MaxPool2d(2),
        )
        self.stage3 = nn.Sequential(
            nn.Conv2d(64, 128, kernel_size=3, padding=1, bias=False),
            nn.BatchNorm2d(128), nn.ReLU(inplace=True), MAIIResidualBlock(128),
        )
        self.pool = nn.AdaptiveAvgPool2d((1, 1))
        self.head = nn.Sequential(nn.Flatten(), nn.Dropout(0.20), nn.Linear(128, 1))

    def make_image(self, x, m):
        xi, xj = x.unsqueeze(2), x.unsqueeze(1)
        mi, mj = m.unsqueeze(2), m.unsqueeze(1)
        return torch.stack([
            (xi + xj) / 2.0,
            xi * xj,
            torch.abs(xi - xj),
            torch.maximum(mi, mj),
        ], dim=1)

    def forward(self, x, m):
        x = self.make_image(x, m)
        x = self.stem(x)
        x = self.stage1(x)
        x = self.stage2(x)
        x = self.stage3(x)
        x = self.pool(x)
        return self.head(x).squeeze(1)


def robust_transform(raw: np.ndarray, median: np.ndarray, iqr: np.ndarray):
    missingness = np.isnan(raw).astype(np.float32)
    scaled = (raw - median[None, :]) / iqr[None, :]
    scaled = np.clip(scaled, -6.0, 6.0)
    scaled = np.nan_to_num(scaled, nan=0.0, posinf=6.0, neginf=-6.0)
    return scaled.astype(np.float32), missingness.astype(np.float32)


class MAIIPredictor:
    def __init__(self, checkpoint: dict):
        self.features = list(checkpoint['features'])
        self.median = np.asarray(checkpoint['median'], dtype=np.float32)
        self.iqr = np.asarray(checkpoint['iqr'], dtype=np.float32)
        self.model = MAIIV1FullMetrics().cpu()
        self.model.load_state_dict(checkpoint['model_state_dict'], strict=True)
        self.model.eval()

    def __call__(self, values: dict) -> float:
        return self.predict_batch([values])[0]

    def predict_batch(self, rows: list[dict]) -> list[float]:
        raw = np.array([[np.nan if row[key] is None else row[key] for key in self.features]
                        for row in rows], dtype=np.float32)
        with torch.inference_mode():
            # Bound activation memory when explaining all 32 fields at once.
            scores = []
            for chunk in range(0, len(raw), 8):
                scaled, missingness = robust_transform(raw[chunk:chunk + 8], self.median, self.iqr)
                logits = self.model(torch.from_numpy(scaled), torch.from_numpy(missingness))
                scores.extend(torch.sigmoid(logits).tolist())
            return scores
