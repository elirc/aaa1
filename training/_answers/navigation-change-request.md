# Reference placement: import dry run

1. **Placement.**
   - `src/app/api/imports/leads/route.ts`: accept `mode: "dry_run" | "import"` (default `import` for back-compat).
   - New `src/app/api/imports/[jobId]/confirm/route.ts` (POST, same permission as upload, plus an idempotent confirm).
   - `src/services/importService.ts`: `createLeadImport` sets the status `VALIDATING`, and `confirmImport` moves `PREVIEW_READY → QUEUED`.
   - `src/lib/jobs/importQueue.ts`: a new processor branch for `VALIDATING` jobs that validates rows (reuse `createLeadSchema`) and runs duplicate checks
     without creating leads, writing each row's outcome (`VALID | INVALID | DUPLICATE`) + reason.
   - `src/repositories/duplicateRepository.ts`: a tenant-scoped "existing lead by lower(email)" batch lookup (one query per chunk, not per row).
2. **Data.** Enum values `ImportStatus.VALIDATING/PREVIEW_READY/EXPIRED`, `ImportRowStatus.VALID/DUPLICATE/SKIPPED`, `ImportJob.previewExpiresAt`,
   `ImportJob.confirmedAt`. Adding enum values and nullable columns is additive, so `db push` applies it safely, **but** record it in a
   migration (start `prisma migrate` history with a baseline) since review finding #18 applies. Index: `Lead(tenantId, lower(email))`
   (an expression index via SQL) for the duplicate check.
3. **State machine.** VALIDATING → PREVIEW_READY → (confirm) QUEUED → RUNNING → COMPLETED/FAILED. PREVIEW_READY → EXPIRED (after 24 h, by the worker).
   PREVIEW_READY → CANCELED (user). Confirm is conditional: `updateMany where status = PREVIEW_READY and previewExpiresAt > now()`, so a double confirm is a no-op.
4. **Duplicates** use the same tenant scope as every repository, and run inside `withTenant` on the RLS branch.
5. **"Exactly the rows previewed".** Import only rows marked VALID at preview time (persisted), and re-check duplicates at import time.
   If a duplicate appeared in between, mark it `SKIPPED_DUPLICATE` rather than creating a second lead. That's the defensible choice: the preview promised
   "no duplicates", which beats promising "these exact rows". Say so in the UI.
6. **Tests.** Unit: the state transitions and the conditional confirm. Lab DB: two tenants with the same email both import (no cross-tenant duplicate hit),
   a foreign job id → 404, double confirm → one import, confirm after expiry → 409.
7. **Worker/noisy neighbour.** Validation is cheaper than import but still O(rows). Chunk it (ladder M2) and count it against the tenant's
   rows-per-day quota at validation time, so a dry run can't be used to hog the worker for free.
