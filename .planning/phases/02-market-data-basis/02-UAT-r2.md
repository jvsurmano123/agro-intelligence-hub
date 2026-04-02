---
status: testing
phase: 02-market-data-basis
source: 02-UAT.md (re-verification of diagnosed gaps after fix plans 05-08)
started: 2026-04-02T13:00:00Z
updated: 2026-04-02T13:05:00Z
---

## Current Test
<!-- OVERWRITE each test - shows where we are -->

number: 5
name: Dashboard Navigation - Configurar Projeto
expected: |
  "Configurar Projeto Existente" button on dashboard navigates to a real project settings page (with valid UUID, not "demo"). If no configs exist, button is hidden.
awaiting: user response

## Tests

### 1. Cold Start Smoke Test
expected: Start backend and frontend from scratch. Backend boots without errors (ES256 JWT accepted), migrations complete. Frontend loads dashboard without 401 errors on market endpoints.
result: pass

### 2. CEPEA Scraper Returns Real Prices
expected: Running the CEPEA scraper (POST /api/market/scrape) fetches real commodity prices (Boi, Soja, Milho) from cepea.org.br and stores them in market_prices. No fake 1234.56 values remain.
result: pass

### 3. Latest Price API Returns Data
expected: GET /api/market/prices/latest returns a non-empty list of prices with real values (not 1234.56). Each entry has correct commodity, region, price_brl, and date.
result: pass

### 4. MarketBar Shows Live Prices
expected: Dashboard MarketBar widget displays live Boi, Soja, Milho prices with correct values (not 1234.56). If backend is down, shows Portuguese error message instead of crash.
result: pass

### 5. Dashboard Navigation - Configurar Projeto
expected: "Configurar Projeto Existente" button on dashboard navigates to a real project settings page (with valid UUID, not "demo"). If no configs exist, button is hidden.
result: [pending]

### 6. Dashboard Navigation - Nova Fazenda
expected: "Cadastrar Nova Fazenda" button navigates to /dashboard/farms/new stub page (not dead).
result: [pending]

### 7. MarketSettings Form Renders
expected: Navigating to project settings page shows MarketSettings form with region selector, basis input, and annual variations grid. No "[object Object]" error messages.
result: [pending]

### 8. RBAC - Admin Sees Editable Fields
expected: Logged in as admin, the MarketSettings form fields are editable (not locked). Form allows selecting region, entering basis values, and editing annual variations.
result: [pending]

### 9. fetchWithAuth Error Messages
expected: When a 422 error occurs, the error message is human-readable text (not "[object Object]"). Network errors show Portuguese message like "Servidor indisponivel."
result: [pending]

### 10. APScheduler Daily Scraping
expected: Backend logs show APScheduler registered with daily 08:00 scraping job on startup. No duplicate job registration errors.
result: [pending]

## Summary

total: 10
passed: 4
issues: 0
pending: 6
skipped: 0
blocked: 0

## Gaps

[none yet]
