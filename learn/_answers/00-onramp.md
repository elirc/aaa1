# SEALED: aaa1 on-ramp answers

Derived by reading the code on `main` (B08, docs-only pass). Nothing below was executed in B08; where a claim is runtime behaviour,
the source is named. If your test disagrees with an answer here, the **code wins**: tell the reviewer, and fix this file.

### 1. Trace
1. `src/components/crm/LeadTable.tsx` calls `useLeads({ search, status })` (`src/hooks/useLeads.ts`): builds `search` and a JSON
   `filters` group, query key `["leads", params]`.
2. `apiFetch` (`src/hooks/apiClient.ts`): adds the **hard-coded** demo headers `authorization: Bearer demo-owner-token` and
   `x-tenant-id: tenant_acme` (lines 12-15; a real finding, review.md). Unwraps `payload.data`.
3. `GET` in `src/app/api/leads/route.ts` → `withAuth(request, "lead:read", ...)`.
4. `withAuth` (`src/lib/middleware/withAuth.ts`): request id, then `getSessionContext` (who are you, which tenant), then
   `assertPermission` (may this role do `lead:read`; tokens can only narrow). Logs `http.request.completed` with `tenantId`.
5. `getSessionContext` (`src/lib/auth/session.ts`): sha256 of the token → `prisma.authSession.findUnique({ tokenHash })` including
   the membership **for the requested tenant only** → checks expiry, `session.tenantId === x-tenant-id`, membership exists →
   `visibilityForRole` + `resolveVisibilityScope` → `AuthContext`.
6. `parseLeadListQuery` (`src/lib/validation/leadSchemas.ts`): Zod-validates page, pageSize, search, filters.
7. `leadService.listLeads` (`src/services/leadService.ts:27`): on `main` a pass-through (on the base branch it wraps `withTenant`).
8. `leadRepository.listLeads`: builds `where`, runs `findMany` + `count` with the **same** `where` in `Promise.all`.
9. Back up: `serializeLeadListResult` (`src/lib/serializers/leadSerializer.ts:24`) applies field access per role → `ok()` wraps in `{ data }`.

### 2. Where clauses
(a) OWNER: `recordAccessScope` returns `{}` for visibility `"tenant"`, search and filters are `{}`, so `combineWhere` drops them:
```js
{ AND: [ { tenantId: "tenant_acme" }, { deletedAt: null } ] }
```
(b) SALES_REP:
```js
{ AND: [
  { tenantId: "tenant_acme" },
  { deletedAt: null },
  { OR: [
    { ownerId: "user_rep" },
    { recordShares: { some: {
        tenantId: "tenant_acme", revokedAt: null,
        AND: [ { OR: [ { sharedWithUserId: "user_rep" } ] },
               { OR: [ { expiresAt: null }, { expiresAt: { gt: /* new Date() at call time */ } } ] } ] } } }
  ] }
] }
```
The third clause is `recordAccessScope`. `tenantId` is repeated inside the share filter so a `RecordShare` row from another tenant
that happens to point at this lead id can never widen visibility (defence against a bad share row, not just a bad lead row).
No `access` filter appears because the default is `RecordShareAccess.READ`; only WRITE adds `access: WRITE`.

### 3. The `undefined` trap
- `tenantScope` returns `{ tenantId: undefined }`. `Object.keys` has length 1, so `combineWhere` **keeps** it.
- Prisma treats a field set to `undefined` as "not specified": **no condition**. The query returns every tenant's non-deleted leads
  that pass visibility (for an OWNER: all of them). This is the classic Prisma footgun (`null` filters, `undefined` does not).
- The test would **fail**, which is good: `JSON.stringify` drops `undefined` keys, so the string no longer contains `"tenantId":"tenant_acme"`.
  But the test only covers `listLeads` with a hand-built context; nothing checks that every *worker-built* context has a tenant.
  RLS (base branch) is the backstop: with RLS the missing filter returns rows only for `app.tenant_id`.
- Fix pattern: throw on empty tenant at the boundary (`withTenant` already does: "called without a tenantId").

### 4. Parser predictions
- (a) `{ headers: ["First","Last"], rows: [ { First: 'Ann "A" Lee', Last: "Smith" } ] }`. `trim()` removes only the final `\n`;
  the blank line becomes `[""]` and `,` becomes `["",""]`, and the final `filter` drops both all-blank records.
- (b) throws `CSV headers must be unique`.
- (c) `rows: [ { First: "Maya", Last: "", Company: "" } ]`: short rows are padded by `record[index]?.trim() ?? ""`. Silent: no error for a missing column.
- (d) throws `CSV contains an unterminated quoted value`.
- (e) `rows: [ { A: "1", B: '"', C: "3" } ]`. **A real bug:** the `""` escape check runs before the quote toggle, so an *empty quoted
  field* is read as a literal double quote. Excel writes `""` for empty text fields, so imported leads can get `"` as a company name.
  This is the kind of thing a characterization test is for: pin it, name it, fix it in a separate commit.

### 5. Test
Grading: 5 cases, errors asserted by message, and (e) either pinned as-is with a comment `// BUG: empty quoted field` or
reported. A test that "fixes" the expected value to what you *wish* the code did is not a characterization test.

### 6. Visibility
- SALES_MANAGER (`"team"`) with `[]` → `{ ownerId: { in: [context.userId] } }` (falls back to self). With `["u1","u2"]` → `{ ownerId: { in: ["u1","u2"] } }`.
- `OWNER`, `ADMIN` and any other non-rep, non-manager role → `"tenant"` (sees all). `SALES_REP` → `"owned"` → `{ ownerId: userId }`.
- Note `resolveVisibilityScope` always adds the manager's own id, so in practice `[]` only happens with hand-built contexts (tests).

### 7. Schema
- `@@index([tenantId, status, createdAt])` serves "tenant + optional status + order by createdAt". Without a status filter the planner
  can still use `[tenantId, ...]` for the tenant prefix; ordering then may need a sort (see curriculum 10 for reading the plan).
- Tenant first because every query has `tenantId = $1`; the index then only touches that tenant's slice. With `[status, createdAt]`, a
  small tenant's query scans the big tenant's rows with the same status: its latency depends on its neighbour (noisy neighbour, in the index).
- Cascade: 34 relations on `tenant` use `onDelete: Cascade`, including `RetentionHold` (`schema.prisma:960`). A hard delete of a
  `Tenant` row removes its legal holds and all data in one statement, with no export, no audit trail, and no hold check. Ladder S2 is the design for doing this properly.

### 8. Worker
- `main()` is **called at module level** (bottom of `src/worker.ts`), so importing the file starts the infinite loop. That's why the lab's
  `labContext.ts#workerTick` copies `runOnce()` instead of importing it (lab README gotcha).
- `Promise.all` waits for all five. A hung webhook fetch (no timeout: ladder M3) means `runOnce` never resolves, the `for (;;)` loop never
  reaches `sleep`, and **no processor runs again**: imports, exports and the outbox all stop for every tenant. The logs just go quiet.
- The tenant comes from the durable job row: `buildWorkerAuthContext(tenantId, userId)` (`src/lib/jobs/workerContext.ts:17`) rebuilds
  role and visibility from the database, using the row's `tenantId` and its requester.
