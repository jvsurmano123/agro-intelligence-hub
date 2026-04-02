from fastapi.testclient import TestClient
from app.main import app
from unittest.mock import patch

client = TestClient(app)

def test_protected_endpoint_without_token():
    response = client.get("/api/me")
    assert response.status_code == 401  # No credentials provided

@patch("app.api.deps.get_jwks")
def test_protected_endpoint_with_invalid_token(mock_jwks):
    mock_jwks.return_value = {"keys": []}
    response = client.get("/api/me", headers={"Authorization": "Bearer invalid.token.here"})
    assert response.status_code == 401
