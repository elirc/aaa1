# Lab A: Encode a spreadsheet-oriented text cell

Practice an explicit output-encoding policy instead of assuming validated input is safe in every representation.

## Exact teaching contract

Export `encodeCell(text)` for a string input. If its first non-whitespace character is one of =,+,-,@, prefix one apostrophe to the original text. Then double every double quote and wrap the entire string in double quotes. Preserve all other characters, including commas, spaces, and newlines. Empty string becomes two double quotes. This is a synthetic spreadsheet-text policy, not a general CSV parser, numeric exporter, or universal formula-execution defense.

## Work the examples before the implementation

Predict exact output for Nova, Inc.; a quoted nickname; a newline; ` =SUM(A1)`; and -12. Distinguish the cell bytes from what a particular spreadsheet displays.

Read `check.mjs`, write expected results for two cases, and then run it. The starter deliberately throws `Not implemented`. Implement `exercise.mjs` yourself and keep the supplied assertions unchanged. Add one test for an edge that is not already asserted, then demonstrate a plausible wrong implementation fails it.

From this lab directory:

```powershell
node --test check.mjs
```

The file is explicitly named `check.mjs` rather than a test/spec filename so conventional app test discovery does not collect an unfinished teaching exercise. There is no npm install, database, network, paid model, or payment call. These are small JavaScript models; types and application integration are separate practice tasks.

## Connect the model to the application

Inspect the real export owner and decide whether its intended consumer is a machine or a spreadsheet user. Add a round-trip test using the actual supported parser and a separate consumer check for the prefix policy.

Record what is simplified: input validation already assumed, event ordering promised by the caller, a missing persistence layer, or an injected clock. A passing model is useful only when you can name the guarantee the real app still needs.

After your own attempt, read [the reasoning guide](../../_answers/GUIDE.md). The separate reference is checked with:

```powershell
node check.mjs --reference
```

This second command verifies the author's answer, not your solution. If your solution differs but meets every stated contract, compare invariants and failure cases instead of matching lines. Save the failing output, corrected output, your extra assertion, and a short explanation of why the correction is sufficient for this model.
