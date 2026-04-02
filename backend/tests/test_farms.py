from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_list_farms_requires_auth():
    response = client.get("/api/farms/")
    assert response.status_code == 401
