# Transfer workbook: aaa1 CRM

Complete one variation per short session. Write your first answer without an agent or answer key, then revise it after checking source or running a small experiment. For each variation, supply a concrete input, predicted result, invariant, and test boundary. A paragraph repeating a general principle does not complete the exercise.

## Variation 1: Multiline cells

A note spans three physical lines. Explain why data-row number and physical file line number differ. Define the error-report label so a user can locate the record reliably.

## Variation 2: Negative text

A string begins with -12. Under the spreadsheet-text lab policy it receives an apostrophe. Explain why this may be wrong for a numeric export and why one encoder cannot silently decide every column’s semantic type.

## Variation 3: Double encoding

An already quoted cell is passed through the encoder again. Show the changed representation and identify the ownership boundary that should prevent it rather than guessing from the first character.

## Variation 4: Terminal failure

Rows 1 and 2 failed validation; row 3 succeeded. Predict completion and checkpoint in the model. Explain how retryable failures would require a different state contract.

## Variation 5: Gap before success

Rows 1 and 3 are terminal but row 2 is absent. Explain why max(row) is not a safe checkpoint and what integrity check the real repository should enforce.

## Variation 6: Crash after side effect

The lead exists but the row still says PENDING after a crash. Identify the durable identity and transaction/deduplication guarantee needed on retry. The selection lab should not be presented as solving this failure window.

## Review without an answer key

Choose two variations and exchange them with a reviewer, or ask an agent to challenge only your assumptions. Require a counterexample, not a rewritten solution. Record the strongest objection, whether you accepted it, and the evidence that settled it. Keep disagreements about product policy separate from disagreements about code behavior.

## Retrieval schedule and score

Tomorrow, reproduce one transition or boundary table from memory. In seven days, write an edge test without reading the reference. In three weeks, transfer the idea to a different project and identify the assumption that changes.

Score 0–2 each for source tracing, lab A, lab B, application evidence, and explanation. A 2 requires your own counterexample and supporting observation; a 1 means a correct explanation without independent evidence; a 0 means missing or incorrect. Target 8/10, but leave application work pending if you did not run it. Scores describe this exercise, not a professional seniority level.

Record: date; commit/worktree context; original prediction; observation; revised rule; verification still pending; next repetition date. Human mastery is **not assessed** until you provide this evidence.
