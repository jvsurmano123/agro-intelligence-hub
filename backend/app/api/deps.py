from fastapi import Depends, HTTPException, Security
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from jose import jwt, JWTError
import requests
from app.core.config import settings

security = HTTPBearer()

def get_jwks():
    """Fetch and cache Supabase JWKS for JWT validation."""
    if not settings.SUPABASE_URL:
        return {"keys": []}
    response = requests.get(settings.jwks_url)
    response.raise_for_status()
    return response.json()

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
            token,
            key,
            algorithms=["ES256", "RS256"],
            audience=settings.SUPABASE_JWT_AUD,
        )
        return payload
    except JWTError as e:
        raise HTTPException(status_code=401, detail=f"Token inválido: {str(e)}")
    except Exception as e:
        raise HTTPException(status_code=401, detail=f"Erro de autenticação: {str(e)}")
