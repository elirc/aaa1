# Learn aaa1: study guide (B08 on-ramp)

> **Using this pack from a fresh clone (status 2026-10-06).** This guide was
> written inside the original Desktop workspace, and four of its references
> do not travel with the GitHub repo:
>
> - **The RLS lab branch `training/base/rls-foundation` is not in this
>   repo** — only `main` was pushed. Sessions 5-11 (lab bring-up, J3, the
>   five incidents, M1) depend on that branch's `src/lib/db/tenantDb.ts`,
>   `prisma/rls/*.sql` and `training/lab/rls/`; from a fresh clone, treat
>   them as a design exercise (the incident writeups and answers are all
>   here) or recreate the branch from `training/ladder/M1-force-rls.md`.
> - `training/navigation/ROADMAP_CLAIMS.md` (session 3) and
>   `learn/01-agentic-practice.md` (sessions 8-9) were never committed. For
>   session 3, do the drill directly: take five claims from `docs/roadmap/`
>   phase files and verdict each against the code with a `file:line`.
> - Links of the form `../../../../opusorganize/apprenticeship/curriculum/…`
>   point at a separate folder on the author's machine
>   (`Desktop\opusorganize`), not at anything in this repo — same for
>   `batch6report/projects/aaa1.md`.
>
> Everything else verifies against `main` today: the request path in
> Prerequisite 1, `parseCsv` (`src/lib/import/csv.ts`), `combineWhere`
> (`src/lib/filtering/filterCompiler.ts`), `ownerVisibilityScope`
> (`src/lib/tenant/scope.ts`), the browser-bundle credential at
> `src/hooks/apiClient.ts:12-15`, and all of `learn/00-onramp.md`'s
> exercise targets. Sessions 1-4 and 12 work from a fresh clone as written.

## What this app is and why it's in the portfolio
aaa1 is a multi-tenant sales CRM: Next.js 15 route handlers (`src/app/api/**/route.ts`) → services (`src/services/`) →
Prisma repositories (`src/repositories/`) on Postgres, plus a polling background worker (`src/worker.ts`). Every table carries a
`tenantId`, and on `main` isolation is enforced **only** by app code (`src/lib/tenant/scope.ts`, spread into every `where`).
It is in the portfolio as the **RLS LAB**: the branch `training/base/rls-foundation` adds Postgres row-level security as a second
wall (`src/lib/db/tenantDb.ts`, `prisma/rls/*.sql`, `training/lab/rls/`), and five incidents show how that wall breaks in real life.

## Prerequisites (do these first, 3-6 h total)
1. **Reading a request path in a layered Node app.** Read `src/app/api/leads/route.ts` → `src/lib/middleware/withAuth.ts` →
   `src/services/leadService.ts` → `src/repositories/leadRepository.ts`. Then `docs/architecture/request-lifecycle.md` (accurate; KEEP verdict in B06).
2. **SQL + Prisma basics: `where`, transactions, indexes.** Read `prisma/schema.prisma` model `Lead` (lines ~333-363) and its `@@index` lines,
   then [curriculum 10: query plans and indexes](../../../../opusorganize/apprenticeship/curriculum/10-query-plans-and-indexes.md).
3. **Authentication vs authorization vs tenancy.** Read `src/lib/auth/session.ts` and `src/lib/auth/permissions.ts`
   (`assertPermission`, `visibilityForRole`). Know which of the three each 401/403 message in `session.ts` is about.
4. **Postgres roles, sessions and connection pools.** [Curriculum 19: RLS and tenant-safe keys](../../../../opusorganize/apprenticeship/curriculum/19-rls-defense-in-depth.md)
   plus the comment block at the top of `src/lib/db/tenantDb.ts` on the base branch (`git show training/base/rls-foundation:src/lib/db/tenantDb.ts`).
5. **Tests that pin behaviour.** [Curriculum 04: characterization tests](../../../../opusorganize/apprenticeship/curriculum/04-characterization-tests.md);
   then read `tests/tenant-isolation.test.ts` and notice it asserts on a *mock's* arguments, not on SQL.
6. **Verifying code you did not write.** [Curriculum 05: verify before trust](../../../../opusorganize/apprenticeship/curriculum/05-verify-before-trust.md).
   Every session below ends in a verification step because of this page.

## Runtime notes (read once)
- This pass is docs-only; nothing here was run in B08. Runtime facts below are quoted from `batch6report/projects/aaa1.md`.
- `node_modules` is installed in the repo (gitignored). If it is missing, `npm ci && npx prisma generate` (root `training/README.md`).
- **Postgres:** Docker was wedged during B06, so the lab was verified on **native PostgreSQL 18** installed at
  `C:\Program Files\PostgreSQL\18\bin`. Start a private cluster exactly as `training/lab/rls/README.md` ("No Docker?") says **on the base branch**:
  `initdb -D ~/crm-lab-pg -U crm ...`, `pg_ctl -D ~/crm-lab-pg -o "-p 55471" -l ~/crm-lab-pg.log start`, `export LAB_PSQL=".../psql.exe"`.
  Stop it with `pg_ctl -D ~/crm-lab-pg stop` when you finish a session. Use a **new `LAB_DB` name** for every fresh start: setup never wipes a DB.
- Work in worktrees (`git worktree add ../aaa1-lab training/base/rls-foundation`). Never check out a training branch in the main folder while you have notes there.
- Your notes go in `training/_work/` (not committed by the pack).

## Study route (12 sessions, ~14 h)
Legend: **BY HAND** = you do it yourself, no agent. **DELEGATE** = an agent may do it, then you verify with the named check.

