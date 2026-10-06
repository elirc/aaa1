# aaa1 apprenticeship pack (B06, LAB tier)

Theme: **database-enforced tenant isolation** (Postgres RLS as defense in depth), tenant-aware background jobs, and
noisy neighbours. The app is a multi-tenant CRM (Next.js 15 / React 19 / Prisma 6 / Postgres + a polling worker).

> **Fresh-clone note (2026-10-06):** only `main` was pushed to GitHub. The
> lab branch `training/base/rls-foundation` and the five
> `training/incidents/00N-*` branches referenced below live in the original
> workspace, not in this remote. The incident *writeups* and all `_answers/`
> are included here; the runnable lab state is not. See the status block at
> the top of `learn/README.md` for what still works from a clone as-is.

## Where things are
| What | Where |
|---|---|
| Lab base ("phase 1 of the RLS rollout": RLS SQL, `withTenant()`, probes, canary) | branch `training/base/rls-foundation`, see `training/lab/rls/README.md` **on that branch** |
| 5 incidents (bug-seeded branches) | `training/incidents/*.md` + branches `training/incidents/00N-*` |
| Ladder: 3 junior / 4 mid / 3 senior | `ladder/` |
| Blind review | `review/EXERCISE.md` → `review/COMPARE.md` |
| Codebase navigation | `navigation/` (architecture, first change, trade-off drills, change request) |
| Agentic workflow (M1 via implementer + adversarial reviewer) | `agentic/WORKFLOW.md` |
| Interview kit | `interview/` |
| Sealed answers: open only after you've written yours | `_answers/` |

Work area: create `training/_work/` for your own notes and answers (it isn't committed by this pack).

## Get the lab running (once)
```bash
npm ci && npx prisma generate
git worktree add ../aaa1-lab training/base/rls-foundation   # the lab lives on this branch
cd ../aaa1-lab   # then follow training/lab/rls/README.md (Docker, or native Postgres via LAB_PSQL)
```
For an incident: `git worktree add ../aaa1-inc00N training/incidents/00N-<slug>`, use a **fresh** `LAB_DB`, then run the probe named in the brief.
Incident 003 changes the Prisma schema: run `npx prisma generate` in its worktree, and again when you go back to another branch.

## Suggested order (≈ 45-55 hours total)
1. `navigation/ARCHITECTURE.md` + `FIRST_CHANGE.md` (1.5 h). Read `src/lib/tenant/scope.ts`, `src/lib/auth/session.ts`, `src/worker.ts` alongside.
2. `review/EXERCISE.md` blind review (1 h) + compare (0.5 h).
3. Lab setup on the base branch; run every probe and read `src/lib/db/tenantDb.ts` + `prisma/rls/*.sql` (2 h).
4. Ladder J1-J3 (8 h).
5. Incidents 001 → 005 (2-3 h each, ~12 h). 001 and 002 first: they teach the connection and role mechanics the others build on.
6. Ladder M1 through `agentic/WORKFLOW.md` (1.5 days), then M2-M4 (2 days).
7. `navigation/TRADEOFFS.md` + `CHANGE_REQUEST.md` (3 h).
8. One senior design doc (S1, S2 or S3) (4 h each).
9. Interview kit: stories after the incidents, technical questions, then a mock defense with another model (3 h).

## Concept pages (central, don't duplicate)
Apprenticeship `curriculum/`: 01 outbox · 03 concurrency races · 05 verify-before-trust · 07 zero-downtime migrations ·
09 telemetry · 10 query plans · 11 accessibility · 12 frontend performance · 14 load/back-pressure/timeouts · 15 LLM features · 18 durable execution.
There is no central page on RLS / DB-enforced tenancy yet (requested in the batch report).
