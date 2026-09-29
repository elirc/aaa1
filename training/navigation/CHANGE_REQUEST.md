# Change request: "Import dry run"

**Request (from the onboarding team).** "Before an import creates 5,000 leads, show us what *would* happen: how many rows
are valid, which rows would fail and why, and which rows look like duplicates of existing leads (same email). Nothing is created
until the user confirms. A confirmed dry run must import exactly the rows that were previewed, even if someone edits the tenant's
leads in between."

**Before any agent writes code, you write (in `training/_work/change-request.md`):**
1. Where it belongs: the files/modules that change and any new ones. Route(s)? Service? Repository? Worker processor?
2. Data changes: new statuses on `ImportJob`/`ImportJobRow`? New columns? How will you apply them without `prisma migrate` history?
3. The state machine for a job, including dry run, confirmation, expiry, and cancellation.
4. Where duplicate detection runs and how it stays tenant-scoped (see `src/repositories/duplicateRepository.ts`).
   What index does "existing lead with this email in this tenant" need?
5. What "exactly the rows previewed" means when a duplicate appears between preview and confirm. Pick a behaviour and defend it.
6. Tests: which unit, which against the lab DB, which negative cases (another tenant's job id, double confirm, confirm after expiry).
7. What the worker does differently, and what the noisy-neighbour impact of a 40k-row dry run is (see ladder M2).

Reference placement and reasoning: `training/_answers/navigation-change-request.md`.
