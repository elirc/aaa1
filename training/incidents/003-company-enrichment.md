# INC-003: "Why can I see another company's account notes?"

**Branch:** `training/incidents/003-company-enrichment` · **Severity:** SEV-1 (potential data exposure) · **Started:** the GROW-77 release

## What on-call sees
Ticket from a Globex rep, 16:20: *"The new company panel on a lead at initech.example says 'ACME INTERNAL: renewal at risk,
35% discount pre-approved by CFO'. We're not Acme. Is that some kind of test data?"*

The feature code reviewer's note on the PR: *"All access goes through `withTenant()`, so RLS scopes it. LGTM."*

Lab reproduction (this branch; run `npx prisma generate` first, since this branch adds a model):
```
$ npx tsx training/lab/rls/probe-enrichment.ts
globex panel shows: {"id":"cmug65w8v0001w290r0njsige","tenantId":"tenant_acme","domain":"initech.example","companyName":"Initech","employeeCount":1200,"industry":"Software","accountNotes":"ACME INTERNAL: renewal at risk, 35% discount pre-approved by CFO","fetchedAt":"2026-09-24T23:34:51.771Z"}
VERDICT: FAIL - globex received a row owned by tenant_acme
```
Nightly isolation canary (it exists on the base branch but isn't wired into CI):
```
$ npx tsx training/lab/rls/canary.ts
ALERT rls_canary table=CompanyEnrichment rls_disabled no_policy visible_foreign_rows=1
rls_canary checked=36 alerts=1
```

## Suspect PR: "feat(leads): company enrichment cache for the lead side panel" (GROW-77)
Adds `model CompanyEnrichment { id, tenantId, domain, companyName, employeeCount, industry, accountNotes, fetchedAt }` to
`prisma/schema.prisma`, `src/repositories/companyEnrichmentRepository.ts`, and `src/services/companyEnrichmentService.ts`:
```ts
export async function getCompanyEnrichment(context: AuthContext, domain: string) {
  return withTenant(context.tenantId, (tx) => findEnrichmentByDomain(domain.toLowerCase(), tx));
}
```
```ts
export async function findEnrichmentByDomain(domain: string, db: TenantTx) {
  // Tenant scoping decision: this runs inside withTenant(), so RLS limits it to the caller's tenant.
  return db.companyEnrichment.findFirst({ where: { domain }, orderBy: { fetchedAt: "desc" } });
}
```
Full diff: `git diff training/base/rls-foundation training/incidents/003-company-enrichment`.

## Your job
1. Reproduce it. Then answer: the code *does* run inside `withTenant()`. Why didn't RLS stop it?
2. Find every other place in the repo where the same mistake could happen again, and what would detect it.
3. In a real deploy (where `prisma/rls/001_roles_and_grants.sql` ran months ago), would this feature have leaked, or failed differently? Why?
4. Fix it at three levels: this query, this table, and the process. Regression test + postmortem (including your exposure assessment).

Answer: `training/_answers/incidents/003.md`
