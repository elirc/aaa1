# INC-002: Imports stuck in QUEUED, worker "healthy"

**Branch:** `training/incidents/002-worker-least-privilege` · **Severity:** SEV-2 · **Started:** after the security hardening release

## What on-call sees
Ticket from Globex, 14:05: *"We uploaded a 2-row CSV two hours ago. The import page still says QUEUED. Also, our
'new lead → Slack' workflow stopped firing this afternoon."*

Worker logs (the process is up, no errors, ticks are *fast*):
```
{"level":"info","event":"worker.run.completed","imports":{"processedImports":0},"outbox":{"processedEvents":0,"createdDeliveries":0,"triggeredRules":0},"durationMs":56}
{"level":"info","event":"worker.run.completed","imports":{"processedImports":0},"outbox":{"processedEvents":0,"createdDeliveries":0,"triggeredRules":0},"durationMs":89}
```
Admin console (owner connection), `ImportJob`:
```
id                         tenantId       status  successRows  ageSeconds
cmug51i090001w2ag3ds2d5js  tenant_globex  QUEUED  0            7210
```
(The age is the scenario's. In the lab reproduction the same row is still QUEUED after 3 ticks / 30 s.)
Metrics: `worker.runs.errors` = 0. `worker.runs.duration` p50 dropped from ~4 s to 60 ms at the release.
The web app works normally. Leads created through the UI appear immediately.

## Suspect PR (in the release): "security(worker): connect the worker with least-privilege credentials" (SEC-212)
```diff
+// SEC-212 (least privilege): the worker never runs migrations or DDL, so it should not hold the owner credentials.
+// Deploy sets CRM_PROCESS=worker and WORKER_DATABASE_URL (the crm_app login) on the worker service only.
+const workerDatasourceUrl = process.env.CRM_PROCESS === "worker" ? process.env.WORKER_DATABASE_URL : undefined;
+
 export const prisma =
   globalForPrisma.prisma ??
   new PrismaClient({
+    ...(workerDatasourceUrl ? { datasourceUrl: workerDatasourceUrl } : {}),
```
Deploy config for the worker service: `CRM_PROCESS=worker`, `WORKER_DATABASE_URL=postgresql://crm_app:…`

## Your job
1. Reproduce it: lab with a fresh `LAB_DB` on this branch, `npx tsx training/lab/rls/probe-worker.ts enqueue`, then
   `CRM_PROCESS=worker npx tsx training/lab/rls/probe-worker.ts tick 3`.
2. Explain why nothing fails loudly, and which other job types are silently affected.
3. The security goal of the PR is legitimate. Propose a fix that keeps least privilege for the worker. Don't just revert.
4. What alert would have paged within 10 minutes? Regression test + postmortem.

Answer: `training/_answers/incidents/002.md`
