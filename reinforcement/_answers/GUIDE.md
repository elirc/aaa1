# Sealed reasoning: aaa1 CRM

Read after writing your own attempt. This guide answers only the new reinforcement exercises; it does not disclose the existing incident solutions.

## Expected classification

The first Maya row is ready; the second is a duplicate after trim/lowercase. The blank-name Lee row is invalid and does not claim the email. The later valid Lee row is ready. Validation precedence is deliberate: one stable primary reason per rejected row makes tests and UI predictable.

Accumulate ready/rejected results while retaining the original index plus one. Normalize the existing-email set once. Add an email to the seen set only after the row passes validation and duplicate checks. The two output lengths must add to input length.

## Limits that matter

Data-row numbers are not necessarily physical CSV line numbers because quoted cells may span lines. The teaching regex is intentionally simple; transfer the idea of a validation boundary, not this predicate as a production email policy.

The preview contains no authorization or durable uniqueness guarantee. A second actor can create a record between preview and commit. The server must apply the real schema and tenant context and rely on the appropriate durable constraint or transaction. Showing separate attempted/succeeded/rejected final counts is a further worker/UI contract.

## Meaningful regression

A useful test places an invalid row before a valid row using the same email. If you add every email to seen before validation, that test turns red. Another uses a duplicate with changed case and surrounding whitespace. Keep the existing CSV parser's tests separate so failures identify the correct layer.

## Reference limits

`reference.mjs` implements the simplified contract in this pack. It is not a production patch or a recommendation to replace existing library behavior. The app transfer requires its own tests, source review, and runtime evidence.
