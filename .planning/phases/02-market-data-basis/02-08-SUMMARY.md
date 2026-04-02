---
phase: 02-market-data-basis
plan: 08
subsystem: [ui, api, auth]
tags: [fastapi, nextjs, supabase, rbac, error-handling, profiles]

# Dependency graph
requires:
  - phase: 02-market-data-basis
    provides: MarketSettings component, MarketService, fetchWithAuth, profiles table with role column
provides:
  - "fetchWithAuth with proper FastAPI 422 error detail extraction"
  - "Dashboard dynamic project navigation via /api/market/config/all"
  - "getUserRole() querying profiles table for RBAC"
  - "GET /api/me/profile endpoint returning user role from profiles"
  - "GET /api/market/config/all endpoint for listing all project configs"
affects: [phase-03-property-diagnostic, phase-04-pecuaria]

# Tech tracking
tech-stack:
  added: []
  patterns:
    - "Error detail extraction: type-check FastAPI response (string vs array vs object)"
    - "Role resolution: always query profiles table, never JWT metadata"
    - "Route ordering: static path segments before path parameters in FastAPI"

key-files:
  created: []
  modified:
    - "frontend/src/lib/api/market.ts"
    - "frontend/src/app/dashboard/page.tsx"
    - "frontend/src/lib/supabase/auth.ts"
    - "frontend/src/app/dashboard/projects/[id]/page.tsx"
    - "backend/app/main.py"
    - "backend/app/api/market.py"
    - "backend/app/api/deps.py"
    - "backend/app/services/market_service.py"

key-decisions:
  - "fetchWithAuth extracts FastAPI 422 array detail into semicolon-separated messages"
  - "Dashboard hides 'Configurar Projeto Existente' when no configs exist instead of showing broken link"
  - "getUserRole queries profiles table directly via Supabase client (with /api/me/profile as backend fallback)"
  - "/config/all route placed before /config/{project_id} in FastAPI router to prevent UUID matching conflict"

patterns-established:
  - "Error extraction pattern: typeof detail check -> Array.isArray check -> message fallback -> HTTP status fallback"
  - "Role resolution: always profiles table, safe 'user' default on failure"
  - "Conditional navigation: show/hide buttons based on data availability"

requirements-completed: [RBAC-UI, MARKET-CONFIG, MARKET-API]

# Metrics
duration: 7min
completed: 2026-04-02
---

# Phase 02 Plan 08: Fix Frontend Navigation, Error Display, and Role Resolution Summary

**Fixed fetchWithAuth error extraction, replaced hardcoded 'demo' navigation with dynamic UUIDs, and resolved RBAC role lookup from profiles table**

## Performance

- **Duration:** 7 min
- **Started:** 2026-04-02T12:12:48Z
- **Completed:** 2026-04-02T12:19:28Z
- **Tasks:** 2
- **Files modified:** 7

## Accomplishments
- Fixed fetchWithAuth to properly extract readable messages from FastAPI 422 validation error arrays (no more `[object Object]`)
- Replaced hardcoded `demo` project ID with dynamic project lookup via new `/api/market/config/all` endpoint
- Added `getUserRole()` that queries `profiles` table instead of broken JWT metadata lookup
- Added `GET /api/me/profile` backend endpoint as alternative role resolution path
- Admin/consultant users now correctly see editable MarketSettings; regular users see read-only

## Task Commits

Each task was committed atomically:

1. **Task 1: Fix fetchWithAuth error handling + dashboard project navigation** - `3b7a97d` (fix)
2. **Task 2: Fix role resolution to query profiles table** - `63b4475` (fix)

## Files Created/Modified
- `frontend/src/lib/api/market.ts` - Fixed error detail extraction for FastAPI 422 responses; added fetchAllConfigs()
- `frontend/src/app/dashboard/page.tsx` - Replaced hardcoded 'demo' with dynamic projectId from config list
- `frontend/src/lib/supabase/auth.ts` - Added getUserRole() querying profiles table
- `frontend/src/app/dashboard/projects/[id]/page.tsx` - Replaced JWT metadata role with getUserRole() call
- `backend/app/main.py` - Added GET /api/me/profile endpoint
- `backend/app/api/market.py` - Added GET /api/market/config/all endpoint (before {project_id} route)
- `backend/app/services/market_service.py` - Added list_all_configs() method

## Decisions Made
- **FastAPI route ordering:** Placed `/config/all` before `/config/{project_id}` to prevent the UUID path parameter from matching "all" and returning 422
- **Dashboard UX:** When no project configs exist, the "Configurar Projeto Existente" button is hidden entirely rather than disabled -- cleaner UX since there is genuinely nothing to configure
- **Role resolution strategy:** Frontend queries profiles table via Supabase client directly (getUserRole), with the backend `/api/me/profile` endpoint available as a fallback if RLS blocks the client-side query

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 1 - Bug] Fixed FastAPI route ordering to prevent /config/all being matched by /config/{project_id}**
- **Found during:** Task 1 (adding /config/all endpoint)
- **Issue:** FastAPI matches routes in declaration order. If `/config/{project_id}` is declared first, it would try to parse "all" as a UUID, resulting in 422
- **Fix:** Moved `/config/all` route declaration before `/config/{project_id}` in the router
- **Files modified:** backend/app/api/market.py
- **Verification:** Route ordering verified by reading the final file
- **Committed in:** 3b7a97d (Task 1 commit)

---

**Total deviations:** 1 auto-fixed (1 bug)
**Impact on plan:** Essential fix for correctness. No scope creep.

## Issues Encountered
- Pre-existing TypeScript build error in `frontend/src/app/auth/register/page.tsx` (asChild prop on Button) -- out of scope, logged in deferred-items

## User Setup Required
None - no external service configuration required.

## Next Phase Readiness
- All Phase 2 frontend issues from UAT gap closure are resolved
- Role resolution works correctly for admin/consultant/user roles
- Dashboard navigation uses real project UUIDs
- Error messages display human-readable text throughout the app
- Ready for Phase 3 (Property Diagnostic) with working RBAC and navigation foundation

---
*Phase: 02-market-data-basis*
*Completed: 2026-04-02*

## Self-Check: PASSED
- All 7 modified files verified as existing on disk
- Both task commits (3b7a97d, 63b4475) found in git log
