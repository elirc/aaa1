# System design: take this CRM to 50× and enterprise tenants

**Prompt.** Today: one Postgres, one Next.js app, one polling worker, ~200 SMB tenants. In 18 months: 10,000 tenants,
20 enterprise tenants with 5,000+ seats each, EU and US data residency, 30M leads, 2 billion activities, and imports of up
to 1M rows. Sales wants SOC 2 + "dedicated infrastructure" as an upsell.

Design it. Start from the real code: `src/worker.ts`, the job tables, `src/lib/db/prisma.ts`, `src/lib/tenant/scope.ts`.

## Pressure points the interviewer will push on
1. **Tenancy model:** pooled + RLS vs silo for enterprise. How is a request routed to its database? What owns the tenant → cluster map? (ladder S1)
2. **Connection budget:** 10k tenants × app replicas × Prisma pools vs Postgres `max_connections`. Where does PgBouncer go, and what does transaction pooling do to `SET LOCAL`/`set_config` (incident 001)?
3. **Jobs:** replace the polling loop? `SKIP LOCKED`, per-tenant queues, weighted fairness, and what "exactly once" means for imports that create leads.
4. **Noisy neighbours at every layer:** DB CPU, pool slots, worker slots, outbox throughput, webhook egress, search indexing. Name the limit and the metric for each.
5. **Hot tables:** `Activity` at 2B rows. Partitioning by tenant, by time, or both? What does RLS cost on a partitioned table?
6. **Residency:** an EU tenant's data, backups, logs, and webhook payloads. What crosses regions (the auth lookup? the global `User` table?).
7. **Cross-tenant analytics** for the business without a PII data lake.
8. **Offboarding at scale:** deleting a 50M-row tenant without hurting others (ladder S2).
9. **Migrations:** 40 silo databases + the pool. Expand/contract, and how you detect drift.

## Follow-up "what ifs"
- "The tenant map service is down." What still works?
- "An enterprise tenant's import takes their silo DB to 100% CPU." Who else notices? (Nobody, if silo is done right. Prove it.)
- "Postgres commits the lead, but the outbox publish to the new queue fails." Walk through recovery.
