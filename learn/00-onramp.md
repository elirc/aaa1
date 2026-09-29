# aaa1 on-ramp: 8 junior warm-ups

Do these on `main` before any `training/` ticket. Write your answers in `training/_work/onramp.md`.
Sealed answers: `learn/_answers/00-onramp.md` (open only after you've written yours).
None of these need the database. Exercises 5 and 6 need `node_modules` (`npx vitest run <file>`).

---

### 1. Trace one request end to end (20 min)
A browser loads the Leads page and calls `GET /api/leads?page=1`. List, in order, every file and function the request passes
through until `prisma.lead.findMany` runs, and back until JSON leaves the server. Start at `src/hooks/useLeads.ts`.
For each hop write one line: *what does this layer decide?* (e.g. "withAuth: who are you and may you do `lead:read`").

### 2. Predict a `where` clause (15 min)
Read `listLeads` in `src/repositories/leadRepository.ts`, `combineWhere`/`compileSearch`/`compileFilterGroup` in
`src/lib/filtering/filterCompiler.ts`, and `src/lib/tenant/scope.ts`.
Write the exact object passed as `where` to `findMany` for:
- (a) an `OWNER` of `tenant_acme` (visibility `"tenant"`), `search: ""`, no filters;
- (b) a `SALES_REP` `user_rep` of `tenant_acme` (visibility `"owned"`, `visibleTeamIds: []`), same query.
Which clause in (b) came from `recordAccessScope`, and why does it repeat `tenantId` inside `recordShares.some`?

### 3. The `undefined` trap (10 min)
Suppose a future bug makes `context.tenantId` `undefined` (say, a worker builds an `AuthContext` from a job row with a typo'd column).
- What does `tenantScope(context)` return? Does `combineWhere` keep it?
- What does **Prisma** do with `{ tenantId: undefined }` in a `where`?
- Would `tests/tenant-isolation.test.ts` ("adds tenantId to lead list queries...") catch it? Look at how it asserts (`JSON.stringify`).

### 4. Read a parser and predict (15 min)
Read `parseCsv`/`parseRecords` in `src/lib/import/csv.ts`. Predict the return value (or the error message) for each input:
- (a) `'First,Last\n"Ann ""A"" Lee",Smith\n\n,\n'`
- (b) `'Email,Email\na@x.io,b@x.io'`
- (c) `'First,Last,Company\nMaya'`
- (d) `'First\n"unterminated'`
- (e) `'A,B,C\n1,"",3'` (trace it character by character; don't guess)

### 5. Write one characterization test (20 min)
Create `tests/onramp.csv.test.ts` that pins **all five** answers from exercise 4 (use `toThrow(<message>)` for errors).
Model it on `tests/csv-import.test.ts`. Run `npx vitest run tests/onramp.csv.test.ts`. If a prediction was wrong, fix the
*test* to match the code (that's what characterization means) and write one line on what surprised you.
Don't commit it to `main`; keep it in your branch or `training/_work/`.

### 6. Visibility rules (15 min)
Read `visibilityForRole` (`src/lib/auth/permissions.ts:159`) and `ownerVisibilityScope` (`src/lib/tenant/scope.ts`).
- What does `ownerVisibilityScope` return for a `SALES_MANAGER` whose `visibleOwnerIds` is `[]`? For `["u1","u2"]`?
- Which role sees every lead in the tenant? Which sees only its own?
- Write a 3-case vitest test for `ownerVisibilityScope` (pure function, no mocks needed).

### 7. Explain the schema (15 min)
In `prisma/schema.prisma`, model `Lead` has four `@@index` lines, all starting with `tenantId`.
- Which index serves the default Leads list (`orderBy createdAt desc`, optional `status` filter)?
- Why is `tenantId` first and not last? What would a big tenant do to a small tenant's query if it were `@@index([status, createdAt])`?
- `Lead.tenant` has `onDelete: Cascade`. Name one thing that deletes along with a tenant row, and one reason that is dangerous (hint: `RetentionHold`).

### 8. Why is the worker "special"? (10 min)
Read `src/worker.ts`.
- What starts the loop: a function call at the bottom of the file, or an export someone calls? What does that mean for importing it from a test or a probe?
  (Compare the gotcha in `training/lab/rls/README.md` on the base branch: `git show training/base/rls-foundation:training/lab/rls/README.md`.)
- The five processors run in `Promise.all`. If `processPendingWebhookDeliveries` hangs forever, what happens to imports on the next tick?
- Where does a worker get its tenant from, given there's no HTTP request? (Find `buildWorkerAuthContext`.)
