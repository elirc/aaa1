# M2: Per-tenant import quotas + fair dispatch

**Context.** One worker process (`src/worker.ts`) runs a tick every `CRM_WORKER_INTERVAL_MS` (5 s). Each tick runs
imports, exports, outbox, reminders and webhooks in `Promise.all`. Every dispatcher is global FIFO:
- `listQueuedImportJobs(limit=10)` → `orderBy createdAt asc`, and `runImportJob` processes **every row of a job** in one go.
- `listPendingDomainEvents(limit=25)` → `orderBy createdAt asc`. Each imported row emits a `LEAD_CREATED` event.
- Nothing limits how many imports or rows a tenant may queue.

Measured on the lab base (`training/lab/rls/probe-noisy.ts`, 400-row Acme import): the import tick took ~180 s on a loaded laptop.
Globex requests stayed healthy on the base branch, but Globex's automations wait behind Acme's event backlog.

**Ticket (customer success, 3 escalations).** "Whenever a big customer onboards, small customers' workflow rules and
webhooks lag by minutes. One small customer's import sat in QUEUED for 40 minutes behind someone else's."

**Constraints.**
- No new infrastructure this quarter: Postgres + the existing worker only.
- Limits are per tenant and configurable per plan (store them somewhere you can change without a deploy).
- A tenant over its limit gets a clear API error (which status code?), not a silent queue.

**Definition of done.**
- Per-tenant limits: max concurrent imports, max rows per import, max rows per day. Enforced at enqueue time and rechecked in the worker.
- Fair dispatch: one tenant's backlog can't delay another tenant's first event by more than one tick. Show it with a
  modified `probe-noisy.ts` (two tenants, 1,000 vs 5 events).
- Import processing is chunked and resumable (N rows per tick, progress saved), so a worker restart doesn't redo or lose rows.
- Metrics: per-tenant backlog and oldest-pending age (see apprenticeship `curriculum/14-load-backpressure-timeouts.md`, `09-telemetry-correctness.md`).

**Explain before touching.**
1. Draw one tick today: which queries run, in what order, holding which connections, for how long?
2. Global FIFO vs round-robin per tenant vs weighted fair queuing. What does each cost in SQL (think `DISTINCT ON`, window functions, `FOR UPDATE SKIP LOCKED`)?
3. If two worker replicas run, does your fairness still hold? Does your quota check still hold?
4. Where does "max rows per day" live, and how do you stop two concurrent uploads from both passing the check?
5. What's the user-visible behaviour when Acme hits the limit halfway through an onboarding week?

<details><summary>Hints</summary>

- `ImportJobRow.status` already exists. It's the basis for resumable chunks.
- Look at `claimImportJobForWorker` for the claim pattern you'd extend.
</details>

Answer: `training/_answers/ladder/M2.md`
