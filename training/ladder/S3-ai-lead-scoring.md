# S3: AI lead scoring without cross-tenant leakage

**Context.** Leads carry free text: `Note.body`, `Activity` descriptions, custom field values, and imported CSV columns
(`ImportJobRow.rawData`). Search already has a derived store (`SearchDocument`, `src/services/searchIndexService.ts`).
There is no LLM integration today. Central page: apprenticeship `curriculum/15-llm-features-in-production.md`.

**Scenario.** Product wants "AI lead score + one-line reason" on every lead, refreshed when notes or activities change,
and "similar won deals" suggestions using embeddings. Enterprise tenants demand that their data is never used to
score another tenant's leads and never used for model training. Finance wants per-tenant AI cost caps.

**Write a design doc (≤ 3 pages):**
1. Where scoring runs (outbox event → worker job) and how the job gets its tenant. Compare with how `processPendingImportJobs` does it on the base branch.
2. Embedding storage (pgvector in the same DB? separate store?) and how tenant isolation is enforced **in the similarity query**.
   What does an ANN index do to a `WHERE "tenantId" = $1` filter?
3. Prompt construction from notes a *customer's contact* may have written (email bodies, form fills). Prompt injection:
   what's the worst thing a malicious note can make the scorer do, and how do you bound it?
4. Per-tenant token budget, rate limits, and what the UI shows when the budget is exhausted.
5. Evals: how you know the score is useful and stays stable across model versions, with a fixed labelled set per tenant or anonymised.
6. Rollout: flag per tenant (`FeatureFlag` model exists), shadow mode, kill switch.

**Pressure points:** the cache key for "similar deals" doesn't include tenantId · a batch re-score of 2M leads eats every
tenant's budget · the model returns a score for a lead the requesting user can't see (visibility, not just tenancy).

Answer: `training/_answers/ladder/S3.md`
