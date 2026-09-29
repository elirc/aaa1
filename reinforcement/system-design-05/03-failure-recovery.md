# Failure and recovery: aaa1 CRM

This is a tabletop and integration-planning lab. It introduces no deliberate application defects and does not run infrastructure.

## Worked timeline

| Event or failure point | Authoritative/durable state | User or worker consequence |
|---|---|---|
| Job and rows are created | Durable pending work exists if the repository commits it | Return a stable polling target only after this boundary |
| Worker claims row2 | Claim/attempt identity is recorded under proposed policy | Progress may show running |
| Lead effect commits but result acknowledgement is interrupted | Outcome is uncertain unless atomic with row result | Blind retry can duplicate the effect |
| Worker restarts or lease changes | Reconcile effect identity before applying again | Recover or complete one logical row |
| Rows1 and3 finish while2 remains pending | Checkpoint stays before2 under prefix policy | Show mixed counts, not total success |

The invariant across the timeline is **A logical input row has a durable identity and a truthful outcome; retrying its processing must not create an untracked duplicate lead or skip an unfinished row.**. Mark which transitions are atomic, which are observations, and which can be delivered again. A repeated message and a repeated effect are not the same thing. Selection, claiming, execution, committing, and acknowledging should remain separate words until the actual implementation proves they share a boundary.

## Focused proof plan

Plan a process exit between durable effect and row-result recording, then inspect the resulting lead count and row identity after restart. Add a gap fixture and a completed-with-failures fixture. For a lease design, let an old worker finish after replacement and show how its stale completion is rejected.

Preserve the fixture and initial state. Inject one failure at a named point, inspect all relevant effects, then recover using the same logical identity when the contract requires it. A test that only checks an exception can miss leaked durable changes. A test that mocks the critical repository may assume the property it was intended to establish.

## Three additional disturbances

**Dependency unavailable:** choose the dependency this design actually needs. Specify whether the operation fails, queues durably, serves a permitted stale read, or continues in a reduced mode. Define a bound on fallback work so recovery does not overload the next dependency.

**Duplicate or reordered input:** reuse an operation/event identity and vary delivery order. Explain which replays are harmless, which conflicting payloads must be rejected, and which outcomes require reconciliation. Do not promise exactly-once transport when the guarantee is really one durable effect per accepted identity.

**Old worker or client resumes:** let an earlier owner finish after scope, revision, session, or lease ownership changes. Identify the check at application/commit time that prevents obsolete work from taking ownership. Cancellation at launch is not enough to explain this case.

## Recovery and observability

Track oldest pending row, worker progress, row outcomes by bounded reason, retry age, orphaned claims, and job completion with failures. Protect imported personal data in logs and error artifacts; row IDs can locate a problem without dumping the full file.

Set a hypothetical recovery objective for the authoritative dataset and a separate one for rebuildable projections. State the allowable data-loss window (RPO) and time to useful restored service (RTO), then describe a restore rehearsal that could measure them. Do not claim those objectives are achieved merely because a backup command exists.

After a restore, decide how outstanding receipts, delayed events, and external effects reconcile with the restored state. A database restored to an earlier point can forget a previously accepted operation while an external effect still exists. The recovery plan needs that case, not only row counts after restoring a file.

## Handoff artifact

Write one page containing the failure trigger, expected durable state, exact identity used on retry, distinguishing observation, recovery action, and remaining uncertainty. A teammate should be able to tell whether your evidence comes from source reading, a pure model, a database exercise, or an external integration. Human learning and runtime guarantees remain separate assessments.
