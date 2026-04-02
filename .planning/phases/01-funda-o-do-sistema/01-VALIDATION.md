---
phase: 1
slug: funda-o-do-sistema
status: draft
nyquist_compliant: false
wave_0_complete: false
created: 2026-04-01
---

# Phase 1 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework (Frontend)** | Vitest + Playwright |
| **Framework (Backend)** | Pytest |
| **Config file** | `vitest.config.ts`, `pytest.ini` (Wave 0) |
| **Quick run command** | `npm test` / `pytest` |
| **Full suite command** | `npm run test:all` / `pytest --cov` |
| **Estimated runtime** | ~15 seconds |

---

## Sampling Rate

- **After every task commit:** Run `npm test` (front) or `pytest` (back) on affected components.
- **After every plan wave:** Run full test suite.
- **Before `/gsd-verify-work`:** Full suite must be green.
- **Max feedback latency:** 20 seconds.

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|-----------|-------------------|-------------|--------|
| 1-01-01 | 01 | 0 | Setup | infra | `ls frontend/` / `ls backend/` | ❌ W0 | ⬜ pending |
| 1-01-02 | 01 | 1 | Auth | E2E | `npx playwright test login.spec.ts` | ❌ W0 | ⬜ pending |
| 1-01-03 | 01 | 1 | Schema | SQL | `node check_schema.js` (via MCP) | ❌ W0 | ⬜ pending |

---

## Wave 0 Requirements (Infra)

- [ ] `/frontend/vitest.config.ts` — vitest setup
- [ ] `/backend/pytest.ini` — pytest setup
- [ ] `/backend/tests/` — stubs for API endpoints
- [ ] `/frontend/tests/` — stubs for login verification

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Fluxo de Login UI | UI Premium | Visual | Verify Shadcn/UI styling is applied and responsive. |

---

## Validation Sign-Off

- [ ] All tasks have `<automated>` verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 30s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
