# Foundations: Import previews, normalization, and row-level validation

## Parse and validate are different operations

Read `src/lib/import/csv.ts` and its quoted-comma test. Explain why splitting every line on commas is not a compatible parser. The new lab begins after CSV parsing; its inputs are rows, not CSV text. It does not replace the existing parser.

Make a pipeline diagram: raw text → parsed field values → normalized fields → domain validation → duplicate decision → authorized write → row outcome. For each arrow, name one failure that the previous arrow cannot detect.

## Decide what duplicate means

Use rows: Maya/`MAYA@example.test`, Maya/` maya@example.test `, blank name/`lee@example.test`, and Lee/`lee@example.test`. Predict which rows are ready, invalid, or duplicates under the lab contract. Should an invalid row reserve its email and prevent a later valid row? Write that policy explicitly.

The lab treats email case-insensitively as a CRM matching convention. That is a business rule to compare with the real application, not a universal statement about all email systems. Likewise, the small email-shape check is only an exercise predicate, not a complete deliverability validator.

## Trace a UI promise

Read `useLeads.ts` and `apiClient.ts`. Find the distinction between form input, server validation, and invalidating the leads list. What would a preview saying “three ready” actually guarantee? Explain how another import, a changed permission, or an existing record added after preview could change the final result.

Sketch a TypeScript union for a ready row versus a rejected row. Show how the union prevents code from assuming a rejected row has a persisted lead ID.

## Before you code

Write one prediction you are least sure of and name the smallest observation that would settle it. Distinguish a fact you read in source from behavior you actually ran. Use the source map in [README](README.md) to check the exact files.
