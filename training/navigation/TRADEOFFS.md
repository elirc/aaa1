# Senior trade-offs: "Why?" drills

For each one, write your own version of the missing parts before reading on. The first one is filled in as an example.
The rest leave the options for you. Answers: `training/_answers/navigation-tradeoffs.md`.

## T1: Tenant isolation in repositories, not in the database (`src/lib/tenant/scope.ts`, `docs/learning/build-journal.md:143-146`)
- **Problem:** 35 tables hold data from many tenants. A missing filter is a data breach.
- **Naive approach:** remember to add `tenantId` everywhere.
- **Where it fails:** new code, raw SQL, relation filters, workers without a request, a tired reviewer.
- **Options:** A) app filters only (today) · B) Postgres RLS + app filters · C) schema-per-tenant · D) database-per-tenant.
- **Trade-offs:** A is visible and cheap, with zero defence in depth. B adds a second wall but brings connection-state pitfalls (incidents 001, 002),
  bypass-role pitfalls (004) and policy coverage gaps (003). C/D give strong isolation at the cost of migrations × N, connection counts, and harder cross-tenant ops.
- **Choice made:** A, "for teachability", with a schema that allows B later.
- **Failure modes:** a silent cross-tenant read or write. Nothing alerts.
- **How it's tested:** `tests/tenant-isolation.test.ts` checks the `where` object shape (not SQL results).
- **How it's monitored:** it isn't.
- **When to revisit:** first enterprise security questionnaire, first raw SQL, or first second engineer. In practice: now.

## T2: Polling worker over DB tables instead of a queue broker (`src/worker.ts`, job tables)
Fill in: problem · naive approach · where it fails · options (at least: DB polling + `SKIP LOCKED`, Redis/BullMQ, a cloud queue, durable execution) ·
trade-offs · choice · failure modes · test · monitor · revisit.

## T3: Outbox events written in the business transaction (`leadService.createLead` → `emitDomainEvent(..., tx)`)
Fill in the same template. Hint: compare with emitting after commit, and with CDC (logical decoding).
See apprenticeship `curriculum/01-transactional-outbox.md`.

## T4: One `createLead` transaction per imported row (`src/lib/jobs/importQueue.ts:87`)
Fill in the same template. Consider: batch insert, per-chunk transactions, per-row savepoints, and what each does to
per-row error reporting, outbox volume, and other tenants (incident 005).

## T5: Session bound to one tenant + `x-tenant-id` header (`src/lib/auth/session.ts:27-58`)
Fill in the same template. Consider: tenant in the token, tenant switcher, subdomain-per-tenant.
