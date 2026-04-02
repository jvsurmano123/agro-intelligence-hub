from fastapi import APIRouter

router = APIRouter()

@router.get("/")
def api_root():
    return {"message": "Agro-Intelligence Hub API", "version": "0.1.0"}
