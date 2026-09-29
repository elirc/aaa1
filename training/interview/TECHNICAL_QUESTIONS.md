# Technical questions: aaa1 (answer out loud, then check `training/_answers/interview-questions.md`)

## Database-enforced tenancy (RLS)
1. `withTenant()` in `src/lib/db/tenantDb.ts` uses an interactive transaction with `SET LOCAL ROLE` + `set_config(..., true)`. Why is each "local" part essential with a pooled Prisma client?
2. The lab owner user `crm` is a superuser. Why does that make `FORCE ROW LEVEL SECURITY` irrelevant for it, and what does it mean for production role design?
3. `current_setting('app.tenant_id', true)`: what does it return on a fresh connection, and after a transaction that set it locally has committed? Is the policy in `prisma/rls/010_tenant_policies.sql` fail-open or fail-closed in each case?
4. `getSessionContext` looks up `AuthSession` by token hash before knowing the tenant. How do you keep that working once `AuthSession` is under FORCE RLS?
5. The worker's `listQueuedImportJobs` must see every tenant's queued jobs. How do you allow that without giving the worker cross-tenant read access to leads?
6. A teammate adds a table with a `tenantId` column. What in your process guarantees it gets a policy? (incident 003)

## Background jobs and multi-tenancy
7. Where does the worker get the tenant for an import job, and why is `buildWorkerAuthContext` rebuilt at processing time instead of stored at enqueue time?
8. The import worker crashes after row 3,000 of 5,000. What state is the job in on `main`, and what happens if someone re-queues it?
9. Why does a 1,500-row import from one tenant delay another tenant's webhooks? Walk through `runOnce()` and the outbox query.
10. Design per-tenant limits for imports. Where are they enforced, and how do you prevent two concurrent uploads from both passing a "rows per day" check?

## API design
11. `GET /api/imports/[jobId]` returns every row. How do you fix it without breaking existing clients?
12. Why return 404 rather than 403 for another tenant's resource id?

## Data / SQL
13. There's no `prisma/migrations` folder. What does that mean for renaming a column on `Lead` in production?
14. What index serves `listPendingDomainEvents` (`status = PENDING ORDER BY createdAt LIMIT 25`) when the table has 50M published rows?
15. The export worker uses `pageSize: 1000`. What's the bug, and how do you export 2M rows without loading them into memory?

## Security
16. `src/hooks/apiClient.ts` ships a bearer token. What's the real-world impact, and what should the UI do instead?
17. Webhook URLs only need `https://`. Describe an SSRF attack from a tenant admin and the controls you'd add.
18. Why is CSV export a security surface? (formula injection, PII, where the file lives)

## Frontend / testing
19. The lead search sends a request per keystroke. What can go wrong beyond load, and how do you prove your fix?
20. `tests/tenant-isolation.test.ts` asserts on `JSON.stringify(where)`. What bug class can it never catch, and what test would?
