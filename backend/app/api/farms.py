from fastapi import APIRouter, Depends
from app.api.deps import get_current_user

router = APIRouter(prefix="/farms", tags=["farms"])

@router.get("/")
def list_farms(user: dict = Depends(get_current_user)):
    """List farms for authenticated user. Returns empty list until DB is connected."""
    return {"farms": [], "user_id": user.get("sub")}
