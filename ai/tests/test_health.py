from fastapi.testclient import TestClient

from app.config import Settings, get_settings
from app.main import app


def client_with(settings: Settings) -> TestClient:
    app.dependency_overrides[get_settings] = lambda: settings
    return TestClient(app)


def test_health_ok_without_keys():
    res = client_with(Settings(gemini_api_key="", groq_api_key="")).get("/health")
    assert res.status_code == 200
    body = res.json()
    assert body["status"] == "ok"
    assert body["providers"]["llm"]["configured"] is False
    assert body["providers"]["embeddings"]["dim"] == 1536


def test_health_never_leaks_keys():
    res = client_with(Settings(gemini_api_key="secret-gemini", groq_api_key="secret-groq")).get(
        "/health"
    )
    assert "secret" not in res.text
    assert res.json()["providers"]["stt"]["configured"] is True
