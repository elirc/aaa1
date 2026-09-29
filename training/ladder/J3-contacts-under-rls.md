# J3: Move contacts onto withTenant()

**Context.** On `training/base/rls-foundation`, only lead list/create, the import worker and retention run inside
`withTenant()` (`src/lib/db/tenantDb.ts`). Everything else still uses the owner connection, and RLS doesn't apply to
the owner because the tables aren't `FORCE`d. `GET/POST /api/contacts` (`src/app/api/contacts/route.ts` →
`src/services/contactService.ts` → `src/repositories/contactRepository.ts`) is next on the rollout list.

**Ticket (tech lead).** "Move contact list + create onto the RLS path, same pattern as leads. Keep the app-level
`tenantId` filters. Prove it with the lab."

**Constraints.**
- Repositories keep accepting a `db` argument. Don't import `withTenant` inside repositories.
- Anything that must be atomic (contact + audit log + search document + domain event) stays in **one** `withTenant` call.
- Keep the unit tests green: update mocks the same way `tests/transaction-boundaries.test.ts` was updated on the base branch.

**Definition of done.**
- `listContacts` / `createContact` run under `crm_app` with `app.tenant_id` set. Show it: run the lab (`training/lab/rls/README.md`),
  then query `pg_stat_activity` or add a temporary `SELECT current_user, current_setting('app.tenant_id', true)` inside the transaction.
- A test that fails if someone reverts `createContact` to `prisma.$transaction`.
- `npx tsx training/lab/rls/probe-concurrency.ts` still passes.

**Explain before touching.**
1. List every query `createContact` makes, including in the services it calls. Which ones are inside the current transaction, and which aren't?
2. `withTenant` uses `set_config(..., true)` and `SET LOCAL ROLE`. What does "local" mean here, and what would break if either were session-level?
3. Your service now holds a pooled connection for the whole transaction. What happens to the other requests when the pool (`connection_limit=4` in the lab) is full?
4. Which calls in `createContact` could you move *out* of the transaction, and which must stay in?

<details><summary>Hints</summary>

- Diff `src/services/leadService.ts` between `main` and the base branch. That is the reference pattern.
</details>

Answer: `training/_answers/ladder/J3.md`
