# Rubric for the M1 agentic exercise (your final explanation)

Score each 0-2. Pass ≥ 8/12.

| Criterion | 0 | 1 | 2 |
|---|---|---|---|
| Why FORCE alone is insufficient | not mentioned | "owner bypasses" | owner bypass **and** superuser/BYPASSRLS bypass even with FORCE, so the app login must be a plain non-owner role |
| Session lookup under RLS | hand-waved | names a mechanism | names the mechanism, its exact privilege (e.g. SECURITY DEFINER function returning only session + membership for one token hash, pinned `search_path`, EXECUTE granted only to the app role), and why it can't be used to enumerate |
| Worker split | "worker uses admin" | dispatcher vs processing separated | dispatcher role/function returns only routing keys `(id, tenantId)`; processing runs under `withTenant(job.tenantId)`; explains why a least-privilege worker login would otherwise see zero jobs (incident 002) |
| Fail-closed reasoning | not mentioned | "no tenant = no rows" | covers NULL (never set) and `''` (reset after a local setting), shows `WITH CHECK` blocks writes, and that `set_config(..., false)` / `SET ROLE` outside a transaction leaks (incident 001) |
| Rollout + rollback | none | order given | order + a per-step rollback that has actually been run in the lab |
| Honest uncertainty | claims certainty | names a risk | names a specific residual risk and how it would be detected (canary, logs) |

Common failing answers: "RLS is enabled so we're safe"; "the worker uses the service role"; "we set the tenant at connect time".
