"""API tests. Synthetic predictors below isolate the HTTP response contract."""
import json

import pytest
from fastapi.testclient import TestClient

from api.main import create_app
from api.runtime import BINARY_FEATURES, ModelRuntime

TOKEN = "test-only-internal-token"
HEADERS = {"X-Prediction-Token": TOKEN}


@pytest.fixture(scope="module")
def runtime():
    return ModelRuntime(load_builtin=False)


@pytest.fixture
def client(runtime):
    with TestClient(create_app(runtime, TOKEN)) as client:
        yield client


def payload(runtime):
    return {"modelSha256": runtime.sha256, "features": dict(zip(runtime.features, map(float, runtime.checkpoint["median"]))) }


def test_checkpoint_metadata(client, runtime):
    response = client.get("/model", headers=HEADERS)
    assert response.status_code == 200
    data = response.json()["data"]
    assert data["modelSha256"] == "1a673a52f4b280ffefb6b2a346d2c8307df502804a0ea26a92a634e74943da70"
    assert [v["key"] for v in data["features"]] == runtime.features
    assert len(data["features"]) == 32
    assert data["threshold"] == pytest.approx(0.4809117019176483)
    assert data["scoreMeaning"] == "uncalibrated_model_score"
    assert data["status"] == "not_loaded"
    assert not data["ready"]
    assert response.headers["Cache-Control"] == "no-store"
    fields = {field["key"]: field for field in data["features"]}
    assert {key for key, field in fields.items() if field["valueType"] == "binary"} == BINARY_FEATURES
    assert fields["rf_cesarn"]["valueType"] == "number"
    assert fields["dmar"]["valueType"] == "number"
    assert all(field["guide"]["question"] and field["guide"]["instruction"] for field in fields.values())
    assert fields["rf_cesarn"]["guide"]["unit"] == "lần"
    assert fields["illb_r"]["guide"]["specialValues"] == [{"value": 888, "label": "Chưa từng sinh con sống / không áp dụng"}]
    assert fields["mar_p"]["guide"]["inputKind"] == "code"
    assert fields["mbrace"]["guide"]["inputKind"] == "code"
    assert fields["x_precare5"]["guide"]["inputKind"] == "code"
    assert [option["value"] for option in fields["dmar"]["guide"]["options"]] == [1, 2]
    assert [option["value"] for option in fields["pay_rec"]["guide"]["options"]] == [1, 2, 3, 4, 9]


def test_liveness_is_distinct_from_readiness(client):
    assert client.get("/health").status_code == 200
    assert client.get("/ready", headers=HEADERS).status_code == 503


@pytest.mark.parametrize("path,method", [("/model", "get"), ("/ready", "get"), ("/predict", "post")])
@pytest.mark.parametrize("headers", [{}, {"X-Prediction-Token": "incorrect"}])
def test_internal_auth(client, path, method, headers):
    assert getattr(client, method)(path, headers=headers).status_code == 401


def test_unloaded_model_never_produces_a_score(client, runtime):
    response = client.post("/predict", json=payload(runtime), headers=HEADERS)
    assert response.status_code == 503
    assert response.json()["detail"]["code"] == "MODEL_NOT_READY"
    assert "score" not in response.text


@pytest.mark.parametrize("value", [True, "30", [], {}])
def test_rejects_coercion(client, runtime, value):
    body = payload(runtime)
    body["features"]["mager"] = value
    response = client.post("/predict", json=body, headers=HEADERS)
    assert response.status_code == 422
    assert "input" not in response.json()["detail"]


def test_missing_or_extra_features(client, runtime):
    body = payload(runtime)
    del body["features"]["mager"]
    assert client.post("/predict", json=body, headers=HEADERS).status_code == 422
    body["features"]["not_a_feature"] = 30
    assert client.post("/predict", json=body, headers=HEADERS).status_code == 422


def test_unknown_values_require_explicit_null_and_some_known_data(client, runtime):
    body = payload(runtime)
    body["features"] = dict.fromkeys(runtime.features)
    assert client.post("/predict", json=body, headers=HEADERS).status_code == 422
    body["features"]["mager"] = 30
    assert client.post("/predict", json=body, headers=HEADERS).status_code == 503


@pytest.mark.parametrize("value", ["NaN", "Infinity", "-Infinity", "1000001"])
def test_non_finite_or_extreme_values(client, runtime, value):
    body = payload(runtime)
    body["features"]["mager"] = "REPLACE"
    raw = json.dumps(body).replace('"REPLACE"', value)
    assert client.post("/predict", content=raw, headers={**HEADERS, "Content-Type": "application/json"}).status_code == 422


def test_unknown_top_level_fields_rejected(client, runtime):
    body = {**payload(runtime), "patientName": "do-not-echo-patient"}
    response = client.post("/predict", json=body, headers=HEADERS)
    assert response.status_code == 422
    assert "do-not-echo-patient" not in response.text


def test_model_version_mismatch(client, runtime):
    body = payload(runtime)
    body["modelSha256"] = "0" * 64
    response = client.post("/predict", json=body, headers=HEADERS)
    assert response.status_code == 409


@pytest.mark.parametrize("key", sorted(BINARY_FEATURES))
@pytest.mark.parametrize("value", [-1, 0.5, 2])
def test_binary_indicators_reject_non_binary_codes(client, runtime, key, value):
    body = payload(runtime)
    body["features"][key] = value
    response = client.post("/predict", json=body, headers=HEADERS)
    assert response.status_code == 422
    assert key in response.json()["detail"]["message"]


def test_counts_and_unverified_recodes_are_not_treated_as_binary(client, runtime):
    body = payload(runtime)
    body["features"]["rf_cesarn"] = 2
    body["features"]["dmar"] = 2
    # Schema is valid; this test's unloaded model then returns unavailable.
    assert client.post("/predict", json=body, headers=HEADERS).status_code == 503


@pytest.mark.parametrize("offset,classification", [(-0.01, "BELOW_THRESHOLD"), (0, "ABOVE_THRESHOLD"), (0.01, "ABOVE_THRESHOLD")])
def test_synthetic_predictor_response_contract(runtime, monkeypatch, offset, classification):
    synthetic = ModelRuntime()
    monkeypatch.setattr(synthetic, "predictor", lambda _: runtime.threshold + offset)
    body = payload(runtime)
    body["features"]["feduc"] = None
    with TestClient(create_app(synthetic, TOKEN)) as client:
        response = client.post("/predict", json=body, headers=HEADERS)
    assert response.status_code == 200
    data = response.json()["data"]
    assert data["classification"] == classification
    assert data["unknownFeatures"] == ["feduc"]
    assert data["scoreMeaning"] == "uncalibrated_model_score"
    assert data["threshold"] == runtime.threshold
    assert "features" not in data
    assert "riskPercentage" not in data
    assert data["createdAt"].endswith("+00:00")


def test_invalid_predictor_output_is_not_returned(runtime, monkeypatch):
    synthetic = ModelRuntime()
    monkeypatch.setattr(synthetic, "predictor", lambda _: float("nan"))
    with TestClient(create_app(synthetic, TOKEN)) as client:
        response = client.post("/predict", json=payload(runtime), headers=HEADERS)
    assert response.status_code == 503
    assert response.json()["detail"]["code"] == "INFERENCE_FAILED"


