# Reference answers: TECHNICAL_QUESTIONS.md

1. Prisma borrows a pooled connection per query unless you're in an interactive transaction. `SET LOCAL` and `set_config(..., true)` die at
   COMMIT/ROLLBACK, so the connection goes back clean. Session-level versions stay on the connection for the next borrower (incident 001: empty lists, idle connections left as `crm_app` + stale tenant).
2. Superusers (and BYPASSRLS roles) skip RLS unconditionally. FORCE only removes the *owner* exemption. So production needs a plain runtime
   role that isn't the owner, not a superuser, and without BYPASSRLS. The lab's `SET LOCAL ROLE crm_app` simulates that.
3. Fresh: NULL. After a local setting ends: `''`. `"tenantId" = NULL` → NULL, and `= ''` → false, so both are fail-closed for reads, and `WITH CHECK` makes writes error.
4. A `SECURITY DEFINER` lookup function by token hash (pinned `search_path`, returns one row, EXECUTE only for the app role), a narrow policy keyed on a token-hash GUC, or a dedicated auth role. See ladder M1.
5. A dispatcher function/role/view that returns only `(id, tenantId)` routing keys. All processing runs under `withTenant(job.tenantId)`.
6. The policy is generated for *every* table with a `tenantId` column (loop over `information_schema.columns`), and the canary runs in CI and on a schedule, failing on any table with RLS disabled or no policy (incident 003).
7. From `job.tenantId`/`requestedById` on the durable row. Rebuilding at processing time picks up role/membership changes made while the job was queued (`workerContext.ts` SENIOR NOTE), and it doesn't trust a stale request context.
8. `RUNNING` forever (no lease). The rows already imported are leads, but their `ImportJobRow` status may be IMPORTED. A re-queue re-runs `runImportJob` over *all* rows (it doesn't filter by row status), so you get duplicate leads.
9. `runOnce` = `Promise.all`. Imports run a whole job per tick and emit one `LEAD_CREATED` per row. The outbox takes the 25 oldest PENDING events globally, so tenant B's event waits behind A's backlog, and webhook deliveries are only created after publish.
10. At enqueue (fast feedback) and in the worker (defence). A per-tenant usage row updated atomically with a conditional upsert (ladder M2). `count(*)`-then-insert races.
11. Add a paginated rows endpoint. Keep `rows` on the old route capped + `rowsTruncated` for one release, then remove it (ladder J1).
12. 403 confirms existence. 404 doesn't leak it.
13. `db push` computes a diff and applies it destructively. A rename becomes drop + add = data loss. You need migration history and expand/contract (add column, dual-write, backfill, switch reads, drop later).
14. A partial index `ON "DomainEvent" ("createdAt") WHERE status = 'PENDING'` stays tiny however many events are published. For fairness, use `(tenantId, createdAt) WHERE status='PENDING'`.
15. Silent truncation at 1,000 while still marked COMPLETED. Stream with a cursor (`id > last` batches) into a file in object storage, and record row counts in the job.
16. Anyone with the bundle has an OWNER session for `tenant_acme` wherever the seed ran. The UI must use a real login (httpOnly session cookie), with the tenant from the session or a picker, never hard-coded.
17. A tenant admin registers `https://internal-admin.corp/…` or a DNS name that resolves to 10.x/169.254.x. The worker POSTs signed event data from inside the network, and the response body is stored (`responseBody` up to 2000 chars), so it's readable back. Controls: resolve and block private/link-local ranges at *connect* time (not only at validation), egress proxy, no redirects, don't store response bodies.
18. Formula injection (`=`, `+`, `-`, `@` prefixes). The file is bulk PII. `resultData` lives in Postgres rows and in an in-memory Map. It needs expiry, access audit, and a signed short-lived URL.
19. Stale results flicker, load × keystrokes, DB transactions × keystrokes, and requests left running after navigation. Prove it with a fake-timer test counting fetches and an out-of-order response test (ladder M4).
20. Any bug where the Prisma query *shape* includes tenantId but the SQL doesn't restrict it (relation filters, `OR` branches, raw SQL, a query on a different model). You need a DB-backed test that seeds two tenants and asserts on returned rows, or the RLS canary.
