# Lab B: Plan pending work and a contiguous checkpoint

Keep row selection and truthful progress independent of a queue or database.

## Exact teaching contract

Export `planImport(rows,limit)`. Rows are validated unique records `{row:number,status}` with positive integer row numbers and status PENDING,SUCCEEDED,FAILED. Limit must be an integer 1–100 or throw RangeError. Return `{next,checkpoint,counts,completed}`. next contains up to limit PENDING row numbers in ascending order. checkpoint starts at zero and advances only through consecutive terminal row numbers beginning at 1; a gap or PENDING row stops it. counts is `{pending,succeeded,failed}`. completed means no supplied row is PENDING, including empty input. Never mutate input. No claiming, writing, or retry policy is implemented.

## Work the examples before the implementation

Use success1,pending2,success3,failed4. Predict next, checkpoint, counts, completed. Then remove row2 entirely and explain why checkpoint still stops at1.

Read `check.mjs`, write expected results for two cases, and then run it. The starter deliberately throws `Not implemented`. Implement `exercise.mjs` yourself and keep the supplied assertions unchanged. Add one test for an edge that is not already asserted, then demonstrate a plausible wrong implementation fails it.

From this lab directory:

```powershell
node --test check.mjs
```

The file is explicitly named `check.mjs` rather than a test/spec filename so conventional app test discovery does not collect an unfinished teaching exercise. There is no npm install, database, network, paid model, or payment call. These are small JavaScript models; types and application integration are separate practice tasks.

## Connect the model to the application

Compare with stored import row states and the real worker. Add an integration check for atomic side effects/result recording before claiming restart safety.

Record what is simplified: input validation already assumed, event ordering promised by the caller, a missing persistence layer, or an injected clock. A passing model is useful only when you can name the guarantee the real app still needs.

After your own attempt, read [the reasoning guide](../../_answers/GUIDE.md). The separate reference is checked with:

```powershell
node check.mjs --reference
```

This second command verifies the author's answer, not your solution. If your solution differs but meets every stated contract, compare invariants and failure cases instead of matching lines. Save the failing output, corrected output, your extra assertion, and a short explanation of why the correction is sufficient for this model.
