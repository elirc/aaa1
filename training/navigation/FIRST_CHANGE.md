# Before your first production change here

1. **Every query you write must be tenant-scoped, and today nothing but review checks it.** Use `tenantScope(context)`
   (`src/lib/tenant/scope.ts`) in every repository `where`, including `updateMany`/`deleteMany` and nested relation filters.
   On the RLS branch, also run inside `withTenant()` and run `training/lab/rls/canary.ts`.
2. **Worker code has no request.** The tenant comes from the durable job row (`job.tenantId`), and the actor from
   `requestedById` via `buildWorkerAuthContext`. Never pass a context captured at enqueue time, and never reuse one across jobs.
3. **Transactions are explicit.** A service that writes a business row + audit log + outbox event + search document must pass
   the same `tx` to all four (`leadService.createLead` is the model). A missing `tx` compiles fine and is a partial write waiting to happen.
4. **Every job-table status transition is a crash point.** Know which state a row is left in if the process dies after each
   `update*` call (review findings #3, #5, #6).
5. **Schema changes go through `prisma db push`.** There's no migration history, so any column rename or drop in production is
   destructive. Write the expand/contract plan (apprenticeship `curriculum/07-zero-downtime-migrations.md`) before touching the schema.
6. **Permissions** are strings checked once in the route (`withAuth(request, "lead:create", …)`). Field-level redaction happens in serializers
   (`src/lib/auth/fieldAccess.ts`). A new field on a model isn't redacted until you add it there.
7. **Tests are mock-based.** A green `npm test` doesn't prove the SQL is right. For anything touching queries or tenancy, run it against
   the lab database (`training/lab/rls/README.md` on the base branch).
8. **Run:** `npm ci`, `npx prisma generate`, `npm test`. For DB work, use the lab `setup.sh`. `npm run worker:once` runs one tick.
