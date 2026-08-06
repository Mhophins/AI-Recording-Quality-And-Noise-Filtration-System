from pathlib import Path

from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    storage_dir: Path = Path("storage")
    cors_origins: list[str] = ["http://localhost:3000"]

    # Engine ids to disable on this deployment (e.g. a model too large
    # for a memory-constrained host). Still listed by /api/v1/engines
    # with available=False rather than hidden entirely.
    disabled_engines: list[str] = []

    # Target sample rate used internally for processing/metrics; individual
    # engines resample to whatever rate their model actually requires.
    processing_sample_rate: int = 16000

    model_config = {"env_prefix": "MOPHINS_"}

    @property
    def uploads_dir(self) -> Path:
        return self.storage_dir / "uploads"

    @property
    def processed_dir(self) -> Path:
        return self.storage_dir / "processed"

    @property
    def jobs_file(self) -> Path:
        return self.storage_dir / "jobs.jsonl"

    def ensure_dirs(self) -> None:
        self.uploads_dir.mkdir(parents=True, exist_ok=True)
        self.processed_dir.mkdir(parents=True, exist_ok=True)


settings = Settings()
