# Isolated lab: Classify parsed lead rows without losing counts or source positions

This is a small executable model, deliberately separate from the application. It uses Node's built-in test runner and has no package install, service, database, network call, or paid API dependency. It is JavaScript so you can focus on behavior first; the transfer task connects it back to this repository's JS/TS code.

## Contract

Implement `previewImport(rows, existingEmails = [])`.

- rows are synthetic objects with unknown firstName and email field values. existingEmails is an array of strings. No CSV parsing or database call occurs here.
- Trim a string firstName. A missing/non-string/empty name rejects the row as `name_required` before checking email.
- Email must be a string; trim and lowercase it. Require the simple exercise shape `one-or-more nonspace/non-@ characters`, `@`, the same kind of characters, `.`, then the same kind. Invalid email rejects as `email_invalid`.
- Normalize existingEmails by trim/lowercase. An otherwise valid row whose normalized email was already existing or claimed by an earlier ready row rejects as `duplicate`. Invalid rows never claim emails.
- Return `{ready, rejected, counts}`. Ready rows are `{row, firstName, email}`; rejected rows are `{row, reason}`. row is a one-based data-row number, not a physical CSV line number. Preserve order within each output list.
- counts is `{total, ready, rejected}` and must reconcile exactly. Do not mutate input. This preview is advisory and confers no permission to write.

## Work sequence

1. Read `lab/contract-check.mjs`. Predict the output of two cases on paper before editing anything.
2. Run the command below. The checked-in starter throws `Not implemented`; this first failure is intentional.
3. Implement only `lab/exercise.mjs`. Keep the tests unchanged until the supplied contract passes.
4. Add one test from your own boundary case. Explain which plausible wrong implementation it rejects.
5. Change one line of your implementation to a plausible mistake and show a test turns red. Undo only that experimental change.
6. Write down the distinction between this pure model and the real app boundary. Continue to [transfer](03-transfer.md).

From this pack's directory:

```powershell
node --test lab/contract-check.mjs
```

Or from the repository root, use `reinforcement/lab/contract-check.mjs` in that command.
Node 22.16.0 was available during authoring; no dependencies are needed for these `.mjs` files.

## Debugging prompts

- Did a rejected row disappear from the totals?
- Do line numbers still identify the original data row after filtering?
- Did you normalize before comparing duplicates?
- Does an invalid early row incorrectly block a later valid row?

## Completion evidence

Record the input, expected result, actual result, and the first place they diverge. A passing test with an assertion deleted does not count. Leave the app's source untouched while solving this lab.

After your attempt, compare [the reasoning guide](_answers/GUIDE.md). The separate reference implementation is checked with:

```powershell
node lab/contract-check.mjs --reference
```

That command exercises the answer, not your solution. It is for comparison after the attempt and for validating the teaching material.
