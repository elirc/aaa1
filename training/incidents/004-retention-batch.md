# INC-004: "Our archived deals are gone, including one under legal hold"

**Branch:** `training/incidents/004-retention-batch` (2 commits on top of the base) · **Severity:** SEV-1 · **Started:** Thursday's release

## What on-call sees
Escalation from Globex's legal team, 10:12: *"Deal `deal_globex_old_a` is under litigation hold (case 2026-114). It no longer exists.
Neither does `deal_globex_old_b`. Nobody at Globex ran a purge."*

Audit log / app log from the last 24 h (only one purge ran, by Acme):
```
{"event":"retention.purge.completed","tenantId":"tenant_acme","userId":"user_acme_owner","cutoff":"2026-06-26T23:08:55.929Z","dryRun":false,"deletedDeals":4,"deletedContacts":0,"deletedLeads":0}
```
Acme had 2 archived deals older than 90 days. Globex's `RetentionHold` row still exists.
CI for the release was green, including `tests/retention.service.test.ts`.

Lab reproduction (this branch, `probe-retention.ts`: Acme runs a real 90-day purge):
```
acme purge result: {"dryRun":false,"deletedDeals":4,"deletedContacts":0,"deletedLeads":0}
archived deals still present: (none)
VERDICT: FAIL - globex rows touched=true held row deleted=true
```
On `training/base/rls-foundation`: `deletedDeals: 2`, Globex's deals intact, `VERDICT: PASS`.

## Suspect PRs (both merged this week)
```
53a983e refactor(retention): let RLS scope the purge queries
80fdc93 fix(retention): purge times out for large tenants (P2028)
```
Read them with `git log -p training/base/rls-foundation..training/incidents/004-retention-batch`.

## Your job
1. Reproduce it on this branch, then at each commit (`git worktree add --detach ../x 53a983e`). Which commit makes the probe fail?
2. Explain why *each* commit passed review and CI on its own.
3. Contain first: what do you do in the first 30 minutes (stop the bleeding, preserve evidence, recover data)?
4. Fix it so that neither kind of change alone can cause this again. Regression tests + postmortem.

Answer: `training/_answers/incidents/004.md`
