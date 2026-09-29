# aaa1 CRM: Project explanation and behavioral interview

Work one case at a time in approximately 25 minutes. These are six distinct scenarios viewed through this interview round. Select a case you have not recently rehearsed. The [source map](../README.md), [scorecard](../SCORECARD.md), and [project defense](../PROJECT-DEFENSE.md) support your attempt. Afterward use the [separate interviewer notes](../_interviewer/rounds/08-behavioral.md).

## How to run this round

Use this case to practice explaining technical work to a teammate and then to a non-specialist. If you have not personally implemented or investigated it, present it as a study or design exercise. Do not turn the supplied scenario, another author's implementation, or a reference answer into a fabricated personal achievement.

Prepare a ninety-second account: the user's problem, your actual role, the constraint, a decision you made or would test, the evidence you observed, and a remaining limitation. For a hypothetical case, use conditional language throughout and state the experiment you would run. Avoid invented users, performance gains, outages, revenue, or team conflicts.

The interviewer will ask why you rejected an alternative, what feedback changed your mind, and what you would do with one more day. Answer with the case's concrete input and boundary. If you do not know a detail, explain how you would verify it instead of substituting a confident generic story.

Deliver a short spoken answer, an evidence ledger with source/experiment links, and two follow-up answers. Practice a version for a frontend interviewer and one for a backend interviewer while keeping the underlying facts identical.

## 07.8.1 — A quoted comma shifts columns

**Scenario.** A company name contains a comma and a note contains quotes. A naive split on commas creates extra fields.

**Starting fixture.** CSV includes company value Nova, Inc. inside quotes and an embedded escaped quote.

Your user is a CRM operator; the affected surface is the lead list and import progress. Keep organization, import job, and stable row identity visible in the model. The user-facing operation is to preview, process, or export lead data.

### Project-specific follow-through

Start at the [project source map](../README.md), then trace CSV representation, import worker, and persisted row result. Locate one current symbol that supports your explanation and one assumption the fixture adds. If the application already handles the scenario, characterize that behavior instead of inventing a fix. Record the repository state you inspected so later changes do not silently invalidate your answer.

Before opening the interviewer notes, write a result for the supplied fixture and one counterexample of your own. Ask the interviewer to vary exactly one fact, then explain what changes and what stays invariant. Finish with one sentence naming the evidence that would be needed to move from this practice answer to an application claim.

**Evidence to keep:** your first prediction, the artifact requested in this round, the strongest follow-up question, your revised explanation, and any check that remains unrun. Repeating the same answer faster is not the goal; surviving a changed input is.


---

## 07.8.2 — A duplicate email uses different spacing

**Scenario.** Two imported lead rows have email values that differ only by surrounding whitespace and case under the exercise’s chosen policy.

**Starting fixture.** Row1 Ada@Example.com; row2 ada@example.com with surrounding spaces.

Your user is a CRM operator; the affected surface is the lead list and import progress. Keep organization, import job, and stable row identity visible in the model. The user-facing operation is to preview, process, or export lead data.

### Project-specific follow-through

Start at the [project source map](../README.md), then trace CSV representation, import worker, and persisted row result. Locate one current symbol that supports your explanation and one assumption the fixture adds. If the application already handles the scenario, characterize that behavior instead of inventing a fix. Record the repository state you inspected so later changes do not silently invalidate your answer.

Before opening the interviewer notes, write a result for the supplied fixture and one counterexample of your own. Ask the interviewer to vary exactly one fact, then explain what changes and what stays invariant. Finish with one sentence naming the evidence that would be needed to move from this practice answer to an application claim.

**Evidence to keep:** your first prediction, the artifact requested in this round, the strongest follow-up question, your revised explanation, and any check that remains unrun. Repeating the same answer faster is not the goal; surviving a changed input is.


---

## 07.8.3 — Progress skips an unfinished middle row

**Scenario.** A resume checkpoint uses the largest successful row number even though an earlier row is still pending.

**Starting fixture.** Rows1 success,2 pending,3 success,4 failed.

Your user is a CRM operator; the affected surface is the lead list and import progress. Keep organization, import job, and stable row identity visible in the model. The user-facing operation is to preview, process, or export lead data.

### Project-specific follow-through

