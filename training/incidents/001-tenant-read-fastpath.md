# INC-001: "My leads disappeared" (intermittent)

**Branch:** `training/incidents/001-tenant-read-fastpath` · **Severity:** SEV-2 · **Started:** after Tuesday's deploy

## What on-call sees
Support, 09:40: *"Several Acme and Globex reps say the Leads page is sometimes empty ('0 records'). Refreshing usually fixes it.
Nothing was deleted: the leads are there again on the next refresh."*

Dashboard (15 min window after the deploy):
```
GET /api/leads   p95 184 ms -> 121 ms   (improved)
GET /api/leads   5xx rate 0.0%          (unchanged)
GET /api/leads   responses with items=0: 0.4% -> 37%
POST /api/leads  5xx rate 0.0%          (unchanged)
```
App log (no errors logged):
```
{"level":"info","event":"http.request.completed","path":"/api/leads","tenantId":"tenant_acme","status":200,"durationMs":96}
```
Reproduction harness (lab, this branch): `probe-concurrency.ts` with 240 operations at concurrency 8:
```
tally { ok: 150, empty_list: 89, foreign_row: 0, pool_wait: 1, error: 0 }
  49x empty_list: acme
  40x empty_list: globex
VERDICT: FAIL - see tally above
```
On `training/base/rls-foundation` the same probe gives `ok: 240` and `VERDICT: PASS`.

## Suspect PR (merged Tuesday): "perf(leads): skip the interactive transaction on the lead list read path" (PERF-318)
```diff
+export async function withTenantRead<T>(tenantId: string, work: (db: typeof prisma) => Promise<T>): Promise<T> {
+  if (!tenantId) {
+    throw new Error("withTenantRead() called without a tenantId");
+  }
+
+  await prisma.$executeRawUnsafe(`SET ROLE ${RLS_ROLE}`);
+  await prisma.$executeRaw`SELECT set_config('app.tenant_id', ${tenantId}, false)`;
+  return work(prisma);
+}
```
```diff
-  return withTenant(context.tenantId, (tx) => leadRepository.listLeads(context, query, tx));
+  return withTenantRead(context.tenantId, (db) => leadRepository.listLeads(context, query, db));
```

## Your job
1. Reproduce it: `git worktree add ../aaa1-inc001 training/incidents/001-tenant-read-fastpath`, then follow `training/lab/rls/README.md` (fresh `LAB_DB`), and run `npx tsx training/lab/rls/probe-concurrency.ts`.
2. Explain *exactly* why reps see **empty** lists and not other tenants' leads. Then explain under what change they *would* see other tenants' leads.
3. The probe also prints the state of idle pooled connections. Explain every field.
4. Fix it, keeping as much of the perf win as is honestly possible. Write the regression test and a 1-page postmortem.

Answer: `training/_answers/incidents/001.md`
