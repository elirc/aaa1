# Interviewer notes: aaa1 CRM / Junior system-design and data-model interview

Keep this file closed during a first attempt. Accept behaviorally correct alternatives that satisfy the declared contract. Source-grounded explanations and honest limitations matter more than matching these words. Return to the [candidate round](../../rounds/06-design.md) to run a new attempt.

## How to evaluate this round

For a junior interview, a clear single-service design can be stronger than a large distributed diagram. The candidate should connect every component to a requirement and show where the authoritative decision occurs. Ask which part is needed now and which is a future response to measured pressure.

Evaluate the data model through the fixture. Can the proposed identity distinguish scopes, retries, and revisions where required? Does a uniqueness constraint or conditional update enforce the invariant at the actual write boundary? A sequence of independent reads and writes does not become atomic because it appears in one function. Conversely, do not require distributed coordination when one existing transaction is sufficient.

Walk the failure window explicitly. If an external effect can occur before local confirmation, ask how an unknown result is reconciled. If a derived read model is temporarily stale, ask what the UI communicates and how it eventually learns the authoritative result. A queue can decouple work but adds delivery, retry, and ownership questions; naming it does not answer them.

For scale, require arithmetic with labeled assumptions and units. A candidate may estimate requests per second or retained records, but should not present invented numbers as observed project performance. Observability should include the signal's writer and the action it confirms. Junior success is a coherent small design, an explicit tradeoff, and a failure story that preserves the case invariant.

## 07.6.1 — A quoted comma shifts columns

### Expected project reasoning

**Invariant:** A parser must respect the file format’s field boundaries.

Use the actual supported parser and a precise fixture. Inspect raw bytes and parsed fields. Do not replace the parser with a regular expression whose assumptions exclude quoted fields without an explicit format restriction.

**Plausible wrong approach:** Split every line on commas and assume each token is a field.

Use the exact starting fixture from [the candidate round](../../rounds/06-design.md). Require the candidate to predict its outcome before discussing an abstract pattern. If they propose a different product policy, ask them to state it explicitly and show how the acceptance examples change; do not confuse a policy disagreement with a JavaScript error.

### Follow-up and calibration

Ask which responsibility belongs to CSV representation, import worker, and persisted row result and which belongs to the lead list and import progress. Then remove one assumption the candidate relied on: validated input, stable identity, one caller, one process, or unchanged scope. Require an updated example, not a new collection of buzzwords.

Award 0 for an unsupported or incorrect answer, 1 for a correct explanation without a discriminating example, and 2 for a correct mechanism plus a counterexample and an appropriately scoped observation. Record separate scores for mechanism, contract, verification, and communication. Do not score an unrun browser or database check as observed evidence. The notes provide a reasoning direction, not a memorization script or a substitute for inspecting the repository.


---

## 07.6.2 — A duplicate email uses different spacing

### Expected project reasoning

**Invariant:** A chosen identity-normalization policy must be applied consistently before deduplication.

Keep the first occurrence and identify the later row as a duplicate in the synthetic lab. Blank emails require a separate policy. Real email identity and merge policy must be confirmed before transferring this rule.

**Plausible wrong approach:** Deduplicate all blank emails into one lead or claim normalization proves the people are identical.

Use the exact starting fixture from [the candidate round](../../rounds/06-design.md). Require the candidate to predict its outcome before discussing an abstract pattern. If they propose a different product policy, ask them to state it explicitly and show how the acceptance examples change; do not confuse a policy disagreement with a JavaScript error.

### Follow-up and calibration

Ask which responsibility belongs to CSV representation, import worker, and persisted row result and which belongs to the lead list and import progress. Then remove one assumption the candidate relied on: validated input, stable identity, one caller, one process, or unchanged scope. Require an updated example, not a new collection of buzzwords.

Award 0 for an unsupported or incorrect answer, 1 for a correct explanation without a discriminating example, and 2 for a correct mechanism plus a counterexample and an appropriately scoped observation. Record separate scores for mechanism, contract, verification, and communication. Do not score an unrun browser or database check as observed evidence. The notes provide a reasoning direction, not a memorization script or a substitute for inspecting the repository.


---

## 07.6.3 — Progress skips an unfinished middle row

### Expected project reasoning

**Invariant:** A contiguous checkpoint must not skip an unfinished or missing earlier row.

Checkpoint remains1 under this model; next work includes2. Explain separately whether failed rows are terminal and whether the actual worker selects pending rows independently of a checkpoint.

**Plausible wrong approach:** Use max(successful row) as proof that every preceding row is complete.

Use the exact starting fixture from [the candidate round](../../rounds/06-design.md). Require the candidate to predict its outcome before discussing an abstract pattern. If they propose a different product policy, ask them to state it explicitly and show how the acceptance examples change; do not confuse a policy disagreement with a JavaScript error.

