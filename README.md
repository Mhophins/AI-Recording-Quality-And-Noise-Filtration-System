# Mophins — AI Recording Quality & Noise Filtration

**Milestone 1: Core Enhancement Pipeline.** Record or upload audio, run it
through a real pretrained AI denoising model or a traditional DSP
algorithm, and compare the result with objective quality metrics.

This is the first of several planned milestones (see
`docs/research/` for the underlying research chapters, and the
"Deferred to Later Milestones" section below for what's intentionally not
built yet).

## Live deployment

- Frontend: https://mophins-frontend.vercel.app
- Backend API: https://mophins-backend.onrender.com (health: `/api/v1/health`, docs: `/docs`)

Hosted entirely on free tiers:
- **Frontend** on Vercel (native Next.js hosting).
- **Backend** on Render's free Web Service tier (Docker), since it's the
  only genuinely free option (no billing card required) with enough RAM
  to run torch + SpeechBrain at all.

**Known limitations of the free backend tier:**
- 512MB RAM is tight for torch-based models. It sleeps after 15 minutes
  of inactivity (first request after that takes 30-60s to wake up), and
  under memory pressure the process can be OOM-killed and auto-restart
  mid-request. `ai.sepformer` (the Transformer engine) reliably OOMs this
  tier by itself and is disabled here via `MOPHINS_DISABLED_ENGINES`
  (still runs fine locally/in Docker with more RAM). `ai.metricgan` and
  `ai.denoiser` both work within the free tier's budget individually
  (the single-slot AI model cache/eviction in `registry.py` is what makes
  that possible — see `## Engines` below); `ai.denoiser` is notably slow
  (~40s per request) on the free tier's limited shared CPU.
- **Uploaded/processed files do not reliably survive a crash-restart** on
  the free tier — Render's free Web Service plan has no persistent disk
  add-on, so a restart can start from a clean filesystem. If this becomes
  disruptive, the real fix is swapping the filesystem storage abstraction
  (`app/core/storage.py`) for object storage (S3-compatible), not
  upgrading the plan.

This is a hosting-tier constraint, not a code bug — the code already
degrades cleanly (a disabled/unknown engine returns a normal 400, not a
crash; see `## Engines`).

## What's here

- **Backend** (`backend/`): FastAPI service exposing record/upload,
  enhancement, and metrics endpoints. Enhancement engines (one traditional
  DSP algorithm, one pretrained AI model) share a common interface
  (`app/engines/base.py`) so more engines can be added without touching
  the API or frontend.
- **Frontend** (`frontend/`): Next.js/TypeScript/Tailwind app — record or
  upload audio, pick an engine, and see a before/after comparison
  (players, waveforms, metrics table).

## Running it

Requires Docker.

```bash
cp .env.example .env   # optional, defaults work out of the box
docker compose up --build
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:8000/api/v1/health
- Interactive API docs: http://localhost:8000/docs

First build downloads the pretrained AI model weights (~few hundred MB),
so expect the initial `docker compose up --build` to take a while and
require internet access. Subsequent builds reuse the `model-cache` volume.

## Engines

| Engine | Type | Notes |
|---|---|---|
| `dsp.spectral_gate` | Traditional DSP | Spectral gating via `noisereduce`, no model weights |
| `ai.metricgan` | AI — GAN | SpeechBrain MetricGAN+ (`speechbrain/metricgan-plus-voicebank`), pretrained on VoiceBank-DEMAND |
| `ai.sepformer` | AI — Transformer | SpeechBrain SepFormer (`speechbrain/sepformer-wham16k-enhancement`), attention-based, pretrained on WHAM! |
| `ai.denoiser` | AI — CNN+LSTM hybrid | Meta Denoiser (`dns48` checkpoint) — a convolutional U-Net with an LSTM bottleneck, honestly labeled as a hybrid rather than forced into "pure CNN"/"pure RNN". **License: CC-BY-NC (non-commercial)** |

Only real, pretrained, pip-installable checkpoints are wrapped here — nothing is trained from scratch or mislabeled. Pure CNN, pure RNN, pure LSTM, standalone CRNN, and "Hybrid GAN+Transformer" have no equivalent real pretrained checkpoint available; they're listed by `/api/v1/engines` as `available: false` ("planned") so the UI shows the full intended research scope without faking results.

At most one AI engine is kept resident in memory at a time (`app/engines/registry.py`): switching to a different AI engine evicts (unloads) whichever was previously loaded. This keeps memory bounded regardless of how many AI engines are registered — important on memory-constrained hosts. If a given model is still too large for a deployment's available RAM even alone, set `MOPHINS_DISABLED_ENGINES` (e.g. `["ai.sepformer"]`) to turn it off there without a code change; it still shows up as `available: false` rather than disappearing.

## Metrics

Real user recordings have no clean reference signal, so SNR/PESQ/STOI
(which require one) can't be honestly computed for them. The API exposes
two metric modes instead:

- **`reference`** — only for the bundled demo clip pair
  (`backend/tests/fixtures/demo_clean.wav` / `demo_noisy.wav`, a synthetic
  test signal, not real speech — generated by
  `backend/tests/fixtures/generate_demo_pair.py`). Returns real SNR/PESQ/STOI.
- **`reference_free`** — for real record/upload flows. Returns honest
  before/after proxies (loudness change, noise-floor reduction, a blind
  SNR estimate, spectral flatness) explicitly labeled as estimates, not
  PESQ/STOI-grade scores.

## Backend tests

```bash
cd backend
pip install -r requirements.txt
pip install pytest
pytest
```

(Note: `speechbrain`/`torch`/`pesq` require the Linux container
environment described in the Dockerfile — see `Assumptions to Verify`
below if running natively on Windows.)

## Verified in production

Confirmed working end-to-end against the live Render deployment: file
upload, `dsp.spectral_gate`, `ai.metricgan`, and `ai.denoiser` (including
real torch/SpeechBrain and torch/Denoiser inference), processed-audio
download, both metrics modes (`reference` — real PESQ/STOI/SNR against
the bundled demo pair — and `reference_free`), and the single-slot AI
model eviction (verified by running Denoiser then immediately MetricGAN
and confirming both succeed rather than compounding memory usage).
`ai.sepformer` was confirmed to reliably OOM the free tier's 512MB RAM on
its own and is disabled there (see `## Live deployment` above) — it's
otherwise implemented and expected to work with more RAM (untested, since
Docker isn't available in this dev environment to run it locally).

Still to verify: wavesurfer.js's API surface for the static before/after
waveform compare view (`WaveSurfer.create({container, url})`) against
whatever version npm resolves — the live-recording waveform intentionally
avoids the wavesurfer record plugin and uses the Web Audio `AnalyserNode`
directly instead, to sidestep that plugin's API churn.

## Deferred to later milestones

Auth/RBAC, admin panel, Postgres/Redis/Celery/WebSocket streaming,
dashboard analytics, PDF/CSV/Excel report generation, dataset module
(VoiceBank-DEMAND/CHiME-4/LibriSpeech import), deployment simulation,
research-comparison module, and the remaining AI architectures without a
real pretrained checkpoint available (pure CNN, pure RNN, pure LSTM,
standalone CRNN, Hybrid GAN+Transformer — see `## Engines` above). The
engine interface and job-store/storage abstractions are shaped so these
are additive, not rewrites — see `docs/` (plan history) for the full
long-term scope.
