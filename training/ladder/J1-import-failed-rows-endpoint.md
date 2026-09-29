# J1: Import status returns every row

**Context.** Sales ops upload CSVs through `POST /api/imports/leads` (`src/app/api/imports/leads/route.ts` →
`src/services/importService.ts`). The UI polls `GET /api/imports/[jobId]` every 2 s. That route calls `findImportJob()`
in `src/repositories/importRepository.ts`, which has `include: { rows: { orderBy: { rowNumber: "asc" } } }`.
`createLeadImportSchema` allows `csvText` up to 2,000,000 chars (`src/lib/validation/importSchemas.ts:26`), which is roughly 40k rows.

**Ticket (PM).** "When a big import finishes with errors, the status page freezes the browser. Users only care about the
counts and the *failed* rows. Give them the counts on the status call, and a separate paginated list of failed rows
with the error message for each."

**Constraints.**
- Keep `GET /api/imports/[jobId]` backward compatible for one release. Existing clients read `status`, `totalRows`,
  `successRows`, `failedRows`. Decide what happens to `rows`.
- New endpoint `GET /api/imports/[jobId]/rows?status=FAILED&cursor=&limit=` (limit 1-200, default 50).
- Tenant-scoped, and it must use the same permission as the status route.

**Definition of done.**
- 400 for a bad `status`/`limit`, 404 for another tenant's job (not 403), 200 with `{ items, nextCursor }`.
- Cursor pagination on `(rowNumber)`, not offset.
- Unit test for the zod schema. A route-level test in the style of `tests/route.integration.test.ts` that proves a
  Globex job id returns 404 for an Acme session.

**Explain before touching** (write it down first).
1. Which files change, and which new file does Next's app router need for the nested route?
2. What does `rawData` in `ImportJobRow` contain, and why does that make the current response a privacy problem as well as a performance problem?
3. Which index serves `WHERE jobId = ? AND status = 'FAILED' AND rowNumber > ? ORDER BY rowNumber`? Check `prisma/schema.prisma` for what exists.
4. Why 404 and not 403 for a foreign job id?
5. What is your plan for the `rows` field on the old route: remove it, cap it, or put it behind a flag? Who breaks in each case?

<details><summary>Hints</summary>

- Look at how `tenantScope(context)` is spread into `where` in `findImportJob`.
- `ImportRowStatus` is a Prisma enum. Validate against it with `z.nativeEnum`.
</details>

Answer: `training/_answers/ladder/J1.md`
