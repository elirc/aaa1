# INC-005: Big customer onboards, everyone else slows down (and their import fails)

**Branch:** `training/incidents/005-parallel-import` · **Severity:** SEV-2 · **Started:** after the "faster imports" release

## What on-call sees
Two tickets within 10 minutes of each other:
- Globex (small tenant), 11:02: *"The app is crawling. Saving a lead takes several seconds."*
- Acme (onboarding), 11:09: *"Our 400-row import says FAILED at 100 rows. Some leads were created, most weren't. Can we just re-run it?"*

`ImportJob` for Acme (owner connection):
```
status  processedRows totalRows successRows failedRows error
FAILED  100           400       36          76         Transaction API error: Unable to start a transaction in the given time.
```
`ImportJobRow` status counts for that job: `IMPORTED 24 · FAILED 15 · PENDING 361`.
Row error sample: `[{"message":"Transaction API error: Unable to start a transaction in the given time."}]`

Lab probe (`probe-noisy.ts`: Acme's 400-row import runs while a Globex user keeps working; same DB pool):
```
                         base branch              this branch
tick 1 (acme import)     181510 ms                6789 ms
globex p50 / max         352 ms / 1085 ms         1820 ms / 2726 ms
globex errors            0                        0
acme import result       COMPLETED 400/400        FAILED (see above)
VERDICT                  PASS                     FAIL
```
(Loaded laptop; compare the two columns, not the absolute numbers.)

## Suspect PR: "perf(import): import CSV rows 100 at a time" (PERF-341)
```diff
+const ROW_CONCURRENCY = 100;
 …
-    for (const row of job.rows) {
-      processedRows += 1;
-      try {
+    for (let start = 0; start < job.rows.length; start += ROW_CONCURRENCY) {
+      const chunk = job.rows.slice(start, start + ROW_CONCURRENCY);
+      await Promise.all(
+        chunk.map(async (row) => {
+          processedRows += 1;
+          try {
             …same body: createLead(context, input) + withTenant(updateImportRowStatus)…
+        })
+      );
+    }
```

## Your job
1. Reproduce both columns (`LAB_DB` fresh each time): the base branch, then this branch, with `npx tsx training/lab/rls/probe-noisy.ts`.
2. What exactly is the shared resource, and why do *Globex's* requests slow down when only Acme's data is involved?
3. Explain every number in the `ImportJob` row. Why is `successRows` 36 when only 24 rows are IMPORTED? Why is the job FAILED at 100 when 361 rows never started?
   What happens if Acme "just re-runs it"?
4. Fix it so that imports stay fast *and* can't take capacity from other tenants. Regression test + postmortem.

Answer: `training/_answers/incidents/005.md`
