# STAR stories (fill these in after you've done the work; blanks are yours)

Keep each to about 2 minutes spoken. Numbers must be ones you measured.

## 1. Incident: "Leads list randomly empty" (incident 001)
- **S:** multi-tenant CRM, Postgres RLS rollout phase 1; a perf PR added a no-transaction read path.
- **T:** intermittent empty lead lists, never reproducible locally.
- **A:** _how you reproduced it (probe, concurrency level), what `pg_stat_activity`/idle-connection sampling showed, the fix, the regression test._
- **R:** _before/after tally from `probe-concurrency.ts`._ What you'd monitor now: ___

## 2. Trade-off: defense in depth for tenant isolation (ladder M1 / T1)
- **S:** isolation lived in 35 tables' worth of `where` clauses.
- **T:** make a forgotten filter return nothing instead of everything.
- **A:** _the exceptions you designed (auth lookup, worker dispatch), what you rejected and why._
- **R:** _canary results, what broke during rollout, what you'd do differently._

## 3. Noisy neighbour (incident 005 / ladder M2)
- **S/T:** a big tenant's onboarding degraded small tenants.
- **A:** _measurement first (p50/max/errors during import), root cause in pool/transactions, quota + fair-dispatch design._
- **R:** _numbers._

## 4. Data-destroying bug caught before prod (incident 004)
- **S/T:** a "timeout fix" PR on the retention purge.
- **A:** _how you traced a two-commit interaction, why each commit looked safe alone._
- **R:** _what the regression test asserts; the review rule you'd add._

## 5. Agent-caught (or agent-introduced) bug (agentic M1)
- **S/T:** used an implementer agent + adversarial reviewer on the FORCE RLS change.
- **A:** _one thing the reviewer caught that you missed, or one thing the agent got confidently wrong that you caught in the lab._
- **R:** _what's now in your verification checklist because of it._
