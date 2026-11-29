from __future__ import annotations

import os
import secrets
from contextlib import asynccontextmanager
from datetime import datetime, timezone
from pathlib import Path
from uuid import uuid4

from fastapi import Depends, FastAPI, Header, HTTPException, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from pydantic import BaseModel, ConfigDict, Field, StrictFloat, StrictInt

from .runtime import DEFAULT_CHECKPOINT, InvalidFeatures, ModelRuntime, ModelUnavailable


class PredictionInput(BaseModel):
    model_config = ConfigDict(extra="forbid", strict=True)
    modelSha256: str = Field(pattern=r"^[a-f0-9]{64}$")
    features: dict[str, StrictInt | StrictFloat | None] = Field(min_length=1, max_length=32)


def create_app(runtime: ModelRuntime | None = None, token: str | None = None) -> FastAPI:
    @asynccontextmanager
    async def lifespan(app: FastAPI):
        app.state.token = token or os.getenv("PREDICTION_INTERNAL_TOKEN")
        if not app.state.token:
            raise RuntimeError("PREDICTION_INTERNAL_TOKEN must be configured")
        app.state.runtime = runtime or ModelRuntime(
            Path(os.getenv("PREDICTION_CHECKPOINT", str(DEFAULT_CHECKPOINT))),
        )
        yield

    app = FastAPI(title="MAII-v1 internal inference API", version="1.0.0", lifespan=lifespan,
                  docs_url=None, redoc_url=None, openapi_url=None)

    @app.middleware("http")
    async def no_cache(request: Request, call_next):
        response = await call_next(request)
        response.headers["Cache-Control"] = "no-store"
        response.headers["X-Content-Type-Options"] = "nosniff"
        return response

    @app.exception_handler(RequestValidationError)
    async def validation_error(_request: Request, exc: RequestValidationError):
        # Pydantic errors include input values by default. Strip them.
        return JSONResponse(status_code=422, content={"detail": {
            "code": "INVALID_FEATURES", "message": "Dữ liệu đầu vào không hợp lệ.",
            "fields": [{"path": ".".join(map(str, e["loc"])), "type": e["type"]}
                       for e in exc.errors()],
        }})

    def authorize(request: Request, x_prediction_token: str | None = Header(default=None)):
        if not x_prediction_token or not secrets.compare_digest(x_prediction_token, request.app.state.token):
            raise HTTPException(401, detail={"code": "UNAUTHENTICATED", "message": "Unauthorized"})

    @app.get("/health")
    def health():
        return {"status": "ok"}

    @app.get("/ready", dependencies=[Depends(authorize)])
    def ready(request: Request):
        metadata = request.app.state.runtime.metadata()
        return JSONResponse(status_code=200 if metadata["ready"] else 503,
                            content={"status": metadata["status"]})

    @app.get("/model", dependencies=[Depends(authorize)])
    def model(request: Request):
        return {"data": request.app.state.runtime.metadata()}

    @app.post("/predict", dependencies=[Depends(authorize)])
    def predict(body: PredictionInput, request: Request):
        model = request.app.state.runtime
        if body.modelSha256 != model.sha256:
            raise HTTPException(409, detail={"code": "MODEL_CHANGED", "message": "Mô hình đã thay đổi. Vui lòng tải lại biểu mẫu."})
        try:
            score, report = model.assess(body.features)
        except InvalidFeatures as exc:
            raise HTTPException(422, detail={"code": "INVALID_FEATURES", "message": str(exc)}) from None
        except ModelUnavailable as exc:
            raise HTTPException(503, detail={"code": "MODEL_NOT_READY", "message": str(exc)}) from None
        except Exception:
            raise HTTPException(503, detail={"code": "INFERENCE_FAILED", "message": "Không thể tính dự đoán. Vui lòng thử lại sau."}) from None
        return {"data": {
            "predictionId": str(uuid4()), "modelId": "MAII-v1-NAT2024",
            "modelSha256": model.sha256, "score": score, "threshold": model.threshold,
            "classification": "ABOVE_THRESHOLD" if score >= model.threshold else "BELOW_THRESHOLD",
            "scoreMeaning": "uncalibrated_model_score", "note": model.metadata()["note"],
            "unknownFeatures": [key for key, value in body.features.items() if value is None],
            "createdAt": datetime.now(timezone.utc).isoformat(),
            "report": report,
        }}

    return app


app = create_app()
