---
phase: 1
plan: 01
wave: 0
requirements_addressed: [PHASE-1-SETUP]
autonomous: true
files_modified: [package.json, frontend/package.json, backend/pyproject.toml]
---

# Plan 01-01: Monorepo Foundation & Infra

> Initialize the project structure and testing frameworks for both frontend and backend.

## Objective
Establish a clean monorepo with /frontend (Next.js) and /backend (FastAPI) sharing environment patterns and validated by Nyquist.

## Tasks

### 1-01-01: Monorepo Root Setup
<read_first>None - Greenfield</read_first>
<action>
Initialize a root `package.json` to manage the monorepo.
Install `concurrently` and `dotenv`.
Add scripts:
- "dev": "concurrently \"npm run dev --prefix frontend\" \"poetry run uvicorn app.main:app --reload --prefix backend\""
</action>
<acceptance_criteria>
- root package.json exists.
- `npm run dev` starts both services (stubs).
</acceptance_criteria>

### 1-01-02: Backend (FastAPI + Poetry) Initialization
<read_first>.planning/phases/01-funda-o-do-sistema/01-RESEARCH.md</read_first>
<action>
Create `/backend` directory.
Run `poetry init` with:
- fastapi, uvicorn, pydantic, python-jose, requests.
Create `app/main.py` with a health check endpoint.
Set up `pytest` and `pytest.ini`.
</action>
<acceptance_criteria>
- /backend/app/main.py exists.
- `poetry run pytest` runs successfully on a health check test.
</acceptance_criteria>

### 1-01-03: Frontend (Next.js 15) Initialization
<read_first>.planning/phases/01-funda-o-do-sistema/01-UI-SPEC.md</read_first>
<action>
Create `/frontend` directory using `npx create-next-app@latest .` with:
- TypeScript, Tailwind, App Router, src/ directory.
Install Shadcn/UI and initialize.
Set up Vitest and Playwright.
</action>
<acceptance_criteria>
- /frontend/src/app exists.
- `npm test` (vitest) and `npx playwright test` stubs pass.
</acceptance_criteria>

## Verification
- Run `npm run dev` at the root and verify both services response on localhost:3000 and localhost:8000.
- Verify that `01-VALIDATION.md` Wave 0 checks are completed.
