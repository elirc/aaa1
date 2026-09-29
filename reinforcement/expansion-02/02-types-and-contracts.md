# Types, runtime values, and compatibility

Define ParsedRow, PreviewRow, and StoredImportRow separately. The first may contain raw strings; the preview adds validation decisions; the stored row has a stable job-relative identity and processing state. A type alias does not establish that a row result and a created lead were persisted atomically.

Model PENDING, SUCCEEDED, and FAILED as an explicit state union for the lab. The real application may have RUNNING or retry metadata; map those states deliberately instead of pretending the simplified model covers them. Write what happens when a new state is introduced into a progress summary.

For exports, distinguish RawCellText from EncodedCsvCell. Encoding twice is a different operation from encoding once. Show how an API boundary or wrapper function prevents double quoting without claiming a branded type validates imported file contents.

## Contract worksheet

Write five concrete examples before coding: valid input, missing input, explicitly empty input, wrong primitive type, and a value valid yesterday but stale now. Record whether each is rejected, normalized, ignored, or accepted with a distinct outcome. “TypeScript catches it” is insufficient for JSON, browser storage, events, or a database row returned through an unchecked cast.

Use a discriminated union for outcomes that require different UI behavior. In a TypeScript practice file, make a consumer switch exhaustive and demonstrate which new variant should force a review. In GitJira, use its JSDoc and schema conventions rather than converting the project. Keep proposed type snippets in your practice work until you have verified the actual application contract.

Choose one backwards-compatibility risk: an old caller omits a new field, a saved object has an older shape, or an older client interprets a new outcome as success. Describe a migration or fallback and a test using an old fixture. A renamed property is a contract change even when all currently compiled callers are updated.
