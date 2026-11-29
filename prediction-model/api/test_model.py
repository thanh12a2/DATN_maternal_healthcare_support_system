"""Compare the production model against isolated definitions from the supplied notebook."""
import ast
import json
from pathlib import Path

import numpy as np
import pytest
import torch
from torch import nn
from fastapi.testclient import TestClient

from api.main import create_app
from api.maii import robust_transform
from api.runtime import ModelRuntime


@pytest.fixture(scope="module")
def model():
    torch.set_num_threads(2)
    return ModelRuntime()


@pytest.fixture(scope="module")
def notebook_reference(model):
    notebook = next(Path(__file__).resolve().parents[1].glob("cdc*.ipynb"))
    cells = json.loads(notebook.read_text(encoding="utf-8"))["cells"]
    source = next("".join(cell["source"]) for cell in cells
                  if cell["cell_type"] == "code" and "class MAIIV1FullMetrics" in "".join(cell["source"]))
    tree = ast.parse(source)
    names = {"MAIIResidualBlock", "MAIIV1FullMetrics", "maii_robust_transform"}
    definitions = [node for node in tree.body if isinstance(node, (ast.ClassDef, ast.FunctionDef)) and node.name in names]
    assert len(definitions) == 3
    namespace = {"torch": torch, "nn": nn, "np": np,
                 "maii_median": model.checkpoint["median"], "maii_iqr": model.checkpoint["iqr"]}
    # No imports, training loops, dataset access, plotting or notebook side effects.
    exec(compile(ast.Module(body=definitions, type_ignores=[]), str(notebook), "exec"), namespace)
    reference = namespace["MAIIV1FullMetrics"]().cpu().eval()
    reference.load_state_dict(model.checkpoint["model_state_dict"], strict=True)
    return reference, namespace["maii_robust_transform"]


@pytest.mark.parametrize("case", ["median", "missing", "clipped", "mixed"])
def test_real_checkpoint_matches_original_notebook(model, notebook_reference, case):
    reference, original_transform = notebook_reference
    median = np.asarray(model.checkpoint["median"], dtype=np.float32)
    raw = median[None, :].copy()
    if case == "missing":
        raw[0, ::2] = np.nan
    if case == "clipped":
        raw[0, ::2] = 1e5
        raw[0, 1::2] = -1e5
    if case == "mixed":
        raw += np.random.default_rng(42).normal(0, 3, raw.shape).astype(np.float32)
        raw[0, [3, 8, 17]] = np.nan
    expected_x, expected_m = original_transform(raw)
    actual_x, actual_m = robust_transform(raw, model.checkpoint["median"], model.checkpoint["iqr"])
    np.testing.assert_array_equal(actual_x, expected_x)
    np.testing.assert_array_equal(actual_m, expected_m)
    values = {key: None if np.isnan(raw[0, i]) else float(raw[0, i]) for i, key in enumerate(model.features)}
    with torch.inference_mode():
        expected_score = float(torch.sigmoid(reference(torch.from_numpy(expected_x), torch.from_numpy(expected_m)))[0])
    # Test transform/network equivalence even for stress vectors that the public
    # API intentionally rejects as invalid binary codes.
    assert model.predictor(values) == pytest.approx(expected_score, abs=1e-6)


def test_missingness_is_recorded_before_median_imputation(model):
    median = np.asarray(model.checkpoint["median"], dtype=np.float32)
    raw = median[None, :].copy()
    raw[0, 0] = np.nan
    scaled, mask = robust_transform(raw, median, model.checkpoint["iqr"])
    assert scaled[0, 0] == 0
    assert mask[0, 0] == 1
    assert mask[0, 1] == 0
    image = model.predictor.model.make_image(torch.from_numpy(scaled), torch.from_numpy(mask))
    assert list(image.shape) == [1, 4, 32, 32]
    assert image[0, 3, 0, 10] == 1
    assert image[0, 3, 10, 10] == 0


def test_real_model_is_deterministic_and_order_independent(model):
    values = dict(zip(model.features, map(float, model.checkpoint["median"])))
    score = model.predict(values)
    assert model.predict(dict(reversed(list(values.items())))) == score
    assert model.predict(values) == score
    assert not model.predictor.model.training


def test_checkpoint_feature_order_matches_training_notebook(model):
    notebook = next(Path(__file__).resolve().parents[1].glob("cdc*.ipynb"))
    cells = json.loads(notebook.read_text(encoding="utf-8"))["cells"]
    source = next("".join(cell["source"]) for cell in cells
                  if cell["cell_type"] == "code" and "TOP32_FALLBACK =" in "".join(cell["source"]))
    assignment = next(node for node in ast.parse(source).body
                      if isinstance(node, ast.Assign)
                      and any(isinstance(target, ast.Name) and target.id == "TOP32_FALLBACK" for target in node.targets))
    assert model.features == ast.literal_eval(assignment.value)


def test_network_size_matches_manuscript(model):
    # Manuscript §3.6/Table 7 states 481,857 trainable parameters.
    assert sum(parameter.numel() for parameter in model.predictor.model.parameters()) == 481_857


def test_real_api_prediction_uses_original_weights_and_threshold(model):
    # Synthetic feature values, real model execution; not a clinical patient case.
    values = dict(zip(model.features, map(float, model.checkpoint["median"])))
    values["mager"] = 30.0
    values["feduc"] = None
    with TestClient(create_app(model, "test-only")) as client:
        headers = {"X-Prediction-Token": "test-only"}
        assert client.get("/ready", headers=headers).status_code == 200
        response = client.post("/predict", headers=headers, json={"modelSha256": model.sha256, "features": values})
    assert response.status_code == 200
    result = response.json()["data"]
    assert result["score"] == model.predict(values)
    assert result["threshold"] == model.threshold
    assert result["unknownFeatures"] == ["feduc"]
    assert result["classification"] == ("ABOVE_THRESHOLD" if result["score"] >= model.threshold else "BELOW_THRESHOLD")
