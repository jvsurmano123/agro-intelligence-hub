---
phase: 1
plan: 02
wave: 1
depends_on: [01-01]
requirements_addressed: [PHASE-1-AUTH, PHASE-1-SCHEMA]
autonomous: true
files_modified: [backend/app/api/auth.py, frontend/src/app/auth/login/page.tsx, frontend/src/lib/supabase.ts]
---

# Plan 01-02: Supabase Schema & Auth Flow

> Initialize the database and implement the Premium login screen with secure JWT validation.

## Objective
Apply the rural diagnostic schema and establish the authentication bridge between Next.js and FastAPI.

## Tasks

### 1-02-01: Apply Supabase Schema (MCP)
<read_first>.planning/phases/01-funda-o-do-sistema/01-CONTEXT.md</read_first>
<action>
Use Supabase MCP to apply the SQL schema.
Tables: `profiles`, `farms`, `owners`, `inventory`, `activities`.
Include RLS policies to restrict data access to owners only.
</action>
<acceptance_criteria>
- Supabase MCP command `list_tables` shows all above tables.
- `inventory` table has `farm_id` foreign key.
</acceptance_criteria>

### 1-02-02: Backend Auth Dependency (JWT)
<read_first>.planning/phases/01-funda-o-do-sistema/01-RESEARCH.md</read_first>
<action>
Implement the `get_current_user` dependency in `backend/app/api/deps.py`.
Validate JWKS from the Supabase project endpoint.
Ensure `aud` is `authenticated`.
</action>
<acceptance_criteria>
- backend/app/api/deps.py contains JWT validation logic.
- A test request with a valid JWT returns the user payload.
</acceptance_criteria>

### 1-02-03: Premium Login UI (Next.js)
<read_first>.planning/phases/01-funda-o-do-sistema/01-UI-SPEC.md</read_first>
<action>
Implement the login screen at `frontend/src/app/auth/login/page.tsx`.
Use the 50/50 split-screen layout.
Left: Drone field image.
Right: Shadcn/UI Card with Supabase Auth integration.
Implement basic "Dashboard" layout for the redirect.
</action>
<acceptance_criteria>
- Screen matches the Slate 950 / Agro-Lime color palette.
- User can successfully log in and see the empty dashboard.
</acceptance_criteria>

## Verification
- Successful login redirecting to a dashboard that greets the user by name (extracted from profiles).
- Verify that a request from frontend (with JWT) fetches empty data from the backend.
- Full suite of tests green in both `/frontend` and `/backend`.
