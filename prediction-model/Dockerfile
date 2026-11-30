FROM python:3.14-slim
WORKDIR /app
COPY requirements.txt ./
# Inference runs on CPU; avoid downloading the CUDA runtime and GPU libraries.
RUN pip install --no-cache-dir --index-url https://download.pytorch.org/whl/cpu "torch==2.15.0+cpu" \
    && pip install --no-cache-dir -r requirements.txt
COPY api ./api
COPY MAII_v1_rerun/NAT2024_MAIIv1_FULL_MODEL.pt ./MAII_v1_rerun/NAT2024_MAIIv1_FULL_MODEL.pt
RUN useradd --create-home worker
USER worker
EXPOSE 5019
CMD ["python", "-m", "uvicorn", "api.main:app", "--host", "0.0.0.0", "--port", "5019", "--no-access-log"]