| # | Session (time) | What you do | Exit criterion (verifiable) |
|---|---|---|---|
| 1 | Orientation (60 min) | `learn/00-onramp.md` exercises 1-3 (trace `GET /api/leads`, predict `combineWhere`, the `tenantId: undefined` trap). | You can draw the request path from `route.ts` to `prisma.lead.findMany` with file names, without notes. |
| 2 | Warm-ups (75 min) | `00-onramp.md` exercises 4-8 (CSV parser, visibility, schema indexes, worker loop). Check `learn/_answers/00-onramp.md`. | Your characterization test for `parseCsv` or `ownerVisibilityScope` passes on `main` (`npx vitest run tests/<your file>`). |
| 3 | Navigation pack (75 min) | `training/navigation/ARCHITECTURE.md` + `FIRST_CHANGE.md`, then the new `training/navigation/ROADMAP_CLAIMS.md` drill. | Every one of the 5 roadmap claims has a verdict (still true / fixed / partly) with a `file:line`. |
| 4 | Blind review (90 min) | `training/review/EXERCISE.md` (60 min timer) → `COMPARE.md` → `training/_answers/review.md`. | You found the browser-bundle credential (`src/hooks/apiClient.ts:12-15`) and at least 2 of the "worker crash point" findings. |
| 5 | Lab bring-up (90 min) | Base branch worktree, native PG18, `setup.sh`, `canary.ts`, `probe-concurrency.ts`, worker probe, retention probe. Read `prisma/rls/*.sql` on the branch. | `rls_canary checked=35 alerts=0` and `probe-concurrency` `VERDICT: PASS` with idle connections `role=crm tenant=""`. |
| 6 | J3 by hand (90 min) | `training/ladder/J3-contacts-under-rls.md`: write the "Explain before touching" answers, then implement **yourself**. | Unit tests green and the canary still 0 alerts; you can say why contact + audit + search + event must share one `withTenant`. |
| 7 | INC-001 (90 min) | Pooled-connection leak. Reproduce, diagnose BY HAND, write the postmortem. | You explain `empty_list` vs `foreign_row` and every field of the idle-connection line before opening `_answers/incidents/001.md`. |
| 8 | INC-002 + agentic drill A (90 min) | Diagnose by hand; then `learn/01-agentic-practice.md` drill A (agent writes the fix, you review). | `probe-worker.ts tick` moves the Globex import to COMPLETED under least privilege; your review caught the "just revert" shortcut if the agent took it. |
| 9 | INC-003 + drill B (90 min) | New table without a policy. Diagnose by hand, then drill B. | Canary goes red on the branch and green after the fix; you name the process fix (the hand-maintained table list). |
| 10 | INC-004 (75 min) | Two harmless commits. Reproduce at each commit (`git worktree add --detach ../x 53a983e`). Then drill C (review the agent's regression tests). | You state which commit makes the probe fail and why each passed review alone; `deletedDeals: 2` after the fix. |
| 11 | INC-005 + ladder M1 via agent (90 min x2) | INC-005 by hand, then `training/agentic/WORKFLOW.md` (M1 FORCE RLS) using drill D's checklist. | Break-it test: remove one table from the policy list → canary red; restore → green. Rubric score recorded. |
| 12 | Interview kit (75 min) | `training/interview/PROJECT_STORIES.md` (fill in with *your* incidents), `TECHNICAL_QUESTIONS.md` Q1-10 out loud, `FLASHCARDS.md`. | You answer Q1-6 (RLS) in under 2 min each without notes; one STAR story mentions a number you measured in the lab. |

Extended track (after session 12, from `training/README.md`): ladder J1, J2, M2-M4, then one senior design doc (S1, S2 or S3). ~25-30 h more.

## Do vs. delegate (the agentic-era core)
| Session | BY HAND (never delegate) | DELEGATE, then verify |
|---|---|---|
| 1-2 | All reading, predictions, the trace diagram. | Scaffolding a test file skeleton; *you* write every assertion. |
| 3-4 | Claim verification and the blind review. An agent that reviews for you teaches you nothing and misses tenancy-specific issues. | Asking an agent "where is X defined?" is fine; confirm by opening the file. |
| 5 | Reading the SQL and the probe output. | Troubleshooting setup errors (PATH, port in use). Verify with `psql.sh -c 'select current_user'`. |
| 6 | Everything (J3 is your first RLS change; you need the muscle memory). | Nothing. |
| 7, 9, 10 | Reproduction, diagnosis, root cause, postmortem, **the spec for the fix**. | The fix code and the first draft of the regression test. Verify: probe verdicts + the checklist in `01-agentic-practice.md`. |
| 8, 11 | The spec, the design note (M1), deciding which reviewer findings are real. | Implementation, and a second model as adversarial reviewer. Verify every claim in its summary against code and lab output. |
| 12 | Stories and spoken answers. | Mock interviewer (`training/interview/MOCK_DEFENSE.md` with another model). |

## How you know you're done here
- You can explain, without notes, the three ways a Postgres role bypasses RLS (superuser, BYPASSRLS, owner without FORCE) and the one
  way a pooled connection leaks a tenant (session-level `SET`/`set_config(..., false)`).
- All 5 incident postmortems are written in `training/_work/` and each names a regression test that fails on its branch.
- You ran `training/agentic/WORKFLOW.md` end to end and scored yourself with `training/_answers/agentic-rubric.md`.

**Next repo:** `HNJOBTRACK` (same RLS skill through Supabase + Python/FastAPI async), then `grokbuildmultitenantproject`
(compound foreign keys + legacy-diff review). See `Desktop\opusorganize\apprenticeship\COMPETENCY_GRAPH.md`, row "DB-enforced tenant isolation (RLS)".
