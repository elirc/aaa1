# Ladder: multi-tenant CRM (aaa1)

The app is a Next.js 15 + Prisma 6 multi-tenant CRM. It has leads, contacts, deals, imports, exports, an outbox,
webhooks and retention, plus a polling worker (`src/worker.ts`). Tenant isolation on `main` is **app-level only**: every
repository adds `tenantId` (`src/lib/tenant/scope.ts`). `docs/learning/build-journal.md:143-146` records the choice to
defer Postgres RLS. This ladder is about **the database enforcing tenancy too**, and about what goes wrong in between.

Most tickets start from branch `training/base/rls-foundation` ("phase 1 of the RLS rollout", see `training/lab/rls/README.md` on that branch):
`git worktree add ../aaa1-lab training/base/rls-foundation`.

| Rung | Ticket | Skill it targets | Est. |
|---|---|---|---|
| Junior | [J1 Import status returns every row](J1-import-failed-rows-endpoint.md) | API design, pagination, ORM query, route test | 3 h |
| Junior | [J2 Accessible lead filters and deal moves](J2-accessible-lead-filters.md) | accessibility, React | 2 h |
| Junior | [J3 Move contacts onto withTenant()](J3-contacts-under-rls.md) | RLS basics, transactions, tests | 3 h |
| Mid | [M1 Finish the rollout: FORCE RLS](M1-force-rls.md) | RLS bypass rules, auth lookups before tenant is known | 1 day |
| Mid | [M2 Per-tenant import quotas + fair dispatch](M2-tenant-fairness.md) | noisy neighbours, per-tenant limits | 1 day |
| Mid | [M3 A slow webhook endpoint stalls every tenant](M3-webhook-timeouts.md) | timeouts, bulkheads, retries | 4 h |
| Mid | [M4 Search fires a request per keystroke](M4-lead-search-requests.md) | frontend performance, React Query | 3 h |
| Senior | [S1 Enterprise tenant wants its own database](S1-hybrid-tenancy.md) | tenancy models, migrations, cross-tenant reporting | design doc |
| Senior | [S2 Tenant offboarding: export + provable delete](S2-tenant-offboarding.md) | data lifecycle, outbox/webhooks/search, audit | design doc |
| Senior | [S3 AI lead scoring without cross-tenant leakage](S3-ai-lead-scoring.md) | LLM features, per-tenant isolation + cost limits | design doc |

Concept pages (apprenticeship `curriculum/`): 03 concurrency races, 14 load/back-pressure/timeouts, 11 accessibility,
12 frontend performance, 15 LLM features, 07 zero-downtime migrations. **There is no central RLS page yet.** It is
listed as a curriculum need in the batch report, so tickets here explain only what they need.

Rules for every ticket: answer the "Explain before touching" questions **in writing** first (paste them into
`training/_work/<ticket>.md`, which you create), and only then open `training/_answers/ladder/<ticket>.md`.
