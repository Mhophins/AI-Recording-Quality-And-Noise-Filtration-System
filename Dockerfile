FROM python:3.11-slim

RUN apt-get update && apt-get install -y --no-install-recommends \
    ffmpeg \
    libsndfile1 \
    build-essential \
    && rm -rf /var/lib/apt/lists/*

# Hugging Face Spaces (and some other hosts) run containers as a fixed
# non-root UID -- create a matching user and own everything under /app
# and its HOME so runtime writes (storage/, pip/torch/HF caches) work
# regardless of platform.
RUN useradd -m -u 1000 appuser
ENV HOME=/home/appuser \
    PATH=/home/appuser/.local/bin:$PATH

WORKDIR /app

# CPU-only torch/torchaudio wheels -- avoids pulling multi-GB CUDA
# dependencies since Milestone 1 targets CPU inference only.
RUN pip install --no-cache-dir torch==2.5.1 torchaudio==2.5.1 \
    --index-url https://download.pytorch.org/whl/cpu

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY --chown=appuser:appuser app ./app
COPY --chown=appuser:appuser tests ./tests
RUN mkdir -p storage/uploads storage/processed pretrained_models \
    && chown -R appuser:appuser /app

USER appuser

# Pre-download AI model weights at build time so first request isn't
# slowed down by (and doesn't depend on) internet access at runtime.
# Loaded one at a time (not kept resident) -- the registry's eviction
# logic unloads each before loading the next, so this only grows disk
# usage (cached weights), not peak build-time memory.
RUN python -c "\
from app.engines.registry import get_engine; \
get_engine('ai.metricgan'); \
get_engine('ai.sepformer'); \
get_engine('ai.denoiser')"

EXPOSE 8000

# Shell form so $PORT (injected by platforms like Railway/Cloud Run)
# expands; falls back to 8000 for local `docker run` / docker-compose
# and for Hugging Face Spaces (which routes via the app_port in README.md).
CMD uvicorn app.main:app --host 0.0.0.0 --port ${PORT:-8000}
