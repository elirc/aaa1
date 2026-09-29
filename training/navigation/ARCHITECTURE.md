# Architecture reconstruction (with evidence)

`main` @ 0a99ba0. Every claim cites a path. Unverified claims are marked UNKNOWN.

## System context
- **Web/API:** a Next.js 15 app router. API routes live under `src/app/api/**/route.ts` (57 files under `src/app`), and one UI page lives at
  `src/app/crm/leads/page.tsx` (React 19 + TanStack Query, `src/hooks/*`).
- **Worker:** `src/worker.ts` (`npm run worker`). It is a polling loop every `CRM_WORKER_INTERVAL_MS` (default 5000) running five processors in `Promise.all`.
- **Database:** PostgreSQL via Prisma 6. There are 37 models in `prisma/schema.prisma` and **no `prisma/migrations/`**: schema changes go through `prisma db push` (`package.json` `db:push`).
- **Outbound:** customer webhooks (`src/lib/jobs/webhookDeliveryWorker.ts`). No email, no object storage, no cache, no queue broker.
- **Clients:** the browser UI (demo credentials in `src/hooks/apiClient.ts`), and API tokens via `x-api-key` (`src/app/api/v1/*`).

## Layers (enforced by convention only)
`route.ts` (parse + `withAuth(permission)`) → `services/*` (business rules, transactions) → `repositories/*` (Prisma queries, `tenantScope`)
→ Prisma. Evidence: `src/app/api/leads/route.ts` → `src/services/leadService.ts` → `src/repositories/leadRepository.ts`.
Repositories take an optional `db` argument so services can pass a transaction client (`LeadDb = Pick<typeof prisma, "lead">`).

## Three request flows
1. **Create lead** `POST /api/leads`: `withAuth(request, "lead:create")` (`src/lib/middleware/withAuth.ts`) → `getSessionContext`
   (`src/lib/auth/session.ts`: bearer token hashed → `AuthSession` → membership for `x-tenant-id`) → `assertPermission`
   (`src/lib/auth/permissions.ts:147`) → `createLeadSchema.parse` → `leadService.createLead`: `resolveAssignableOwner` (owner
   connection), then one transaction: `leadRepository.createLead` + `writeAuditLog` + `emitDomainEvent` (the outbox row) +
   `syncLeadSearchDocument` (`leadService.ts:72`) → `serializeLead` (field-level access, `src/lib/auth/fieldAccess.ts`).
2. **CSV import** `POST /api/imports/leads` → `importService` parses CSV (`src/lib/import/csv.ts`), creates `ImportJob` + rows →
   `enqueueImportJob` (no-op unless `CRM_INLINE_WORKER=true`) → worker `processPendingImportJobs` → `listQueuedImportJobs` (global FIFO)
   → `claimImportJobForWorker` (QUEUED→RUNNING) → `buildWorkerAuthContext(tenantId, requestedById)` (`src/lib/jobs/workerContext.ts`)
   → one `createLead` per row (each its own transaction + outbox event) → job status → `IMPORT_COMPLETED` event.
3. **Outbox → webhook**: `processPendingDomainEvents` (`src/lib/jobs/outboxWorker.ts`) → claim (PENDING→RUNNING) → workflow rules →
   `createWebhookDelivery` per active subscription → PUBLISHED. Then `processPendingWebhookDeliveries` → claim → signed `fetch` →
   succeeded, or failed with backoff (`nextRetryAt`, max 5 attempts).

## Data model essentials
- Every tenant-owned table has `tenantId` (35 of them; the list is in `prisma/rls/010_tenant_policies.sql` on the base branch). `Tenant`/`User` are global.
- Soft delete: `deletedAt` on leads/contacts/deals. Purged by `retentionService` except rows under a `RetentionHold`.
- Visibility inside a tenant: `visibilityForRole` → `tenant | team | owned` (`permissions.ts:159`). `visibleOwnerIds` come from the team tree in `session.ts`.
- Job tables with status machines: `ImportJob`/`ImportJobRow`, `ExportJob`, `DomainEvent`, `WebhookDelivery`, plus reminders on `Activity` (UNKNOWN: exact reminder state machine, see `src/lib/jobs/reminderWorker.ts`).

## Tenant isolation today
App-level only: `tenantScope(context)` in `src/lib/tenant/scope.ts`, spread into each repository `where`. There's no DB enforcement on `main`.
The deliberate deferral is recorded at `docs/learning/build-journal.md:143-146`. On `training/base/rls-foundation`, RLS is phase 1 (`src/lib/db/tenantDb.ts`).

## Tests
33 vitest files in `tests/`. All unit-level with mocked Prisma (`vi.mock`, fake `db` objects). No DB, no HTTP server, no browser.
`tests/route.integration.test.ts` calls route handlers with mocked services. Status on this laptop: the base branch's 3 touched files pass (4 tests).
The full-suite result is in the batch report.

## Build / deploy
`next build` + `tsx src/worker.ts`. No Dockerfile, no CI config, no deploy manifests in the repo. `build-final.log` stops mid-build,
so it's UNKNOWN whether the build passes. The deploy target is UNKNOWN.
