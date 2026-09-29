# aaa1 CRM: JavaScript reasoning and live coding

Work one case at a time in approximately 30 minutes. These are six distinct scenarios viewed through this interview round. Select a case you have not recently rehearsed. The [source map](../README.md), [scorecard](../SCORECARD.md), and [project defense](../PROJECT-DEFENSE.md) support your attempt. Afterward use the [separate interviewer notes](../_interviewer/rounds/01-javascript.md).

## How to run this round

You are pairing on a small helper around this case. First restate the input/output contract, including whether inputs are already validated. Turn the fixture into a literal JavaScript value. Write the smallest function signature that represents one decision; keep I/O outside it. Explain the baseline approach before optimizing.

Use the first five minutes to clarify identity, ordering, mutation, and the result for an empty input. Spend fifteen minutes implementing or writing executable pseudocode, then reserve ten minutes for examples and follow-up questions. Speak when you make a decision or encounter uncertainty; narrating every keystroke obscures the reasoning.

The interviewer will change one assumption: duplicate identity, a missing field, a reordered input, or a shared nested reference. Predict the result before editing your code. Explain whether the change violates a precondition or reveals an unhandled valid case. Compare a linear scan with an indexed approach and count the index's space cost. Do not claim constant-time end-to-end behavior merely because one Map lookup is efficient.

Submit your function, two worked traces, three assertions, and a complexity explanation. If the domain needs persistence, identify the boundary your pure function leaves unproved.

## 07.1.1 — A quoted comma shifts columns

**Scenario.** A company name contains a comma and a note contains quotes. A naive split on commas creates extra fields.

**Starting fixture.** CSV includes company value Nova, Inc. inside quotes and an embedded escaped quote.

Your user is a CRM operator; the affected surface is the lead list and import progress. Keep organization, import job, and stable row identity visible in the model. The user-facing operation is to preview, process, or export lead data.

### Project-specific follow-through

Start at the [project source map](../README.md), then trace CSV representation, import worker, and persisted row result. Locate one current symbol that supports your explanation and one assumption the fixture adds. If the application already handles the scenario, characterize that behavior instead of inventing a fix. Record the repository state you inspected so later changes do not silently invalidate your answer.

Before opening the interviewer notes, write a result for the supplied fixture and one counterexample of your own. Ask the interviewer to vary exactly one fact, then explain what changes and what stays invariant. Finish with one sentence naming the evidence that would be needed to move from this practice answer to an application claim.

**Evidence to keep:** your first prediction, the artifact requested in this round, the strongest follow-up question, your revised explanation, and any check that remains unrun. Repeating the same answer faster is not the goal; surviving a changed input is.


---

## 07.1.2 — A duplicate email uses different spacing

**Scenario.** Two imported lead rows have email values that differ only by surrounding whitespace and case under the exercise’s chosen policy.

**Starting fixture.** Row1 Ada@Example.com; row2 ada@example.com with surrounding spaces.

Your user is a CRM operator; the affected surface is the lead list and import progress. Keep organization, import job, and stable row identity visible in the model. The user-facing operation is to preview, process, or export lead data.

### Project-specific follow-through

Start at the [project source map](../README.md), then trace CSV representation, import worker, and persisted row result. Locate one current symbol that supports your explanation and one assumption the fixture adds. If the application already handles the scenario, characterize that behavior instead of inventing a fix. Record the repository state you inspected so later changes do not silently invalidate your answer.

Before opening the interviewer notes, write a result for the supplied fixture and one counterexample of your own. Ask the interviewer to vary exactly one fact, then explain what changes and what stays invariant. Finish with one sentence naming the evidence that would be needed to move from this practice answer to an application claim.

**Evidence to keep:** your first prediction, the artifact requested in this round, the strongest follow-up question, your revised explanation, and any check that remains unrun. Repeating the same answer faster is not the goal; surviving a changed input is.


---

## 07.1.3 — Progress skips an unfinished middle row

**Scenario.** A resume checkpoint uses the largest successful row number even though an earlier row is still pending.

**Starting fixture.** Rows1 success,2 pending,3 success,4 failed.

Your user is a CRM operator; the affected surface is the lead list and import progress. Keep organization, import job, and stable row identity visible in the model. The user-facing operation is to preview, process, or export lead data.

### Project-specific follow-through

