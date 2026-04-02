# Phase 1: Fundação do Sistema - Resultados de Pesquisa

## Standard Stack
- **Frontend**: Next.js 15 (App Router), TypeScript, Tailwind CSS, Shadcn/UI, Recharts.
- **Backend**: FastAPI (Python 3.12+), Poetry, Pydantic V2, `python-jose` para validação de JWT.
- **Banco/Auth**: Supabase (PostgreSQL), Supabase Auth, Supabase MCP para migrações e RLS.

## Architecture Patterns
- **Monorepo Structure**:
  - `/frontend`: Aplicação Next.js.
  - `/backend`: Aplicação FastAPI com Poetry.
  - Root `package.json`: Gerenciamento simultâneo com `concurrently`.
- **Fluxo de Dados**:
  - Frontend consome Backend (FastAPI).
  - Backend consome Supabase diretamente (PostgreSQL) usando `psycopg2` ou `asyncpg`.
  - Autenticação: Frontend obtém JWT do Supabase -> Envia no header `Authorization: Bearer <JWT>` -> Backend valida.

## Don't Hand-Roll
- **Validação de Assinatura JWT**: Usar JWKS do Supabase (`https://<project-id>.supabase.co/auth/v1/.well-known/jwks.json`) para validar assinaturas assimétricas (padrão 2025).
- **Gerenciamento de Estado de Auth**: Usar hooks oficiais do Supabase no frontend.
- **Componentes de UI de Vendas**: Usar Shadcn/UI para garantir o visual premium.

## Common Pitfalls
- **CORS**: Configurar `CORSMiddleware` no FastAPI para aceitar a origem do Next.js (portas 3000/3001).
- **JWT Audience**: Sempre validar o campo `aud: authenticated` no JWT para evitar tokens de outros serviços.
- **Secret Management**: Nunca colocar o `SUPABASE_SERVICE_ROLE_KEY` no frontend. Apenas no backend.

## Code Examples

### FastAPI JWT Validation (Padrão 2025)
```python
from fastapi import Depends, HTTPException, Security
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from jose import jwt
import requests

security = HTTPBearer()
# URL de chaves públicas do Supabase (dinâmico por projeto)
JWKS_URL = "https://<project-id>.supabase.co/auth/v1/.well-known/jwks.json"
jwks = requests.get(JWKS_URL).json()

def get_current_user(token: HTTPAuthorizationCredentials = Security(security)):
    try:
        # Decodificação assimétrica usando RS256 e JWKS
        payload = jwt.decode(
            token.credentials, 
            jwks, 
            algorithms=["RS256"], 
            audience="authenticated"
        )
        return payload
    except Exception as e:
        raise HTTPException(status_code=401, detail=f"Token inválido: {str(e)}")
```

## Padrões de Dashboard Agro Premium
- **Alta Densidade**: "Cards with Sparklines" para monitoramento de sensores em tempo real.
- **Tendências Temporais**: Gráficos de área para comparação de safras (Real vs. Projetado).
- **Tabelas de Dados**: Shadcn DataTable para filtragem complexa de inventário.
- **Estética**: Dark mode por padrão, cores de status de alto contraste (Verde Agro / Ambar / Alerta).

---
*Pesquisa gerada em: 01/04/2026*
