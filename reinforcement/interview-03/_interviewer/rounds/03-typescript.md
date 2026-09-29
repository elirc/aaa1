# Interviewer notes: aaa1 CRM / TypeScript, schemas, and public contracts

Keep this file closed during a first attempt. Accept behaviorally correct alternatives that satisfy the declared contract. Source-grounded explanations and honest limitations matter more than matching these words. Return to the [candidate round](../../rounds/03-typescript.md) to run a new attempt.

## How to evaluate this round

Look for a clear distinction between compile-time reasoning and runtime trust. A cast changes what the checker assumes; it does not inspect a payload. The candidate should name the validator or construction boundary and explain why downstream functions may rely on its output. Not every internal helper needs to validate the same data again if the ownership and preconditions are explicit.

Ask the candidate to enumerate the legal outcome combinations. A discriminant should let the consumer handle the variant's required data without a chain of unrelated optional checks. In a TypeScript sketch, an exhaustive branch can expose a newly added variant during compilation; the candidate should still explain how an older deployed client handles an unfamiliar server value at runtime.

For optional values, insist on concrete examples rather than slogans. A missing patch field can mean preserve, null can mean clear, and zero can be a valid number, but the actual endpoint decides those meanings. Reject accidental policies introduced by truthiness or a generic object spread. Ask whether validation should reject unknown keys or strip them, and require that choice to be visible in tests.

Finish with a migration question: can a stored record or an older client still cross this boundary? Accept a narrowly scoped fallback with an old fixture. Do not reward a schema rewrite that silently changes behavior for existing callers. Junior success is an explainable contract with representative runtime examples, not the most elaborate generic type.

## 07.3.1 — A quoted comma shifts columns

### Expected project reasoning

**Invariant:** A parser must respect the file format’s field boundaries.

Use the actual supported parser and a precise fixture. Inspect raw bytes and parsed fields. Do not replace the parser with a regular expression whose assumptions exclude quoted fields without an explicit format restriction.

**Plausible wrong approach:** Split every line on commas and assume each token is a field.

Use the exact starting fixture from [the candidate round](../../rounds/03-typescript.md). Require the candidate to predict its outcome before discussing an abstract pattern. If they propose a different product policy, ask them to state it explicitly and show how the acceptance examples change; do not confuse a policy disagreement with a JavaScript error.

### Follow-up and calibration

Ask which responsibility belongs to CSV representation, import worker, and persisted row result and which belongs to the lead list and import progress. Then remove one assumption the candidate relied on: validated input, stable identity, one caller, one process, or unchanged scope. Require an updated example, not a new collection of buzzwords.

Award 0 for an unsupported or incorrect answer, 1 for a correct explanation without a discriminating example, and 2 for a correct mechanism plus a counterexample and an appropriately scoped observation. Record separate scores for mechanism, contract, verification, and communication. Do not score an unrun browser or database check as observed evidence. The notes provide a reasoning direction, not a memorization script or a substitute for inspecting the repository.


---

## 07.3.2 — A duplicate email uses different spacing

### Expected project reasoning

**Invariant:** A chosen identity-normalization policy must be applied consistently before deduplication.

Keep the first occurrence and identify the later row as a duplicate in the synthetic lab. Blank emails require a separate policy. Real email identity and merge policy must be confirmed before transferring this rule.

**Plausible wrong approach:** Deduplicate all blank emails into one lead or claim normalization proves the people are identical.

Use the exact starting fixture from [the candidate round](../../rounds/03-typescript.md). Require the candidate to predict its outcome before discussing an abstract pattern. If they propose a different product policy, ask them to state it explicitly and show how the acceptance examples change; do not confuse a policy disagreement with a JavaScript error.

### Follow-up and calibration

Ask which responsibility belongs to CSV representation, import worker, and persisted row result and which belongs to the lead list and import progress. Then remove one assumption the candidate relied on: validated input, stable identity, one caller, one process, or unchanged scope. Require an updated example, not a new collection of buzzwords.

Award 0 for an unsupported or incorrect answer, 1 for a correct explanation without a discriminating example, and 2 for a correct mechanism plus a counterexample and an appropriately scoped observation. Record separate scores for mechanism, contract, verification, and communication. Do not score an unrun browser or database check as observed evidence. The notes provide a reasoning direction, not a memorization script or a substitute for inspecting the repository.


---

## 07.3.3 — Progress skips an unfinished middle row

### Expected project reasoning

**Invariant:** A contiguous checkpoint must not skip an unfinished or missing earlier row.

Checkpoint remains1 under this model; next work includes2. Explain separately whether failed rows are terminal and whether the actual worker selects pending rows independently of a checkpoint.

**Plausible wrong approach:** Use max(successful row) as proof that every preceding row is complete.

