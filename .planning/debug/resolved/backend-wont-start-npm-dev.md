---
status: resolved
trigger: "Backend Python/FastAPI doesn't start when running npm run dev at project root"
created: 2026-04-02T00:00:00Z
updated: 2026-04-02T00:00:00Z
---

## Current Focus

hypothesis: Root package.json uses `npm run dev --prefix backend` but backend has no package.json
test: Verified by reading package.json and listing backend directory
expecting: npm --prefix fails when no package.json exists
next_action: return diagnosis

## Symptoms

expected: Both frontend and backend start when running `npm run dev` from project root
actual: Backend fails to start because npm cannot find a package.json in the backend directory
errors: npm errors when trying to run scripts in a directory without package.json
reproduction: Run `npm run dev` from project root
started: Since inception (design flaw in root package.json)

## Eliminated

## Evidence

- timestamp: 2026-04-02T00:00:00Z
  checked: Root package.json
  found: "dev" script is `concurrently "npm run dev --prefix frontend" "npm run dev --prefix backend"`
  implication: npm --prefix backend expects backend/package.json which does not exist

- timestamp: 2026-04-02T00:00:00Z
  checked: backend/ directory listing
  found: No package.json exists. Contains app/, venv/, requirements.txt, tests/, .env, .env.example
  implication: Backend is a Python project, not a Node.js project

- timestamp: 2026-04-02T00:00:00Z
  checked: backend/app/main.py
  found: FastAPI app entry point, expects to be run with uvicorn
  implication: Correct startup command is `uvicorn app.main:app --reload`

- timestamp: 2026-04-02T00:00:00Z
  checked: backend/venv/bin/ for uvicorn
  found: uvicorn binary exists in venv
  implication: Virtual environment is set up and uvicorn is installed

- timestamp: 2026-04-02T00:00:00Z
  checked: Backend startup alternatives (Makefile, pyproject.toml, shell scripts)
  found: None exist in backend/
  implication: No alternative startup mechanism exists

## Resolution

root_cause: Root package.json uses `npm run dev --prefix backend` which requires backend/package.json, but the backend is a Python/FastAPI project with no Node.js configuration. The concurrently command for the backend will fail because npm cannot find scripts to run.
fix: Change the root package.json dev script to use the Python uvicorn command directly instead of npm --prefix backend
verification: pending
files_changed: []
