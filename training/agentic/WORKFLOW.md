# Agentic exercise: ship ladder M1 (FORCE RLS) with an implementer + an adversarial reviewer

Why M1: it's high-blast-radius (a mistake either locks out every user or silently disables isolation), it touches SQL,
roles, auth and the worker at once, and an agent will happily write "`SET ROLE`" code that passes unit tests and fails in
production. That's exactly incident 001. Central page: apprenticeship `curriculum/05-verify-before-trust.md`.

## 0. Setup
`git worktree add ../aaa1-m1 -b feature/m1-force-rls training/base/rls-foundation`. Lab DB per `training/lab/rls/README.md`.

## 1. You write the spec + design note (no agent yet), about 1 page
Answer every "Explain before touching" question in `training/ladder/M1-force-rls.md`, then add:
- the list of exceptions (auth lookup, API-token lookup, worker dispatch reads) and the mechanism for each;
- the rollout order and the rollback for each step;
- the exact checks that will prove it works: the canary, both probes, login via session + API token, one worker tick for each tenant.

## 2. Implementer agent
Prompt it with your spec **only** (not this file, not the answers). Require: small commits, a migration SQL file you can
re-run, no edits outside the files your spec names, and a summary listing any assumption it made.

## 3. Adversarial reviewer (a different model if you have one)
Give it the diff + your spec, with this instruction:
> Review only for correctness, security, architecture, performance, tests and failure handling. No style comments.
> For every finding give file:line, the concrete failure scenario (inputs, interleaving, or deploy step), and severity.
> Specifically try to break: connection-pool state leakage, fail-open policies (NULL/empty `app.tenant_id`), SECURITY
> DEFINER functions with a mutable search_path, the migration run order, and any code path still using the owner login.

## 4. Revision
You decide which findings are real (verify each one in the lab; don't take the reviewer's word either), and the implementer fixes them.

## 5. Verification checklist (you run it, not the agent)
- [ ] `npm test` green, **and** you read which tests changed. A deleted or weakened assertion counts as a finding.
- [ ] Read the whole diff yourself. Every `$executeRawUnsafe` justified.
- [ ] Every claim in the agent's summary checked against the code ("added canary check" → the check exists and fails when you break a table on purpose).
- [ ] No placeholder behaviour: no `TODO`, no `return true` policies, no `USING (true)`, no catch-and-ignore.
- [ ] Migration is re-runnable, and a rollback script exists and has been run once in the lab.
- [ ] Lab: canary 0 alerts. `probe-concurrency` PASS with idle connections showing `role=crm`/owner and tenant `""`. The worker processes a Globex import. Session login works.
- [ ] Break-it test: temporarily remove one table from the policy list → canary goes red.

## 6. Your explanation (graded by the reviewer)
Write ≤ 300 words: what changed, why FORCE alone isn't enough, how auth finds a session under RLS, what the worker can
and cannot read, and the one failure mode you're least sure about. Ask the reviewer to grade it with
`training/_answers/agentic-rubric.md`.
