"""Report correctness: missing data, category codes, signed effects and real weights."""
import time

import pytest
import torch
from fastapi.testclient import TestClient

from api.main import create_app
from api.runtime import ModelRuntime


@pytest.fixture(scope="module")
def model():
    torch.set_num_threads(2)
    return ModelRuntime()


def values(model):
    return dict(zip(model.features, map(float, model.checkpoint["median"])))


def by_key(report):
    return {field["key"]: field for field in report["fields"]}


def test_outlier_rule_uses_real_train_statistics_not_mean_or_clipped_values(model):
    data = values(model)
    data.update(mager=45, priorlive=7, x_previs=24)
    _, report = model.assess(data)
    fields = by_key(report)
    assert fields["mager"]["reference"]["median"] == 30
    assert fields["mager"]["reference"]["difference"] == 15
    assert fields["mager"]["status"] == "above_median"
    # Exactly 3 checkpoint IQRs is included; not a percentile or a clinical cutoff.
    assert fields["priorlive"]["status"] == "outlier"
    assert fields["priorlive"]["reference"]["scaledDistance"] == 3
    assert fields["x_previs"]["status"] == "outlier"
    assert not report["meanAvailable"]
    assert all(f["reference"] is None or f["reference"]["mean"] is None for f in report["fields"])
    assert report["summary"]["outlierCount"] == 2


def test_categories_sentinels_and_unknown_are_not_numeric_outliers(model):
    data = values(model)
    data.update(illb_r=888, mrace15=15, meduc=9, pay_rec=9, mager=None)
    _, report = model.assess(data)
    fields = by_key(report)
    for key in ("illb_r", "mrace15", "meduc", "pay_rec"):
        assert fields[key]["reference"] is None
        assert fields[key]["status"] == "not_comparable"
    assert fields["illb_r"]["displayValue"] == "Chưa từng sinh con sống / không áp dụng"
    assert fields["mager"]["status"] == "missing"
    assert fields["mager"]["effect"] is None
    assert fields["mager"]["reference"]["median"] == 30
    assert "difference" not in fields["mager"]["reference"]


def test_real_feature_and_group_effects_match_manual_missingness_execution(model):
    data = values(model)
    data.update(no_risks=0, rf_ppterm=1, rf_ghype=1, mager=39, mager9=6)
    score, report = model.assess(data)
    assert score == model.predict(data)
    field = by_key(report)["rf_ppterm"]
    manual = model.predict({**data, "rf_ppterm": None})
    assert field["effect"]["scoreWhenHidden"] == pytest.approx(manual, abs=1e-6)
    assert field["effect"]["delta"] == pytest.approx(score - manual, abs=1e-6)
    age = next(group for group in report["groupEffects"] if group["key"] == "maternal_age")
    assert age["featureKeys"] == ["mager", "mager9"]
    manual_age = model.predict({**data, "mager": None, "mager9": None})
    assert age["delta"] == pytest.approx(score - manual_age, abs=1e-6)
    assert all(0 <= group["scoreWhenHidden"] <= 1 for group in report["groupEffects"])


def test_partial_data_still_explains_without_treating_null_as_no(model):
    data = dict.fromkeys(model.features)
    data["mager"] = 30
    score, report = model.assess(data)
    assert 0 <= score <= 1
    assert report["summary"]["knownCount"] == 1
    assert len(report["groupEffects"]) == 1
    assert len(report["fields"]) == 32
    assert not report["clinicalObservations"]


def test_quality_conflicts_invalid_codes_and_review_sources(model):
    data = values(model)
    data.update(no_risks=1, rf_ppterm=1, rf_ghype=1, father_age_missing=1,
                mager=40, mager9=2, x_precare=6, precare_1st_tri=1, pay_rec=120,
                cig_1=12, rf_pdiab=1)
    _, report = model.assess(data)
    codes = {issue["code"] for issue in report["qualityFindings"]}
    assert {"CONFLICTING_RISK_HISTORY", "CONFLICTING_FATHER_AGE", "CONFLICTING_MATERNAL_AGE",
            "CONFLICTING_PRENATAL_TIMING", "OUTSIDE_CODEBOOK", "UNVERIFIED_ENCODING"} <= codes
    fields = by_key(report)
    assert fields["pay_rec"]["status"] == "needs_verification"
    assert fields["pay_rec"]["reference"] is None
    assert len(report["clinicalObservations"]) == 5
    assert all(item["sourceUrl"].startswith(("https://www.cdc.gov/", "https://www.who.int/"))
               for item in report["clinicalObservations"])


def test_effect_signs_are_explicit_and_never_claim_additive_shap(model, monkeypatch):
    data = values(model)
    data.update(no_risks=0, rf_ppterm=1, rf_ghype=1)
    monkeypatch.setattr(model, "predictor", lambda row: 0.5 + (0.2 if row["rf_ppterm"] is not None else 0) - (0.1 if row["rf_ghype"] is not None else 0))
    _, report = model.assess(data)
    fields = by_key(report)
    assert fields["rf_ppterm"]["effect"]["direction"] == "increase"
    assert fields["rf_ppterm"]["effect"]["delta"] == pytest.approx(0.2)
    assert fields["rf_ghype"]["effect"]["direction"] == "decrease"
    assert fields["rf_ghype"]["effect"]["delta"] == pytest.approx(-0.1)
    assert fields["mager"]["effect"]["direction"] == "negligible"
    assert any("không phải SHAP" in text for text in report["limitations"])


def test_api_returns_same_checkpoint_score_and_complete_report(model):
    data = values(model)
    data["feduc"] = None
    with TestClient(create_app(model, "report-test")) as client:
        started = time.perf_counter()
        response = client.post("/predict", headers={"X-Prediction-Token": "report-test"},
                               json={"modelSha256": model.sha256, "features": data})
        elapsed = time.perf_counter() - started
    assert response.status_code == 200
    body = response.json()["data"]
    assert body["score"] == model.predict(data)
    assert body["report"]["version"] == "1.0"
    assert len(body["report"]["fields"]) == 32
    assert body["report"]["summary"]["knownCount"] == 31
    assert response.headers["Cache-Control"] == "no-store"
    print(f"\nReal-model report request: {elapsed:.3f}s")
