# Model review: aaa1 `main` @ 0a99ba0

Ranked by production severity. "AI smell" marks patterns typical of old AI-generated code.
Line numbers are for `main`.

| # | Sev | Category | Evidence | What happens in production | AI smell |
|---|---|---|---|---|---|
| 1 | S1 | security / tenancy | `src/lib/tenant/scope.ts`, every repository; `docs/learning/build-journal.md:143-146` | Tenant isolation is only a `where` clause each developer must remember. One forgotten `tenantScope()` (or one raw query) leaks another tenant's data, and nothing in the DB stops it. The docs deferred RLS "for teachability". There's no second wall and no canary. | |
| 2 | S1 | security | `src/hooks/apiClient.ts:12-15` + `prisma/seed.ts:76-96` | The browser bundle hard-codes `Bearer demo-owner-token` and `x-tenant-id: tenant_acme`. The seed creates that session. Any deployment that ran the seed has a public OWNER credential, and the UI can't work as any other user. | hard-coded credential/fallback |
| 3 | S2 | failure handling | `src/lib/jobs/importQueue.ts:87` loop; `src/repositories/importRepository.ts` `claimImportJobForWorker` sets `RUNNING` | A crash mid-import leaves the job `RUNNING` forever: no lease, no heartbeat, no resume. Re-queuing by hand re-imports rows already turned into leads (duplicates), because `ImportJobRow.status` isn't used to skip done rows. | missing failure path |
| 4 | S2 | performance / noisy neighbour | `importQueue.ts:87`, `src/worker.ts:27`, `src/repositories/domainEventRepository.ts:35` | A tenant's 40k-row import (2 MB allowed, `importSchemas.ts:26`) runs in one tick, row by row, and its 40k `LEAD_CREATED` events go FIFO ahead of everyone else's (25/tick). Other tenants' automations lag for minutes to hours. There are no per-tenant limits anywhere. | |
| 5 | S2 | failure handling | `src/lib/jobs/webhookDeliveryWorker.ts:47` | `fetch` has no timeout. One hung customer endpoint blocks the sequential loop, so nobody's webhooks go out, and `runOnce()` (`Promise.all`) doesn't finish until it returns. Crashing after the claim leaves deliveries `RUNNING` forever (the claim only picks `PENDING`/`FAILED`). | |
| 6 | S2 | failure handling | `domainEventRepository.ts:35` (`status: PENDING` only), `markDomainEventFailed` | A `FAILED` outbox event is never retried automatically (only `opsService.retryOutboxOperation` by hand). A `RUNNING` event whose worker died is never picked up again. Workflow rules may already have run (`outboxWorker.ts` applies rules before `markDomainEventPublished`), so a manual retry re-applies them. | |
| 7 | S2 | correctness | `src/lib/jobs/exportQueue.ts:71` | Exports are capped at `pageSize: 1000` and still marked `COMPLETED`. A tenant with 5,000 deals silently gets 1,000. | silent truncation |
| 8 | S2 | security | `exportQueue.ts:105`, `escapeCsv` | CSV formula injection: a deal named `=HYPERLINK(...)` is written as-is, and Excel runs it on the exporter's machine. | |
| 9 | S3 | performance / privacy | `src/repositories/importRepository.ts:57` (`findImportJob` includes all rows) | The polling endpoint returns every row, including raw CSV PII, every 2 s. A 40k-row job means MBs per poll (ladder J1). | |
| 10 | S3 | operability / memory | `exportQueue.ts:24,77,98` | `generatedExports` is a module-level `Map` that is never cleared, so it grows with every export. It exists only in the worker process, so `getGeneratedExport` returns undefined in the web process. The download route reads `resultData` instead (`app/api/exports/deals/[jobId]/download/route.ts:25`), so the Map is dead weight. | dead parallel implementation |
| 11 | S3 | failure handling | `importQueue.ts:37-41`, `exportQueue.ts:27-31` | `CRM_INLINE_WORKER=true` runs jobs in a `setTimeout` inside the web process: fire-and-forget, lost on deploy/scale-down, and invisible to the job table's state machine except via the claim. | |
| 12 | S3 | security | `src/lib/validation/webhookSchemas.ts:16` | Webhook URLs only need `https://`. There's no block on private/link-local ranges or DNS rebinding, so it's an SSRF vector from the worker's network position. | |
| 13 | S3 | security | `prisma/schema.prisma:770` (`WebhookSubscription.secret String`) | Signing secrets are stored in plaintext. A DB read (or a leaked backup) lets anyone forge webhooks to every customer. | |
| 14 | S3 | tests | `tests/*.test.ts` (18 of 33 files use `vi.mock` or `as never` fakes); `tests/tenant-isolation.test.ts` | No test ever talks to Postgres. `tenant-isolation.test.ts` asserts that `JSON.stringify(where)` contains `"tenantId":"tenant_acme"`, which proves the object shape, not the SQL result. A Prisma relation filter that ignores the tenant would pass. | tests that assert on mocks |
| 15 | S3 | operability | `src/worker.ts` | One process runs five job types in `Promise.all`: no heartbeat, no graceful shutdown (the file admits it), no per-job-type timeout, and the tick interval doesn't adapt. One slow processor delays the other four. | |
| 16 | S3 | correctness | `src/lib/auth/session.ts:27-43` | Auth trusts `x-tenant-id` to *select* the membership, then checks `session.tenantId === requestedTenantId`, so a session is locked to one tenant. That's fine, but a user in two tenants needs two sessions, and the header is redundant with the session. It's a design smell that will cause bugs when multi-tenant users arrive. | |
| 17 | S3 | tenancy / RLS readiness | `session.ts:43` (`authSession.findUnique` by `tokenHash`) | Auth reads a tenant-owned table *before* the tenant is known. Any future FORCE RLS rollout breaks login unless this is designed for (ladder M1). | |
| 18 | S3 | accessibility | `src/components/crm/LeadTable.tsx:21-38`, `DealBoard.tsx:55-62` | The search input and status select have no accessible name. The move button is icon-only with a `title`, and there's no status announcement after a move (ladder J2). | |
| 19 | S3 | performance (frontend) | `src/hooks/useLeads.ts`, `LeadTable.tsx:24-26` | One request per keystroke, no abort, and results can flicker (ladder M4). | |
| 20 | S4 | operability | `.env.example` `APP_SESSION_SECRET` | The variable is declared but never read anywhere in `src/`. It suggests sessions are signed. They aren't: they're opaque tokens hashed with SHA-256, which is fine, but the config lies. | config that does nothing |
| 21 | S4 | docs vs reality | `build-final.log` | Named "final", but the log ends at "Linting and checking validity of types…" with no success or route table. Whether `next build` passes is **UNKNOWN**. | "presented as working" |
| 22 | S4 | maintainability | `src/repositories/retentionRepository.ts:17-26` (`RetentionDb` typed as `any` fields) | Typed as `any` on purpose, so Prisma type errors in the purge (the most destructive code) go unchecked. | `any` to silence the compiler |
| 23 | S4 | data integrity | `retentionService.ts` (main) | Purge planning and purge execution are separate transactions. A hold created between them is ignored for rows already in the plan. The window is small, but this is legal-hold data. | |
| 24 | S3 | data integrity / ops | no `prisma/migrations/`; `package.json` `db:push` | Schema changes go through `prisma db push` with no history. A renamed column is a drop + add (data loss), there's no review artifact for DDL, and no way to run expand/contract. It also blocks shipping RLS policies as versioned migrations. | |

## Strengths worth keeping (a review isn't only a list of defects)
- Contexts are derived from persisted session/membership/token rows, never from caller-supplied roles (`session.ts` SENIOR NOTE).
- The outbox *write* is in the same transaction as the business write (`leadService.createLead` passes `tx` to `emitDomainEvent`).
- Worker claims are conditional `updateMany` with the expected status (`claimDomainEvent`, `claimWebhookDelivery`), so double-processing between two workers is avoided.
- Webhooks are signed with timestamp + HMAC (`buildWebhookSignature`).

## How to grade yourself
- Found #1, #3, #4, #5 → you're reading like an on-call engineer.
- Found #2, #14, #21 → you're catching AI-generated "looks done" smells.
- Missed all of #3/#5/#6 → practise "what if the process dies *here*" on every state transition (apprenticeship `curriculum/01-transactional-outbox.md`, `18-durable-execution.md`).