Use the exact starting fixture from [the candidate round](../../rounds/03-typescript.md). Require the candidate to predict its outcome before discussing an abstract pattern. If they propose a different product policy, ask them to state it explicitly and show how the acceptance examples change; do not confuse a policy disagreement with a JavaScript error.

### Follow-up and calibration

Ask which responsibility belongs to CSV representation, import worker, and persisted row result and which belongs to the lead list and import progress. Then remove one assumption the candidate relied on: validated input, stable identity, one caller, one process, or unchanged scope. Require an updated example, not a new collection of buzzwords.

Award 0 for an unsupported or incorrect answer, 1 for a correct explanation without a discriminating example, and 2 for a correct mechanism plus a counterexample and an appropriately scoped observation. Record separate scores for mechanism, contract, verification, and communication. Do not score an unrun browser or database check as observed evidence. The notes provide a reasoning direction, not a memorization script or a substitute for inspecting the repository.


---

## 07.3.4 — A lead write commits before its result

### Expected project reasoning

**Invariant:** Retry safety requires the effect and durable row identity to be reconciled.

Locate a transaction or uniqueness/idempotency boundary that prevents duplication, then test the crash window at the real persistence layer. A pure row selector cannot establish this guarantee.

**Plausible wrong approach:** Assume queue delivery happens once and ignore repeated processing.

Use the exact starting fixture from [the candidate round](../../rounds/03-typescript.md). Require the candidate to predict its outcome before discussing an abstract pattern. If they propose a different product policy, ask them to state it explicitly and show how the acceptance examples change; do not confuse a policy disagreement with a JavaScript error.

### Follow-up and calibration

Ask which responsibility belongs to CSV representation, import worker, and persisted row result and which belongs to the lead list and import progress. Then remove one assumption the candidate relied on: validated input, stable identity, one caller, one process, or unchanged scope. Require an updated example, not a new collection of buzzwords.

Award 0 for an unsupported or incorrect answer, 1 for a correct explanation without a discriminating example, and 2 for a correct mechanism plus a counterexample and an appropriately scoped observation. Record separate scores for mechanism, contract, verification, and communication. Do not score an unrun browser or database check as observed evidence. The notes provide a reasoning direction, not a memorization script or a substitute for inspecting the repository.


---

## 07.3.5 — A spreadsheet interprets exported text

### Expected project reasoning

**Invariant:** Output encoding and transformation depend on the declared destination contract.

Specify the spreadsheet-oriented text policy and inspect the supported consumer. Preserve a separate machine-data contract when byte fidelity matters. Prefixing characters changes representation and is not a universal defense claim.

**Plausible wrong approach:** Silently transform every numeric and text export column with one global rule.

Use the exact starting fixture from [the candidate round](../../rounds/03-typescript.md). Require the candidate to predict its outcome before discussing an abstract pattern. If they propose a different product policy, ask them to state it explicitly and show how the acceptance examples change; do not confuse a policy disagreement with a JavaScript error.

### Follow-up and calibration

Ask which responsibility belongs to CSV representation, import worker, and persisted row result and which belongs to the lead list and import progress. Then remove one assumption the candidate relied on: validated input, stable identity, one caller, one process, or unchanged scope. Require an updated example, not a new collection of buzzwords.

Award 0 for an unsupported or incorrect answer, 1 for a correct explanation without a discriminating example, and 2 for a correct mechanism plus a counterexample and an appropriately scoped observation. Record separate scores for mechanism, contract, verification, and communication. Do not score an unrun browser or database check as observed evidence. The notes provide a reasoning direction, not a memorization script or a substitute for inspecting the repository.


---

## 07.3.6 — Completion hides rejected rows

### Expected project reasoning

**Invariant:** Terminal completion and full success are different outcomes.

Report completion with reconciled success/failure counts and stable source-row references. A useful error report lets the operator repair rejected data without guessing from the filtered display position.

**Plausible wrong approach:** Label all attempted rows as imported successfully.

Use the exact starting fixture from [the candidate round](../../rounds/03-typescript.md). Require the candidate to predict its outcome before discussing an abstract pattern. If they propose a different product policy, ask them to state it explicitly and show how the acceptance examples change; do not confuse a policy disagreement with a JavaScript error.

### Follow-up and calibration

Ask which responsibility belongs to CSV representation, import worker, and persisted row result and which belongs to the lead list and import progress. Then remove one assumption the candidate relied on: validated input, stable identity, one caller, one process, or unchanged scope. Require an updated example, not a new collection of buzzwords.

Award 0 for an unsupported or incorrect answer, 1 for a correct explanation without a discriminating example, and 2 for a correct mechanism plus a counterexample and an appropriately scoped observation. Record separate scores for mechanism, contract, verification, and communication. Do not score an unrun browser or database check as observed evidence. The notes provide a reasoning direction, not a memorization script or a substitute for inspecting the repository.
