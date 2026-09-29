# 07. aaa1 CRM: reinforcement practice

Practice transforming a messy import into useful, auditable user feedback before studying the database-isolation and worker incidents.

## What this adds

The existing LAB emphasizes RLS, pooled context, retention, and worker fairness. This supplement works earlier in the data path: parsing versus validation, duplicate semantics, disjoint row outcomes, and a preview that does not overpromise persistence.

This pack complements the existing material below. Start after its basic orientation or on-ramp, before the advanced incidents. Source references describe files inspected on 2026-09-26; record your current commit and working-tree differences before transferring an exercise into the app. New lab contracts are explicitly simplified teaching contracts, not claims about existing product behavior.

- [learn/README.md](<../learn/README.md>)
- [learn/00-onramp.md](<../learn/00-onramp.md>)
- [training/README.md](<../training/README.md>)

## Four sessions, about 4–6 hours

| Session | Work | Evidence to keep |
|---|---|---|
| 1 · 45–60 min | [Foundations](01-foundations.md): read the named files and make predictions | Your annotated data flow and prediction table |
| 2 · 60–90 min | [Isolated lab](02-lab.md): implement the starter and add a boundary test | Failing result, passing result, and your explanation |
| 3 · 60–90 min | [Transfer and review](03-transfer.md): plan and, in your own practice branch, implement one small app change | A focused diff and the relevant app-level evidence |
| 4 · 45–60 min | [Checkpoint](CHECKPOINT.md): retrieval practice and a short defense | Score, limits of evidence, and one repeat date |

If setup blocks app work, finish the dependency-free lab and source-reading tasks. Mark the app transfer pending; lab success does not verify a React component, database, or deployed service.

## Source map

- [src/lib/import/csv.ts](<../src/lib/import/csv.ts>)
- [tests/csv-import.test.ts](<../tests/csv-import.test.ts>)
- [src/hooks/useLeads.ts](<../src/hooks/useLeads.ts>)
- [src/hooks/apiClient.ts](<../src/hooks/apiClient.ts>)
- [src/worker.ts](<../src/worker.ts>)
- [training/README.md](<../training/README.md>)

## Concepts to revisit when stuck

- [04-characterization-tests.md](<../../../../opusorganize/apprenticeship/curriculum/04-characterization-tests.md>)
- [19-rls-defense-in-depth.md](<../../../../opusorganize/apprenticeship/curriculum/19-rls-defense-in-depth.md>)

The [shared practice protocol](../../../../opusorganize/junior-reinforcement/PRACTICE_PROTOCOL.md) explains evidence, Git hygiene, and when to use an agent. Keep answers closed until your own attempt is written. Your personal learning status starts **not assessed**.
