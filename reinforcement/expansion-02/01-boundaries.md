# Boundary lessons: Export representation and resumable import progress

## Output has a parser too

Read the existing CSV parser and its quoted-comma test, then locate the application's export path. Values that were valid database strings still need encoding for their destination. A comma, quote, or newline can change a CSV field boundary if it is written without the appropriate quoting. Display escaping in HTML does not solve CSV representation.

The cell-encoding lab always quotes cells and doubles internal quotes. It also applies an explicit teaching policy for text that spreadsheet software might treat as a formula: prefix an apostrophe when the first non-whitespace character is =, +, -, or @. This is a concrete exercise policy, not a claim of universal protection across every spreadsheet import mode. Different consumers can interpret leading apostrophes differently.

Decide whether the export is for machine round-tripping or human spreadsheet viewing. Those goals can require separate modes, because altering a cell for display safety changes its bytes. Do not quietly prepend characters to an API's machine-data export without a compatibility decision.

## Job progress is a set of facts

Read createLeadImport in importService.ts. Locate creation of the job/rows, audit writing, enqueueing, and the returned polling target. Then inspect the worker path rather than assuming an HTTP response means all rows were persisted. Queued, processed, succeeded, and failed are different counts.

The planning lab selects PENDING rows by stable row number and advances a contiguous checkpoint only through terminal outcomes. If row 2 is still pending while row 3 succeeded, the safe contiguous checkpoint remains before row 2. A maximum-successful-row value would claim progress past unfinished work.

## Retry needs a row identity

Use an immutable import job ID plus stable data-row identity when reasoning about repeated execution. A UI display index after filtering is not a durable identity. The lab does not insert leads or deduplicate writes; it selects work and summarizes progress. The actual worker needs a separate atomic processing/result contract to avoid duplicate side effects after a crash.

## Completion can contain failures

An import with every row terminal may be completed with rejected rows. An import with an unprocessed gap is not complete even if later rows have succeeded. Explain what the UI should show for both cases. A single percentage cannot communicate all recovery choices, especially when a failed row is intentionally skipped versus eligible for retry.

When comparing to the original preview, preserve the distinction between ready-to-attempt and actually-saved. Reconcile counts from stored row outcomes rather than trusting a counter increment that may occur before the corresponding write commits.

## Make the boundary visible

For each source trace, record the caller, input representation, validation, state owner, returned value, and visible user consequence. Put a question mark beside every arrow you inferred rather than located. Resolve one question by reading its caller and one by proposing a focused test. A diagram full of accurate filenames can still miss an unhandled outcome.

End with three sentences: the invariant, the failure that would violate it, and the smallest observation that would detect the violation. Use [the source map](README.md) to keep this exercise attached to the actual repository.
