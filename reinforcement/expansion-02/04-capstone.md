# A bounded application change

## Story: an import result users can reconcile and safely export

Choose the existing import progress endpoint and export surface. Specify counts for pending, succeeded, failed, and terminal completion. Include original data-row identity in an error report so a user can repair source data without guessing which filtered row number the UI means.

Acceptance: quoted commas and embedded quotes survive encoding; spreadsheet-oriented exports apply the agreed formula-text policy; machine-oriented exports preserve the agreed raw representation; a restart with an unfinished gap does not skip work; a completed import with failed rows is labeled accurately; an empty job's status follows an explicit product rule.

The pure labs cover representation and selection only. Add an integration plan that crashes between lead creation and row-result persistence, then states which transaction or deduplication mechanism prevents duplicate work. Reuse the existing worker fixtures where possible. Do not claim the planner implements idempotency.

Exclude a new CSV parser, a new queue system, and a schema migration unless the observed gap actually requires one. Deliver a focused progress/export change with exact sample output and evidence tied to both original row identity and persisted results.

## Delivery contract

Produce a one-page proposal, an acceptance table, a focused practice diff, and a verification note. If the relevant code already behaves correctly, deliver the missing regression or characterization evidence instead of rewriting it. If setup is blocked, deliver the proposed diff and precise reproduction plan with runtime status pending; do not mark the capstone implemented.

Before accepting an agent's patch, explain the smallest failing example yourself. Limit its allowed files, name an excluded adjacent feature, and ask it to list assumptions. Review the whole diff, including removed assertions and changed defaults. Your final explanation must distinguish the application's existing guarantees from the new teaching model's choices.

Completion requires a before/after example visible at the right boundary, one unrelated behavior preserved, and one limitation stated plainly. “All tests pass” is not sufficient if the relevant case was never in the suite. End with a 90-second explanation aimed at a teammate who did not see these exercises.
