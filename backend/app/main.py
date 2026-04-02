from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from app.api.deps import get_current_user
from app.api.router import router as api_router
from app.api.farms import router as farms_router
from app.api.market import router as market_router

app = FastAPI(title="Agro-Intelligence Hub API", version="0.1.0")

# CORS — allow frontend origins
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(api_router, prefix="/api")
app.include_router(farms_router, prefix="/api")
app.include_router(market_router, prefix="/api")

@app.get("/health")
def health_check():
    return {"status": "ok", "service": "agro-intelligence-api"}

@app.get("/api/me")
def get_me(user: dict = Depends(get_current_user)):
    return {"user": user}