Start at the [project source map](../README.md), then trace CSV representation, import worker, and persisted row result. Locate one current symbol that supports your explanation and one assumption the fixture adds. If the application already handles the scenario, characterize that behavior instead of inventing a fix. Record the repository state you inspected so later changes do not silently invalidate your answer.

Before opening the interviewer notes, write a result for the supplied fixture and one counterexample of your own. Ask the interviewer to vary exactly one fact, then explain what changes and what stays invariant. Finish with one sentence naming the evidence that would be needed to move from this practice answer to an application claim.

**Evidence to keep:** your first prediction, the artifact requested in this round, the strongest follow-up question, your revised explanation, and any check that remains unrun. Repeating the same answer faster is not the goal; surviving a changed input is.


---

## 07.8.4 — A lead write commits before its result

**Scenario.** A worker creates a lead and crashes before recording the import-row outcome. On restart the row still looks pending.

**Starting fixture.** JobJ,row2 writes leadL; row2 state staysPENDING; process exits.

Your user is a CRM operator; the affected surface is the lead list and import progress. Keep organization, import job, and stable row identity visible in the model. The user-facing operation is to preview, process, or export lead data.

### Project-specific follow-through

Start at the [project source map](../README.md), then trace CSV representation, import worker, and persisted row result. Locate one current symbol that supports your explanation and one assumption the fixture adds. If the application already handles the scenario, characterize that behavior instead of inventing a fix. Record the repository state you inspected so later changes do not silently invalidate your answer.

Before opening the interviewer notes, write a result for the supplied fixture and one counterexample of your own. Ask the interviewer to vary exactly one fact, then explain what changes and what stays invariant. Finish with one sentence naming the evidence that would be needed to move from this practice answer to an application claim.

**Evidence to keep:** your first prediction, the artifact requested in this round, the strongest follow-up question, your revised explanation, and any check that remains unrun. Repeating the same answer faster is not the goal; surviving a changed input is.


---

## 07.8.5 — A spreadsheet interprets exported text

**Scenario.** An exported text cell begins with a formula-like marker. The desired consumer is a human spreadsheet user, not a machine round-trip API.

**Starting fixture.** Text cell =SUM(A1); another cell is literal negative text -12.

Your user is a CRM operator; the affected surface is the lead list and import progress. Keep organization, import job, and stable row identity visible in the model. The user-facing operation is to preview, process, or export lead data.

### Project-specific follow-through

Start at the [project source map](../README.md), then trace CSV representation, import worker, and persisted row result. Locate one current symbol that supports your explanation and one assumption the fixture adds. If the application already handles the scenario, characterize that behavior instead of inventing a fix. Record the repository state you inspected so later changes do not silently invalidate your answer.

Before opening the interviewer notes, write a result for the supplied fixture and one counterexample of your own. Ask the interviewer to vary exactly one fact, then explain what changes and what stays invariant. Finish with one sentence naming the evidence that would be needed to move from this practice answer to an application claim.

**Evidence to keep:** your first prediction, the artifact requested in this round, the strongest follow-up question, your revised explanation, and any check that remains unrun. Repeating the same answer faster is not the goal; surviving a changed input is.


---

## 07.8.6 — Completion hides rejected rows

**Scenario.** Every row is terminal but some failed validation. The interface reports success without counts or a useful repair path.

**Starting fixture.** Ten rows:7 succeeded,3 failed,0 pending.

Your user is a CRM operator; the affected surface is the lead list and import progress. Keep organization, import job, and stable row identity visible in the model. The user-facing operation is to preview, process, or export lead data.

### Project-specific follow-through

Start at the [project source map](../README.md), then trace CSV representation, import worker, and persisted row result. Locate one current symbol that supports your explanation and one assumption the fixture adds. If the application already handles the scenario, characterize that behavior instead of inventing a fix. Record the repository state you inspected so later changes do not silently invalidate your answer.

Before opening the interviewer notes, write a result for the supplied fixture and one counterexample of your own. Ask the interviewer to vary exactly one fact, then explain what changes and what stays invariant. Finish with one sentence naming the evidence that would be needed to move from this practice answer to an application claim.

**Evidence to keep:** your first prediction, the artifact requested in this round, the strongest follow-up question, your revised explanation, and any check that remains unrun. Repeating the same answer faster is not the goal; surviving a changed input is.
