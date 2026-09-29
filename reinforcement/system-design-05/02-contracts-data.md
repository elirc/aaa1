# Contracts, data ownership, and consistency

The tables are **proposed design contracts** for the worked case. They are not migration files, verified production schemas, or a claim that these exact endpoint paths exist. Compare them with the [source map](README.md) before any implementation.

## Data model

| Entity | Identity / candidate key | Important fields | Owner or purpose |
|---|---|---|---|
| ImportJob | (organization_id, job_id) | source metadata, mapping, total rows, state | Durable work identity and polling target |
| ImportRow | (job_id, row_number) | raw/normalized input, state, error, effect_id, attempt/lease | Stable logical row and processing outcome |
| Lead | Scoped lead identity | accepted fields plus import provenance | Authoritative saved effect |
| WorkIntent/Lease | implementation-specific durable identity | claim owner, deadline/generation, retries | Only include if needed by the inspected worker contract |

Distinguish entity identity from operation identity. A record can receive many commands; a retry of one command should not automatically become a new intent. Include scope where it changes meaning. A globally unique-looking ID still needs authorization, and an opaque identifier should not be normalized as if it were human search text.

## Public API examples

| Illustrative endpoint | Input boundary | Accepted outcome | Other outcomes |
|---|---|---|---|
| POST /imports/leads | Bounded CSV/mapping or uploaded-file reference under a future large-file contract | 202/201 durable job identity per declared API | 422 mapping/format errors; 413 for explicit size limit |
| GET /imports/{jobId} | Authorized organization and stable job ID | 200 reconciled row counts and terminal state | Failure is not zero progress |
| GET /imports/{jobId}/errors | Scoped job and stable row cursor | 200 row-identified errors with explicit export mode | No cross-job data or accidental spreadsheet/machine mode confusion |

For one write, add literal examples of omitted, explicit null, zero, wrong-type, stale, and unauthorized input where meaningful. Do not collapse them with a truthiness default. Return an outcome that lets the UI distinguish rejection, accepted-but-not-yet-observed work, and an uncertain response. A timeout does not prove the effect rolled back.

## Query and constraint review

Review (job_id, state, row_number) for pending selection and unique (job_id, row_number) for row identity. If lead effect and row result cannot share a transaction, specify the durable provenance/uniqueness rule that detects a repeated effect. Do not use a mutable display index as that key.

Write the actual predicate and order before proposing an index. Compare the read improvement with write/storage cost and use representative data when examining a plan. A complete cursor must match the complete order; a cursor alone does not freeze a changing dataset across requests. An index improves access to data, while a constraint or conditional transition enforces a different kind of rule.

## Consistency worksheet

Fill four rows for the design: authoritative mutation, immediate read after that mutation, another user's projection, and asynchronous notification/progress. For each, state the source of truth, acceptable staleness, and recovery action. Do not label the entire system strongly or eventually consistent without naming which operation the statement concerns.

The invariant to protect is **A logical input row has a durable identity and a truthful outcome; retrying its processing must not create an untracked duplicate lead or skip an unfinished row.**. Identify the exact write predicate, transaction, or durable identity that enforces it. If the rule spans several records, explain why concurrent operations cannot each pass an earlier check and then commit an invalid combination. A transaction boundary and an isolation choice must be examined together.

## Compatibility, retention, and deletion

When adding a field or outcome, describe what an older client or stored object does. A safe proposal can expand readers first, backfill deliberately, and later require the new writer contract; the exact sequence depends on the repository. Do not call a schema sketch a completed migration.

Choose retention separately for authoritative records, command receipts, work intents, audit history, private source material, and cache entries. Expiring a receipt too early can change retry behavior. Keeping every private payload forever can create unnecessary exposure and operating cost. Record the product decision and recovery consequence rather than inventing a universal retention period.