Start at the [project source map](../README.md), then trace CSV representation, import worker, and persisted row result. Locate one current symbol that supports your explanation and one assumption the fixture adds. If the application already handles the scenario, characterize that behavior instead of inventing a fix. Record the repository state you inspected so later changes do not silently invalidate your answer.

Before opening the interviewer notes, write a result for the supplied fixture and one counterexample of your own. Ask the interviewer to vary exactly one fact, then explain what changes and what stays invariant. Finish with one sentence naming the evidence that would be needed to move from this practice answer to an application claim.

**Evidence to keep:** your first prediction, the artifact requested in this round, the strongest follow-up question, your revised explanation, and any check that remains unrun. Repeating the same answer faster is not the goal; surviving a changed input is.


---

## 07.1.4 — A lead write commits before its result

**Scenario.** A worker creates a lead and crashes before recording the import-row outcome. On restart the row still looks pending.

**Starting fixture.** JobJ,row2 writes leadL; row2 state staysPENDING; process exits.

Your user is a CRM operator; the affected surface is the lead list and import progress. Keep organization, import job, and stable row identity visible in the model. The user-facing operation is to preview, process, or export lead data.

### Project-specific follow-through

Start at the [project source map](../README.md), then trace CSV representation, import worker, and persisted row result. Locate one current symbol that supports your explanation and one assumption the fixture adds. If the application already handles the scenario, characterize that behavior instead of inventing a fix. Record the repository state you inspected so later changes do not silently invalidate your answer.

Before opening the interviewer notes, write a result for the supplied fixture and one counterexample of your own. Ask the interviewer to vary exactly one fact, then explain what changes and what stays invariant. Finish with one sentence naming the evidence that would be needed to move from this practice answer to an application claim.

**Evidence to keep:** your first prediction, the artifact requested in this round, the strongest follow-up question, your revised explanation, and any check that remains unrun. Repeating the same answer faster is not the goal; surviving a changed input is.


---

## 07.1.5 — A spreadsheet interprets exported text

**Scenario.** An exported text cell begins with a formula-like marker. The desired consumer is a human spreadsheet user, not a machine round-trip API.

**Starting fixture.** Text cell =SUM(A1); another cell is literal negative text -12.

Your user is a CRM operator; the affected surface is the lead list and import progress. Keep organization, import job, and stable row identity visible in the model. The user-facing operation is to preview, process, or export lead data.

### Project-specific follow-through

Start at the [project source map](../README.md), then trace CSV representation, import worker, and persisted row result. Locate one current symbol that supports your explanation and one assumption the fixture adds. If the application already handles the scenario, characterize that behavior instead of inventing a fix. Record the repository state you inspected so later changes do not silently invalidate your answer.

Before opening the interviewer notes, write a result for the supplied fixture and one counterexample of your own. Ask the interviewer to vary exactly one fact, then explain what changes and what stays invariant. Finish with one sentence naming the evidence that would be needed to move from this practice answer to an application claim.

**Evidence to keep:** your first prediction, the artifact requested in this round, the strongest follow-up question, your revised explanation, and any check that remains unrun. Repeating the same answer faster is not the goal; surviving a changed input is.


---

## 07.1.6 — Completion hides rejected rows

**Scenario.** Every row is terminal but some failed validation. The interface reports success without counts or a useful repair path.

**Starting fixture.** Ten rows:7 succeeded,3 failed,0 pending.

Your user is a CRM operator; the affected surface is the lead list and import progress. Keep organization, import job, and stable row identity visible in the model. The user-facing operation is to preview, process, or export lead data.

### Project-specific follow-through

Start at the [project source map](../README.md), then trace CSV representation, import worker, and persisted row result. Locate one current symbol that supports your explanation and one assumption the fixture adds. If the application already handles the scenario, characterize that behavior instead of inventing a fix. Record the repository state you inspected so later changes do not silently invalidate your answer.

Before opening the interviewer notes, write a result for the supplied fixture and one counterexample of your own. Ask the interviewer to vary exactly one fact, then explain what changes and what stays invariant. Finish with one sentence naming the evidence that would be needed to move from this practice answer to an application claim.

**Evidence to keep:** your first prediction, the artifact requested in this round, the strongest follow-up question, your revised explanation, and any check that remains unrun. Repeating the same answer faster is not the goal; surviving a changed input is.
