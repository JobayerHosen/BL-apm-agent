# AGENTS.md

## Purpose
This file is the local operating memory for contributors working in this repository outside APM-managed memory.

## Repo Layout
- `.apm/`: APM system memory, task prompts, and manager logs.
- `barulagi-by-findit/`: Next.js app (main implementation target).
- `docs/`: architecture and implementation rules.
- `lab/prototypes/BaruLagi/`: visual and UX source of truth.
- `lab/plans/`: original planning artifacts.

## Source-of-Truth Order
1. `lab/prototypes/BaruLagi/` for visual output.
2. `docs/GOOD_PRACTICES_RESEARCH.md` for architecture boundaries.
3. Existing implementation patterns in `barulagi-by-findit/src/features/*`.
4. `.apm/Implementation_Plan.md` for task decomposition.
5. `.apm/Memory/*` for historical context.

## Architecture Rules In Use
- App Router + locale routes under `src/app/[locale]/...`.
- Server Components by default; client only for interactivity.
- `app/` only composes pages and routing.
- `features/<domain>/` owns domain UI, types, services, hooks.
- `lib/` owns infra (fetch/auth/utils), `store/` owns UI state only.
- Translation boundary: server uses `getTranslations`, client uses `useTranslations` locally.

## Current Project State (verified from code)
- Implemented: Phase 1, Phase 2, Phase 3, Phase 4 pages and supporting components.
- Partially scaffolded only: Phase 5+ routes and feature folders.
- Most post-Phase-4 routes are placeholders returning "to be implemented".
- Build currently passes; lint currently fails on one unused variable.

## Known Drift Between Memory and Code
- `.apm/Memory/Memory_Root.md` stops at Phase 4.
- `.apm/Implementation_Plan.md` still marks Task 2.6.1 as not started, but refactor artifacts exist.
- Manager handover files are stale relative to current route/file reality.

## Working Protocol
- Before starting a task, check:
  - `.codex-memory/PROJECT_STATE.md`
  - `.codex-memory/NEXT_ACTIONS.md`
  - `.apm/Implementation_Plan.md`
- Keep page composition thin: page files should orchestrate feature components.
- Match prototype visuals first, then wire data behavior.
- After each meaningful task:
  - Update `.codex-memory/PROJECT_STATE.md`.
  - Update `.codex-memory/NEXT_ACTIONS.md`.
  - If using APM flow, also update `.apm/Memory/*` per APM guides.

## Immediate Focus
Continue with Product Catalog implementation (Task 8.1 -> 8.2 -> 8.3 -> 8.4), then stabilize auth and brands according to the updated sequence in `.codex-memory/NEXT_ACTIONS.md`.
