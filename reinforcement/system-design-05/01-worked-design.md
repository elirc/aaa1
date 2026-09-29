# Worked design: Design a resumable import pipeline with truthful progress and recoverable row effects

## Start with a bounded user journey

An operator previews a file, accepts an import job, watches mixed row outcomes, and downloads errors identified by stable source-row references. A worker can restart without pretending that every attempted row was saved.

The invariant is: **A logical input row has a durable identity and a truthful outcome; retrying its processing must not create an untracked duplicate lead or skip an unfinished row.**

Non-goals: Do not replace the parser or queue technology before tracing existing behavior. Exclude a general ETL platform and arbitrary transformations across unrelated entities from the first vertical slice.

Before choosing infrastructure, write three acceptance examples: an ordinary successful operation, a repeated or conflicting operation, and an unavailable dependency. Define what the user can still do in each case. A phrase such as highly available is incomplete until you name the operation and the behavior allowed when a dependency fails.

## Worked target architecture

This is the teaching design to evaluate, not a deployment inventory. [Source observations](README.md) distinguish what is present from what is proposed.

```mermaid
flowchart LR
    UI[Import preview and progress] --> API[Import request]
    API --> Parse[CSV parse and mapping validation]
    Parse --> DB[(Job rows and durable progress)]
    DB --> Worker[Import worker]
    Worker --> Leads[(Lead effects and row outcomes)]
    DB --> Poll[Scoped progress read]
    Poll --> UI
```

Separate file representation, preview decisions, durable work identity, and lead persistence. A preview can say a row is ready to attempt; only the processing outcome can say the lead was saved. Store stable job-relative row identities so filtering the preview does not change the user's error references.

The request should establish durable work before returning a stable polling target. Inspect the existing repository and enqueue implementation to determine whether the worker discovers durable pending rows, whether a separate delivery intent is required, and what happens if the process stops between creation and enqueue. Do not infer an outbox guarantee merely from sequential awaits in the service.

For row processing, choose an atomic effect/result transaction or an equivalent uniqueness and reconciliation mechanism. A crash after creating a lead but before marking the row succeeded is the decisive retry window. A simple pending-row selector does not solve it. If a claim lease is used, define expiry and protect completion against a stale worker whose lease has already been replaced.

Progress is a projection of stored outcomes. Pending, succeeded, failed, and possibly running/retryable states need explicit meanings. A terminal job can contain rejected rows. A contiguous checkpoint cannot advance past an unfinished or missing row even if later rows succeeded. If the worker instead selects pending rows directly, explain that design rather than pretending every job uses a checkpoint.

## Read the diagram as a set of obligations

For each arrow, state the caller, trust context, timeout or transaction boundary, and observable outcome. Label a database write differently from a notification hint or a local draft update. A line crossing into a worker or provider is a potential failure window; it does not inherit atomicity from an earlier database transaction.

Choose one authoritative record for each decision. Derived caches and UI projections can be rebuilt only if the source of truth and reconstruction policy are clear. A read replica or cached response can be appropriate for some reads while being inappropriate for the admission decision that protects the invariant. Name that distinction before adding either component.

## First implementation slice and later growth

The first proposed slice should support the bounded journey with the existing architecture wherever possible. Include contract validation, authorization, the decisive state transition, a truthful response, and the focused regression that rejects the named failure. If the existing code already meets the behavior, the useful work is characterization and evidence rather than replacement.

Scale in response to a specific bottleneck. More stateless API instances may help request handling while leaving a hot row, connection limit, provider quota, or downstream queue unchanged. A queue can smooth a burst but cannot make sustained arrival exceed processing capacity indefinitely. A cache can reduce eligible reads but adds identity and freshness obligations.

Explain one alternative that could be correct under different requirements. Use the [decision record](05-design-decisions.md) to state the cost of your choice and the observation that would make you reconsider it. The goal is a design another engineer can challenge with a concrete failure, not the largest possible collection of boxes.