### Follow-up and calibration

Ask which responsibility belongs to CSV representation, import worker, and persisted row result and which belongs to the lead list and import progress. Then remove one assumption the candidate relied on: validated input, stable identity, one caller, one process, or unchanged scope. Require an updated example, not a new collection of buzzwords.

Award 0 for an unsupported or incorrect answer, 1 for a correct explanation without a discriminating example, and 2 for a correct mechanism plus a counterexample and an appropriately scoped observation. Record separate scores for mechanism, contract, verification, and communication. Do not score an unrun browser or database check as observed evidence. The notes provide a reasoning direction, not a memorization script or a substitute for inspecting the repository.


---

## 07.6.4 — A lead write commits before its result

### Expected project reasoning

**Invariant:** Retry safety requires the effect and durable row identity to be reconciled.

Locate a transaction or uniqueness/idempotency boundary that prevents duplication, then test the crash window at the real persistence layer. A pure row selector cannot establish this guarantee.

**Plausible wrong approach:** Assume queue delivery happens once and ignore repeated processing.

Use the exact starting fixture from [the candidate round](../../rounds/06-design.md). Require the candidate to predict its outcome before discussing an abstract pattern. If they propose a different product policy, ask them to state it explicitly and show how the acceptance examples change; do not confuse a policy disagreement with a JavaScript error.

### Follow-up and calibration

Ask which responsibility belongs to CSV representation, import worker, and persisted row result and which belongs to the lead list and import progress. Then remove one assumption the candidate relied on: validated input, stable identity, one caller, one process, or unchanged scope. Require an updated example, not a new collection of buzzwords.

Award 0 for an unsupported or incorrect answer, 1 for a correct explanation without a discriminating example, and 2 for a correct mechanism plus a counterexample and an appropriately scoped observation. Record separate scores for mechanism, contract, verification, and communication. Do not score an unrun browser or database check as observed evidence. The notes provide a reasoning direction, not a memorization script or a substitute for inspecting the repository.


---

## 07.6.5 — A spreadsheet interprets exported text

### Expected project reasoning

**Invariant:** Output encoding and transformation depend on the declared destination contract.

Specify the spreadsheet-oriented text policy and inspect the supported consumer. Preserve a separate machine-data contract when byte fidelity matters. Prefixing characters changes representation and is not a universal defense claim.

**Plausible wrong approach:** Silently transform every numeric and text export column with one global rule.

Use the exact starting fixture from [the candidate round](../../rounds/06-design.md). Require the candidate to predict its outcome before discussing an abstract pattern. If they propose a different product policy, ask them to state it explicitly and show how the acceptance examples change; do not confuse a policy disagreement with a JavaScript error.

### Follow-up and calibration

Ask which responsibility belongs to CSV representation, import worker, and persisted row result and which belongs to the lead list and import progress. Then remove one assumption the candidate relied on: validated input, stable identity, one caller, one process, or unchanged scope. Require an updated example, not a new collection of buzzwords.

Award 0 for an unsupported or incorrect answer, 1 for a correct explanation without a discriminating example, and 2 for a correct mechanism plus a counterexample and an appropriately scoped observation. Record separate scores for mechanism, contract, verification, and communication. Do not score an unrun browser or database check as observed evidence. The notes provide a reasoning direction, not a memorization script or a substitute for inspecting the repository.


---

## 07.6.6 — Completion hides rejected rows

### Expected project reasoning

**Invariant:** Terminal completion and full success are different outcomes.

Report completion with reconciled success/failure counts and stable source-row references. A useful error report lets the operator repair rejected data without guessing from the filtered display position.

**Plausible wrong approach:** Label all attempted rows as imported successfully.

Use the exact starting fixture from [the candidate round](../../rounds/06-design.md). Require the candidate to predict its outcome before discussing an abstract pattern. If they propose a different product policy, ask them to state it explicitly and show how the acceptance examples change; do not confuse a policy disagreement with a JavaScript error.

### Follow-up and calibration

Ask which responsibility belongs to CSV representation, import worker, and persisted row result and which belongs to the lead list and import progress. Then remove one assumption the candidate relied on: validated input, stable identity, one caller, one process, or unchanged scope. Require an updated example, not a new collection of buzzwords.

Award 0 for an unsupported or incorrect answer, 1 for a correct explanation without a discriminating example, and 2 for a correct mechanism plus a counterexample and an appropriately scoped observation. Record separate scores for mechanism, contract, verification, and communication. Do not score an unrun browser or database check as observed evidence. The notes provide a reasoning direction, not a memorization script or a substitute for inspecting the repository.
