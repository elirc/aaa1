# 07. aaa1 CRM: interview preparation

A CRM import pipeline transforms a file into validated rows and durable lead outcomes. Explain the difference between preview-ready and saved, how stable row identity supports retries, and why export encoding has its own contract.

This is an additive third block. Keep the [original foundations](../README.md) and [second practice block](../expansion-02/README.md). This block focuses on explaining, implementing, testing, and defending decisions under interview conditions. The scenarios are synthetic practice cases anchored to the source map, not claims of newly discovered application bugs.

## Start with one interview round

| Round | Practice | Timebox |
|---|---|---|
| 1 | [JavaScript reasoning and live coding](rounds/01-javascript.md) | 30 min per case |
| 2 | [React component and interaction interview](rounds/02-react.md) | 35 min per case |
| 3 | [TypeScript, schemas, and public contracts](rounds/03-typescript.md) | 25 min per case |
| 4 | [Asynchronous JavaScript and API boundaries](rounds/04-async-api.md) | 30 min per case |
| 5 | [Debugging and test-design interview](rounds/05-debugging.md) | 35 min per case |
| 6 | [Junior system-design and data-model interview](rounds/06-design.md) | 40 min per case |
| 7 | [Code-review and take-home defense](rounds/07-review.md) | 30 min per case |
| 8 | [Project explanation and behavioral interview](rounds/08-behavioral.md) | 25 min per case |

Each round has six project scenarios. That makes **48 scenario/round combinations**, not 48 unrelated production incidents. Revisit the same situation from different engineering roles: an algorithm can be correct while its UI ownership, API scope, or verification claim is wrong. Interviewer guidance is kept in a separate folder; close it until after your attempt.

Use the [coding challenge](coding/README.md), [study plan](STUDY-PLAN.md), [project defense](PROJECT-DEFENSE.md), and [scorecard](SCORECARD.md). The three complete mocks are [frontend](mocks/frontend.md), [full stack](mocks/full-stack.md), and [project defense](mocks/project-defense.md). The [all-project interview route](<../../../../../opusorganize/junior-reinforcement/interview-03/README.md>) explains how to choose projects without trying to finish everything in one sitting.

## Six scenarios

1. **A quoted comma shifts columns:** A company name contains a comma and a note contains quotes. A naive split on commas creates extra fields.
2. **A duplicate email uses different spacing:** Two imported lead rows have email values that differ only by surrounding whitespace and case under the exercise’s chosen policy.
3. **Progress skips an unfinished middle row:** A resume checkpoint uses the largest successful row number even though an earlier row is still pending.
4. **A lead write commits before its result:** A worker creates a lead and crashes before recording the import-row outcome. On restart the row still looks pending.
5. **A spreadsheet interprets exported text:** An exported text cell begins with a formula-like marker. The desired consumer is a human spreadsheet user, not a machine round-trip API.
6. **Completion hides rejected rows:** Every row is terminal but some failed validation. The interface reports success without counts or a useful repair path.

## Actual source to inspect

- [src/lib/import/csv.ts](<../../src/lib/import/csv.ts>)
- [tests/csv-import.test.ts](<../../tests/csv-import.test.ts>)
- [src/hooks/useLeads.ts](<../../src/hooks/useLeads.ts>)
- [src/hooks/apiClient.ts](<../../src/hooks/apiClient.ts>)
- [src/worker.ts](<../../src/worker.ts>)
- [training/README.md](<../../training/README.md>)

Read current symbols and callers before attributing a guarantee to the application. A lab fixture may introduce an explicit version, policy, or field that the app does not have. The local Node challenge verifies its written teaching contract only. React sketches, TypeScript/JSDoc sketches, database plans, and browser claims require their own checks.

The intended audience is a junior software engineer practicing fundamentals and project explanations. Scoring is educational and is not an employer's hiring rubric or a guarantee of interview outcomes. Personal mastery starts **not assessed**.
