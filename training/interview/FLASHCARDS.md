# Flashcards (front | back)

> **Spoilers:** cards 8, 9, 11 and 12 reveal incident root causes. Work incidents 001-005 first.

1. Where does `main` enforce tenant isolation? | Only in repository `where` clauses via `tenantScope()` (`src/lib/tenant/scope.ts`). There's no DB enforcement.
2. What does `withTenant()` do? | Interactive tx → `SET LOCAL ROLE crm_app` → `set_config('app.tenant_id', id, true)` → work → commit (settings discarded).
3. Why must tenant settings be transaction-local with Prisma? | Pooled connections: a session-level `SET ROLE`/`set_config` stays on the connection for the next borrower (incident 001).
4. Who bypasses RLS even with FORCE? | Superusers and roles with BYPASSRLS. The table owner bypasses unless FORCE is set.
5. `current_setting('app.tenant_id', true)` on a fresh connection? | NULL. After a local setting ends: `''`. Both match no row, so the policy is fail-closed.
6. What does `WITH CHECK` add to a policy? | It blocks INSERT/UPDATE of rows whose `tenantId` isn't the current tenant.
7. Worker tenant source? | The durable job row (`job.tenantId`, `requestedById`) → `buildWorkerAuthContext`. Never the enqueueing request.
8. Worker on a least-privilege RLS login sees what in `listQueuedImportJobs`? | Nothing: no tenant set → zero rows. Jobs sit QUEUED forever, silently (incident 002).
9. New table + RLS: what goes wrong if the policy list is hand-maintained? | The table ships without RLS. Code "inside withTenant" is then unprotected (incident 003).
10. What does the canary check? | Per `tenantId` table: RLS enabled, ≥1 policy, and a tenant with no rows sees zero rows.
11. Two walls, then both removed: how? | A refactor dropped app filters ("RLS covers it"), then a fix moved the job to the owner connection (incident 004).
12. Noisy-neighbour mechanism in incident 005? | 100 concurrent row transactions queue for 4 pool slots. Everyone waits (Globex p50 350 ms → 1.8 s), and waits over `maxWait` fail with "Unable to start a transaction in the given time". Here even the import's own rows failed.
13. Import crash mid-job on `main`? | Job stuck `RUNNING`, no lease. Re-run duplicates leads already created.
14. Outbox `FAILED` events? | Never auto-retried (`listPendingDomainEvents` only picks `PENDING`). Manual retry via `opsService`.
15. Webhook fetch timeout? | None (`webhookDeliveryWorker.ts:47`). A hung endpoint stalls every tenant's deliveries.
16. Export bug? | `pageSize: 1000` cap marked COMPLETED (`exportQueue.ts:71`), plus CSV formula injection.
17. Credential in the browser bundle? | `src/hooks/apiClient.ts:12-15` demo bearer token + tenant header.
18. Schema change process? | `prisma db push`, no migration history. Any rename is destructive.
19. Why 404 for a foreign tenant's id? | It doesn't confirm the resource exists (no enumeration oracle).
20. What does `tests/tenant-isolation.test.ts` actually prove? | The `where` object contains the tenantId string. It proves nothing about SQL results.
21. Why is `listQueuedImportJobs` limited to `select { id, tenantId }` on the base branch? | It's the one deliberate cross-tenant read, so it returns routing keys only.
22. Where are webhook secrets stored? | Plaintext `WebhookSubscription.secret` (`prisma/schema.prisma:770`).
23. A FIFO outbox with 1,500 events from tenant A: when does tenant B's event go out? | After A's backlog, at 25 per tick × 5 s.
24. Cheap per-tenant fairness in SQL? | Round-robin: pick the oldest N per tenant (window function / `DISTINCT ON`) with `FOR UPDATE SKIP LOCKED`.
25. First thing to check when "lists are randomly empty" after an RLS change? | Idle connection state: `current_user` + `current_setting('app.tenant_id', true)` on pooled connections.
