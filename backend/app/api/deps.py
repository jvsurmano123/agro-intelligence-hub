from fastapi import Depends, HTTPException, Security
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from jose import jwt, JWTError
import requests
from app.core.config import settings

security = HTTPBearer()

_jwks_cache = None

def get_jwks():
    """Fetch and cache Supabase JWKS for JWT validation."""
    global _jwks_cache
    if _jwks_cache:
        return _jwks_cache
        
    if not settings.SUPABASE_URL:
        return {"keys": []}
    try:
        response = requests.get(settings.jwks_url)
        response.raise_for_status()
        _jwks_cache = response.json()
        return _jwks_cache
    except Exception as e:
        print(f"Erro ao buscar JWKS: {e}")
        return {"keys": []}

def get_current_user(credentials: HTTPAuthorizationCredentials = Security(security)):
    """Validate Supabase JWT and return user payload."""
    try:
        token = credentials.credentials
        header = jwt.get_unverified_header(token)
        kid = header.get("kid")
        
        jwks = get_jwks()
        key = next((k for k in jwks["keys"] if k["kid"] == kid), None)
        
        if not key:
            raise HTTPException(status_code=401, detail="Chave (KID) não encontrada no JWKS.")

        payload = jwt.decode(
            credentials.credentials,
            key,
            algorithms=["ES256", "RS256"],
            audience=settings.SUPABASE_JWT_AUD,
        )
        return payload
    except JWTError as e:
        raise HTTPException(status_code=401, detail=f"Token inválido: {str(e)}")
    except Exception as e:
        raise HTTPException(status_code=401, detail=f"Erro de autenticação: {str(e)}")


def get_current_consultant(user: dict = Depends(get_current_user)):
    """Validate that current user has consultant or admin role."""
    from app.core.supabase_client import get_supabase
    db = get_supabase()
    user_id = user.get("sub")
    if not user_id:
        raise HTTPException(status_code=401, detail="User ID not found in token")

    profile = db.table("profiles").select("role").eq("id", user_id).single().execute()
    if not profile.data or profile.data.get("role") not in ("consultant", "admin"):
        raise HTTPException(
            status_code=403,
            detail="Acesso restrito a consultores. Seu perfil não possui permissão de edição de mercado."
        )
    return user
