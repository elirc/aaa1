# Transfer the idea into aaa1 CRM

## A preview the user can trust

Locate the real import mapping/validation path by following `csv.ts` and `src/worker.ts`; record the actual symbols before editing. Compare its email/name rules with this lab. Preserve the actual domain schema rather than importing the teaching regex as production validation.

Write a preview contract that shows ready and rejected counts, stable row locations, and a downloadable error report. Separate “ready to attempt” from “saved.” If quoted fields span physical lines, decide whether the UI labels data-row numbers or source line numbers and test that choice.

Add a parser-boundary test for quoted commas using the existing parser, a validation test for mixed valid/invalid rows, and an integration plan for a duplicate introduced between preview and commit. The final write must revalidate permissions, tenant identity, and uniqueness at its authoritative boundary.

Deliver a sample preview with six rows, an outcome table that totals six, one test that prevents invalid rows claiming a duplicate key, and a note explaining why preview cannot replace database constraints.

## Review a proposed change

An agent uses `rows.filter(isValid).map(...)`, reports only ready count, and numbers the filtered list from one. Explain how the user loses both rejected reasons and original positions. A second change trusts the browser's normalized-email list for tenant-wide uniqueness; identify the authority and race problems.

## Evidence boundary

Work in your own practice branch or isolated workspace and inspect existing changes first. Do not switch or reset the owner's working tree. Describe any uncommitted source your exercise depends on; a worktree from HEAD does not include it. Use the existing package scripts after reading their targets. Run one repository at a time, with disposable fixtures for data tests. The authoring pass supplied exercises, not these application changes.

For a TS repository, sketch the input/output types and one discriminated union before implementation. Name which invalid input still needs runtime validation. For GitJira's JS code, use its existing JSDoc/shared-schema conventions instead of converting the app to TypeScript.
