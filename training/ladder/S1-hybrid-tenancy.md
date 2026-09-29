# S1: Enterprise tenant wants its own database

**Context.** Every tenant shares one Postgres schema. Isolation is `tenantId` columns + repository filters + (on the base branch)
RLS policies. The worker dispatches across all tenants from one process. Prisma has one `DATABASE_URL` (`src/lib/db/prisma.ts`).

**Scenario.** Sales has a 12,000-seat bank prospect. Their security questionnaire requires: (a) their data in a
dedicated database in `eu-central-1` with their own encryption key, (b) no shared worker processing their data alongside
others, (c) proof of isolation for auditors. Meanwhile finance wants a **cross-tenant** revenue dashboard across all
tenants, and platform ops want one place to see all stuck jobs.

**Write a design doc (≤ 3 pages)** covering:
1. Tenancy models for this codebase: pooled + RLS (today), schema-per-tenant, database-per-tenant, and hybrid (pooled for SMB, silo for enterprise).
   For each: migration story (N databases × `prisma migrate deploy`), connection pooling, noisy-neighbour behaviour, cost, blast radius.
2. Routing: how does a request find its database? Where does the tenant → cluster map live, and what happens during a tenant move?
   Which code in `src/lib/db/prisma.ts` / `src/lib/db/tenantDb.ts` changes?
3. Workers: per-silo worker, or one worker with per-tenant connection pools? What does "fair" mean now?
4. Cross-tenant reporting without breaking isolation: a read replica or warehouse, what role reads it, and what data is allowed there.
5. Moving an existing tenant from pooled to silo with minimal downtime (dual-write? logical replication? cutover checklist?).
6. How you prove isolation to an auditor: tests, canaries, access logs.
7. When would you *not* do this deal?

**Pressure points your reviewer will push on:** schema drift across 200 databases · a migration that half-applied ·
connection count explosion · a support engineer querying the wrong database · the cross-tenant dashboard quietly becoming a data lake of PII.

Answer (reference outline + rubric): `training/_answers/ladder/S1.md`
