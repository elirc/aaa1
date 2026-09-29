# Tests that reject a plausible wrong implementation

## Scenario: an export appears to have extra columns

A company name is `Nova, Inc.` and a note contains a quote and a line break. A string-join export makes the spreadsheet appear to shift fields. Construct a one-row fixture and inspect its exact bytes before blaming the import parser. Then test a leading formula marker and document how the intended consumer presents it.

## Scenario: a resume skips an unprocessed row

Stored states are row1 SUCCEEDED, row2 PENDING, row3 SUCCEEDED. A checkpoint records max processed row=3. After restart, the worker begins at row4 and never attempts row2. Compare that with a contiguous-terminal checkpoint and a selector that independently finds PENDING rows.

Add a missing row number to the fixture. A gap in stored row identities should not be silently treated as successful work. The teaching planner stops checkpoint advancement at a gap; the real app must decide whether such a gap is impossible by construction or an integrity error.

Mocks can prove the planner's selection, but not that a row's success and its lead write share a transaction. For that claim, inspect and test the actual worker/repository boundary.

## Investigation method

Start with two competing hypotheses. For each, predict an observation that would be different if it were true. Inspect the smallest relevant boundary before editing. Preserve the original failing input and record whether you observed a symptom, reproduced a mechanism, or merely reasoned about it.

Build three layers of evidence: a pure contract case; the real module or adapter with controlled dependencies; and one user-visible or database-visible outcome. State explicitly which layers you ran. Avoid replacing the boundary under investigation with a mock that already assumes the desired answer.

For timing cases, control a clock or promise rather than sleeping. For data cases, include at least two organizations or two independent entities where relevant. For mutation cases, assert both the returned outcome and unchanged unrelated state. Include a negative test that would reject the tempting shortcut named in the scenario.

After the first passing fix, introduce one small wrong variation in your own lab solution, run the relevant check, and revert only that variation. Keep the failing assertion as evidence that the test can detect the mechanism. Do not seed defects in the application's main working tree.

Write a short handoff: symptom; reproduction input; confirmed cause or remaining hypotheses; smallest change; tests actually run; remaining integration risk. A reviewer should be able to resume without reading your entire chat history.
