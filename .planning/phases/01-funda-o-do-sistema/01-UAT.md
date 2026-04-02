---
status: testing
phase: 01-funda-o-do-sistema
source: [01-01-SUMMARY.md, 01-02-SUMMARY.md, 01-03-SUMMARY.md]
started: 2026-04-02T01:56:04Z
updated: 2026-04-02T01:56:04Z
---

## Current Test
<!-- OVERWRITE each test - shows where we are -->

number: 4
name: Fluxo de Login (PT-BR)
expected: |
  Acesse `/auth/login`. Verifique o layout split 50/50 e os textos em Português do Brasil. Faça login com a conta criada. Você deve ser redirecionado para o `/dashboard`.
awaiting: user response

## Tests

### 0. Teste de Inicialização Limpa (Cold Start)
expected: Interrompa qualquer servidor/serviço em execução. Inicie a aplicação a partir do zero usando o comando do monorepo (ex: `npm run dev`). O frontend (Next.js) e o backend (FastAPI) devem iniciar sem erros, as migrações/seeds (se houver) devem completar e as URLs principais devem responder corretamente.
result: issue
reported: "O script `npm run dev` na raiz falha ao tentar rodar `npm run dev --prefix backend` porque o backend é um projeto Python (FastAPI) e não possui `package.json`."
severity: blocker

### 1. Scripts do Root do Monorepo
expected: Ao rodar `npm run dev` na raiz do projeto, ambos os serviços (frontend e backend) iniciam simultaneamente e os logs mostram que ambos estão prontos.
result: issue
reported: "Mesma falha do Cold Start: o comando `npm run dev` no root assume que o backend é um pacote npm (`--prefix backend`), resultando em erro ENOENT para `package.json`."
severity: blocker

### 2. Branding e Design do Frontend
expected: Ao acessar a página inicial, o tema deve ser Slate 950 com fontes Inter/Outfit, seguindo o design premium "Agro-Intelligence" definido no UI-SPEC.
result: pass

### 3. Fluxo de Registro de Usuário
expected: Acesse `/auth/register`. Preencha os dados e registre-se. Deve aparecer um feedback de sucesso ou redirecionamento para o login, e o usuário deve ser criado no Supabase.
result: issue
reported: "Runtime Error: O frontend não consegue inicializar o cliente Supabase porque as chaves estão ausentes no `.env.local`. O projeto Supabase não foi criado."
severity: blocker

### 4. Fluxo de Login (PT-BR)
expected: Acesse `/auth/login`. Verifique o layout split 50/50 e os textos em Português do Brasil. Faça login com a conta criada. Você deve ser redirecionado para o `/dashboard`.
result: [pending]

### 5. Proteção de Rotas (Middleware)
expected: Deslogado, tentar acessar `/dashboard` deve redirecionar para `/auth/login`. Logado, tentar acessar `/auth/login` ou `/auth/register` deve redirecionar para `/dashboard`.
result: [pending]

### 6. Dashboard Protegido
expected: Após o login, o dashboard deve exibir uma saudação ao usuário e uma interface de "estado vazio" (empty state) profissional, conforme o UI-SPEC.
result: [pending]

### 7. Health Check do Backend
expected: Acesse `http://localhost:8000/health`. Deve retornar um JSON `{ "status": "ok", ... }`.
result: [pending]

### 8. Autenticação JWT no Backend
expected: Requisições para `/api/me` ou `/api/farms/` sem token válido devem retornar erro 401/403. Com um token válido do Supabase, o backend deve validar o JWT e retornar os dados do usuário/fazendas.
result: [pending]

## Summary

total: 9
passed: 1
issues: 3
pending: 5
skipped: 0

## Gaps

- truth: "A aplicação deve iniciar frontend e backend simultaneamente via `npm run dev` no root."
  status: failed
  reason: "User reported: O script `npm run dev` na raiz falha ao tentar rodar `npm run dev --prefix backend` porque o backend é um projeto Python (FastAPI)."
  severity: blocker
  test: 0
  artifacts: ["package.json"]
  missing: ["Script de dev correto para backend Python no root"]
- truth: "Scripts do root devem gerenciar ambos os serviços corretamente."
  status: failed
  reason: "O comando `npm run dev --prefix backend` não é compatível com o backend FastAPI."
  severity: blocker
  test: 1
  artifacts: ["package.json"]
- truth: "O frontend deve carregar e permitir registro/login via Supabase."
  status: failed
  reason: "Projeto Supabase não inicializado; variáveis de ambiente vazias no frontend."
  severity: blocker
  test: 3
  missing: ["Projeto Supabase", "Configuração de variáveis de ambiente no .env.local"]
