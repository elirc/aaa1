# Reference reasoning: aaa1 CRM

Attempt the [design interview](../06-interview-lab.md) first. This is one defensible direction, not a unique correct architecture or a production patch.

## The core answer

Use durable job/row state as the progress authority and make each row effect recoverable by its stable identity. The invariant remains: **A logical input row has a durable identity and a truthful outcome; retrying its processing must not create an untracked duplicate lead or skip an unfinished row.**

Separate file representation, preview decisions, durable work identity, and lead persistence. A preview can say a row is ready to attempt; only the processing outcome can say the lead was saved. Store stable job-relative row identities so filtering the preview does not change the user's error references.

The request should establish durable work before returning a stable polling target. Inspect the existing repository and enqueue implementation to determine whether the worker discovers durable pending rows, whether a separate delivery intent is required, and what happens if the process stops between creation and enqueue. Do not infer an outbox guarantee merely from sequential awaits in the service.

For row processing, choose an atomic effect/result transaction or an equivalent uniqueness and reconciliation mechanism. A crash after creating a lead but before marking the row succeeded is the decisive retry window. A simple pending-row selector does not solve it. If a claim lease is used, define expiry and protect completion against a stale worker whose lease has already been replaced.

Progress is a projection of stored outcomes. Pending, succeeded, failed, and possibly running/retryable states need explicit meanings. A terminal job can contain rejected rows. A contiguous checkpoint cannot advance past an unfinished or missing row even if later rows succeeded. If the worker instead selects pending rows directly, explain that design rather than pretending every job uses a checkpoint.

## The failure answer must name the boundary

Plan a process exit between durable effect and row-result recording, then inspect the resulting lead count and row identity after restart. Add a gap fixture and a completed-with-failures fixture. For a lease design, let an old worker finish after replacement and show how its stale completion is rejected.

Reject an explanation that replaces this with a technology name. A queue does not by itself decide ownership, a transaction does not automatically include an external effect, and a cache key does not enforce authorization. Ask the learner to put the failure between two concrete steps and show the accepted, rejected, and unchanged state.

## Capacity and tradeoff answer

Eight ideal workers provide160 rows/s, leaving60 rows/s to drain the backlog. Database contention, transaction overhead, validation complexity, and retry rates can erase that margin. Polling can be coalesced or slowed without changing durable progress; more workers are useful only if the persistence boundary and downstream capacity can support them.

The accepted cost is: The design needs row-level retention, retry semantics, potentially claim generations, and careful cleanup of source data and error artifacts. The revisit trigger is: Move from inline CSV text to a bounded upload/streaming parse pipeline when measured file size and memory budgets require it; preserve the same row identity and progress contract.

Accept alternatives that meet the same clarified contract and expose their costs. Do not reward unnecessary components or a fabricated production traffic number. The strongest follow-up asks what requirement would make this answer wrong and how the candidate would detect that change.

## What counts as completion

The learner can explain one happy path, one competing or failed path, the authoritative data identity, and one calculation with units. They can name the difference between inspected source and proposed design. An application guarantee still needs the corresponding runtime evidence. Historical tests remain historical; no new application verification is implied by reading these notes.
