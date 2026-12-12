"""Settings for the AI services, read from the environment (root .env via docker compose)."""

from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(extra="ignore")

    database_url: str = ""
    redis_url: str = ""

    # Free-tier providers agreed for UniSync. Keys are optional until Step 10.
    gemini_api_key: str = ""
    groq_api_key: str = ""
    llm_model: str = "gemini-2.5-flash"
    embedding_model: str = "gemini-embedding-001"
    embedding_dim: int = 1536  # must match the pgvector column (Section 6)
    stt_model: str = "whisper-large-v3"


@lru_cache
def get_settings() -> Settings:
    return Settings()
