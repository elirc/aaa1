# Reference: TRADEOFFS.md T2-T5

## T2: Polling worker over DB tables
- Problem: background work (imports, exports, outbox, webhooks, reminders) must survive restarts and be inspectable.
- Naive: in-process `setTimeout` (still present as `CRM_INLINE_WORKER`).
- Where it fails: lost on deploy/scale-down, invisible, no retry.
- Options: A) DB tables + polling (today) · B) the same with `FOR UPDATE SKIP LOCKED` + leases · C) Redis/BullMQ · D) cloud queue (SQS) · E) durable execution (Temporal-style).
- Trade-offs: A/B have one datastore, transactional enqueue (the outbox row in the same tx), and you can query state with SQL, but they poll and load the primary DB.
  C/D give push delivery and scale, but enqueue isn't transactional with the business write (so you need an outbox anyway). E gives the best failure semantics and the most new infrastructure.
- Choice: A. It's reasonable at this scale, **but** it's missing leases, fairness and timeouts (review #3, #5, #6).
- Failure modes: stuck RUNNING rows, FIFO starvation, tick blocked by the slowest processor.
- Test/monitor: oldest-pending age per job type and tenant, and a count of RUNNING rows older than the lease.
- Revisit: when poll load on the primary shows up in `pg_stat_statements`, or when you need more than about 2 worker replicas.

## T3: Outbox in the business transaction
Writing `DomainEvent` with the lead in one transaction means an event exists iff the lead exists. Emit-after-commit loses events on a crash.
CDC removes the table but adds infrastructure and couples consumers to the schema. The cost: outbox volume scales with business writes (one per imported row), so the relay must be fast and fair. It's delivered at least once, so consumers dedupe. Monitor publish lag. Apprenticeship `curriculum/01-transactional-outbox.md`.

## T4: One transaction per imported row
Per-row transactions give per-row error reporting and small locks, but N round-trips × 4 statements, N outbox events, and a pool slot per in-flight row.
Batch insert (`createMany`) is fast but loses per-row errors and skips per-lead side effects (audit, search, events) unless you rebuild them in bulk.
Middle ground: chunks of ~200 rows per transaction with savepoints for per-row errors, plus bounded concurrency (**never** unbounded `Promise.all` on a shared pool, incident 005).
Revisit when imports become >100k rows. Then use a staging table + set-based SQL.

## T5: Session bound to one tenant + `x-tenant-id`
It's simple and explicit, and a token can't be replayed against another tenant. The costs: multi-tenant users need several sessions, and the header duplicates session state.
Alternatives: the tenant embedded in the session with a server-side "switch tenant" that issues a new session, or subdomain-per-tenant (the tenant comes from the host, which helps cookies and CSP but complicates routing).
Revisit when agencies/consultants with many tenants become a customer segment.
