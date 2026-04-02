---
status: partial
phase: 02-market-data-basis
source: 02-01-SUMMARY.md, 02-02-SUMMARY.md, 02-03-SUMMARY.md, 02-SUMMARY.md
started: 2026-04-02T00:00:00Z
updated: 2026-04-02T00:01:00Z
---

## Current Test

[testing paused — 7 items blocked by backend startup failure]

## Tests

### 1. Cold Start Smoke Test
expected: Kill any running server/service. Start the application from scratch. Server boots without errors, migrations complete, and a basic health check or homepage load returns live data.
result: issue
reported: "O backend nao rodou ao executar npm run dev na raiz do projeto — backend é Python/FastAPI mas o script npm tenta rodar npm --prefix backend que falha pois nao existe package.json no diretorio backend"
severity: blocker

### 2. Market Regions Seeded
expected: The database contains 13 pre-seeded regional market centers (SP, MS, MT, GO, MG, PR, RS) with commodities Boi, Soja, and Milho, each with correct units (@ or sc 60kg). Querying the market_regions table returns all 13 records.
result: pass

### 3. Profile Role Column
expected: The profiles table includes a role column supporting values user, consultant, and admin. Existing profiles default to user role.
result: pass

### 4. Market Prices Table with RLS
expected: The market_prices table exists with row-level security enabled. Regular users can read but not write. Consultants/admins can insert price data.
result: pass

### 5. Project Market Configs with RLS
expected: The project_market_configs table exists with RLS. Consultants can create/update configs per project. Users can read their own project configs.
result: pass

### 6. CEPEA Scraper Fetches Prices
expected: Running the CEPEA scraper service extracts current commodity prices for Boi, Soja, and Milho from CEPEA sources and stores them in market_prices without errors.
result: blocked
blocked_by: server
reason: "Backend not running — blocked by Cold Start Smoke Test failure"

### 7. Latest Price Lookup
expected: Calling the market service to get the latest price for a given region and commodity returns the most recent price entry with correct value, date, and unit.
result: blocked
blocked_by: server
reason: "Backend not running — blocked by Cold Start Smoke Test failure"

### 8. Price Projection Calculation
expected: Given a Basis adjustment and annual variations, the market service calculates a multi-year price projection using the formula P_anchor * Basis * Variations and returns projected prices for each year.
result: blocked
blocked_by: server
reason: "Backend not running — blocked by Cold Start Smoke Test failure"

### 9. Config Inheritance
expected: Creating a new project for an existing farm inherits market configuration (region, basis, variations) from the previous project of that farm.
result: blocked
blocked_by: server
reason: "Backend not running — blocked by Cold Start Smoke Test failure"

### 10. Market API Endpoints
expected: The /api/market endpoints (6 total) are registered and accessible. GET endpoints return data, POST/PUT endpoints require consultant role authorization.
result: blocked
blocked_by: server
reason: "Backend not running — blocked by Cold Start Smoke Test failure"

### 11. Consultant-Only Write Protection
expected: A regular user attempting to POST or PUT to market config endpoints receives a 403 Forbidden response. A consultant user can successfully write.
result: blocked
blocked_by: server
reason: "Backend not running — blocked by Cold Start Smoke Test failure"

### 12. MarketBar Widget on Dashboard
expected: The dashboard page displays a glassmorphic MarketBar widget labeled 'Cotacoes do Dia' showing live regional commodity quotes with icons for Boi, Soja, and Milho.
result: issue
reported: "Widget aparece no dashboard mas fica vazio/com erro — ERR_CONNECTION_REFUSED ao tentar fetch de localhost:8000 (backend fora do ar). Também há hydration mismatch warning causado por extensao do navegador."
severity: blocker

### 13. MarketSettings Form
expected: Navigating to a project's settings shows a MarketSettings form with region selector, basis input field, and annual variations grid for 10-year projections.
result: issue
reported: "nao funciona o botao de nova fazenda e nem para os settings no dashboard — impossivel navegar ate a pagina de configuracoes do projeto"
severity: blocker

### 14. RBAC Field Locking in UI
expected: When logged in as a regular user, the MarketSettings form fields are locked/read-only. When logged in as a consultant or admin, the fields are editable.
result: blocked
blocked_by: server
reason: "Cannot access MarketSettings form — navigation buttons broken, blocked by test 13 failure"

## Summary

total: 14
passed: 4
issues: 3
pending: 0
skipped: 0
blocked: 7

## Gaps

- truth: "Backend starts successfully via npm run dev at project root"
  status: failed
  reason: "User reported: O backend nao rodou ao executar npm run dev na raiz do projeto — backend is Python/FastAPI but npm script tries npm --prefix backend which fails because no package.json exists in backend/"
  severity: blocker
  test: 1
  artifacts: []
  missing: []

- truth: "MarketBar widget shows live regional commodity quotes with data"
  status: failed
  reason: "User reported: Widget aparece no dashboard mas fica vazio/com erro — ERR_CONNECTION_REFUSED ao tentar fetch de localhost:8000 (backend fora do ar). Hydration mismatch warning de extensao do navegador."
  severity: blocker
  test: 12
  artifacts: []
  missing: []

- truth: "Project settings page accessible via dashboard navigation buttons"
  status: failed
  reason: "User reported: nao funciona o botao de nova fazenda e nem para os settings no dashboard — impossivel navegar ate a pagina de configuracoes do projeto"
  severity: blocker
  test: 13
  artifacts: []
  missing: []
