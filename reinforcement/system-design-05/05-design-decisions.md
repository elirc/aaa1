# Decision record and worked design journal

## ADR: the boundary chosen for this case

**Status:** proposed teaching decision, not an approved application migration.

**Context:** An operator previews a file, accepts an import job, watches mixed row outcomes, and downloads errors identified by stable source-row references. A worker can restart without pretending that every attempted row was saved.

**Required invariant:** A logical input row has a durable identity and a truthful outcome; retrying its processing must not create an untracked duplicate lead or skip an unfinished row.

**Decision:** Use durable job/row state as the progress authority and make each row effect recoverable by its stable identity.

**Alternative considered:** Process strictly bounded small imports synchronously while retaining stable job/row identities and durable results. This avoids worker scheduling and lease complexity, but couples progress to request limits and does not fit large files. Enforce a measured size/time ceiling and route larger imports to background processing.

**Pitfall to reject:** Infer completion from an in-memory counter, queue acknowledgement alone, or the largest successful row number.

**Cost accepted:** The design needs row-level retention, retry semantics, potentially claim generations, and careful cleanup of source data and error artifacts.

**Revisit trigger:** Move from inline CSV text to a bounded upload/streaming parse pipeline when measured file size and memory budgets require it; preserve the same row identity and progress contract.

An alternative can become appropriate under a different workload or requirement. The purpose of the record is to make that change legible. A trigger should refer to measured contention, an operating requirement, a query/evaluation result, or a clear product constraint—not a preference for a more fashionable architecture.

## Worked journal: a fictional design-learning entry

The following paragraph is a teaching narrative, not a claim about the user's work or a new production incident.

I first used completed percentage as the entire progress model. The row1-success, row2-pending, row3-success example showed how much it hid. I changed the model to stored row outcomes and a clearly defined terminal state. The next surprise was that selecting pending rows correctly still did not make processing restart-safe; the effect and its durable row identity had to be connected at a stronger boundary.

My next step would be to turn the strongest claim into a falsifiable example. I would state the initial values, put the competing action or failure at a specific boundary, and identify what must remain unchanged. If the source already implements the desired mechanism, I would characterize that behavior and preserve its evidence rather than propose a replacement just to make the exercise look larger.

I would also separate three levels of confidence: the diagram appears coherent, the code contains a relevant mechanism, and an executed test demonstrates the claimed outcome. Each is useful, but they are not interchangeable. The capacity worksheet supplies another kind of evidence: arithmetic under explicit assumptions. It does not fill in a missing benchmark or prove a service meets a latency objective.

## Write your own decision journal

Record the first design you considered, the concrete counterexample that changed it, and the simpler boundary you can now explain. Include one downside of the chosen design. Then change a requirement—higher contention, stricter freshness, a second process, revoked access, or an unavailable dependency—and explain whether the decision still holds.

Keep the actual source observation next to any claim about existing behavior. Label proposed APIs and schemas as proposed. If you later discuss this in an interview, distinguish reading, modeling, implementation, and runtime verification, and identify the artifacts you personally produced.
