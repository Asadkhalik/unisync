"""UniSync AI services (FastAPI, stateless).

Long-running work (transcription, notes) is consumed from the job queue in
later steps; the API never waits on it. If this service is down, classes,
recording, attendance and quizzes keep working.
"""

from typing import Annotated

from fastapi import Depends, FastAPI

from app.config import Settings, get_settings

app = FastAPI(title="UniSync AI services", version="0.1.0")


@app.get("/health")
def health(settings: Annotated[Settings, Depends(get_settings)]) -> dict:
    """Liveness plus which providers are configured. Never returns key values."""
    return {
        "status": "ok",
        "service": "unisync-ai",
        "providers": {
            "llm": {"model": settings.llm_model, "configured": bool(settings.gemini_api_key)},
            "embeddings": {
                "model": settings.embedding_model,
                "dim": settings.embedding_dim,
                "configured": bool(settings.gemini_api_key),
            },
            "stt": {"model": settings.stt_model, "configured": bool(settings.groq_api_key)},
        },
    }
