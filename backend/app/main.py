from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from app.api.deps import get_current_user

app = FastAPI(title="Agro-Intelligence Hub API", version="0.1.0")

# CORS — allow frontend origins
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health_check():
    return {"status": "ok", "service": "agro-intelligence-api"}

@app.get("/api/me")
def get_me(user: dict = Depends(get_current_user)):
    return {"user": user}
