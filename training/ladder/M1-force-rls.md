# M1: Finish the rollout: FORCE RLS

**Context.** Phase 1 (`training/base/rls-foundation`) enables RLS but doesn't force it. Every path that hasn't moved
to `withTenant()` runs as the table owner and bypasses the policies. In the lab the owner is also a **superuser**
(`training/lab/rls/env.sh`), and superusers bypass RLS even with FORCE. Some reads legitimately happen *before*
a tenant is known, or *across* tenants:
- `getSessionContext()` in `src/lib/auth/session.ts` looks up `AuthSession` by `tokenHash` (AuthSession is in the policy list).
- `findApiTokenByHash()` for `x-api-key` auth.
- Worker dispatch reads: `listQueuedImportJobs`, `listPendingDomainEvents`, `listPendingWebhookDeliveries`, reminders, exports.

**Ticket (security review finding SEC-230).** "RLS today is opt-in per code path. Make it the default: a query that
forgets to scope itself must return nothing, not everything. List and handle every legitimate exception explicitly."

**Constraints.**
- App runtime login must not be a superuser, own the tables, or have BYPASSRLS. Migrations keep a separate owner role.
- Every exception is a named, reviewable mechanism: a dedicated role, a `SECURITY DEFINER` function, or a narrow extra policy.
  "Use the owner connection" doesn't count.
- Ship it without a big-bang deploy. Say what order you roll out the changes in.

**Definition of done.**
- `ALTER TABLE ... FORCE ROW LEVEL SECURITY` (or equivalent via roles) on every tenant table, applied by a migration you can re-run.
- Session and API-token auth still work. The worker still dispatches jobs for both tenants in the lab.
- `training/lab/rls/canary.ts` extended: it fails if any tenant table is not forced, or if the app login can see rows without `app.tenant_id`.
- A written list of every exception, why it exists, and what stops it from growing.

**Explain before touching.**
1. Who owns the tables today, and which login does the app use? Why do both matter for RLS?
2. How do you authenticate a request (find the session) under RLS when the tenant is what you're trying to find out?
   Compare a narrow policy on `AuthSession`, a `SECURITY DEFINER` lookup function, and a separate auth role.
3. The worker's dispatcher must see queued jobs from every tenant, but it must never read customer data across tenants. Design that split.
4. What does `current_setting('app.tenant_id', true)` return on a fresh connection, and after a transaction that set it with `is_local=true` ends? Is your policy fail-closed in both cases?
5. What is your rollback plan if FORCE breaks a path you missed?

<details><summary>Hints</summary>

- `pg_class.relforcerowsecurity`, `pg_roles.rolbypassrls`, `ALTER TABLE ... OWNER TO`.
- `SECURITY DEFINER` functions run as their owner. Pin `search_path` in them.
</details>

Answer: `training/_answers/ladder/M1.md`
