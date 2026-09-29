# Capacity, bottlenecks, and growth decisions

All numbers here are **hypothetical exercise inputs**, not observed traffic, a benchmark, a production capacity claim, or a vendor quote. Units and boundaries are part of the calculation. The [machine-readable worksheet](capacity.json) is checked by the shared offline calculator.

| Question | Assumptions | Calculation | Worked result |
|---|---|---|---|
| Progress-poll read exercise | active=500, readsPerMinute=2 | active × readsPerMinute / 60 | approximately 16.67 requests/s |
| Drain an 18000-row backlog under continuing arrivals | backlog=18000, arrivalsPerSecond=100, workers=8, secondsPerJob=0.05 | backlog / (workers / secondsPerJob − arrivalsPerSecond) | 300 seconds |
| Seven-day logical row payload at sustained 100 rows/s | writesPerSecond=100, bytesPerWrite=500, days=7 | writesPerSecond × bytesPerWrite × 86400 × days / 1,000,000,000 | 30.24 decimal GB |

## What these results imply—and what they do not

Eight ideal workers provide160 rows/s, leaving60 rows/s to drain the backlog. Database contention, transaction overhead, validation complexity, and retry rates can erase that margin. Polling can be coalesced or slowed without changing durable progress; more workers are useful only if the persistence boundary and downstream capacity can support them.

**Progress-poll read exercise:** Counts the stated active population at the stated rate; not daily active users automatically acting simultaneously.

**Drain an 18000-row backlog under continuing arrivals:** Requires positive net drain capacity and ideal independent workers. If service rate is not above arrivals, no finite drain time is returned.

**Seven-day logical row payload at sustained 100 rows/s:** Decimal payload GB only. This deliberately excludes indexes, replicas, backups, compression, object media, and unmodeled fanout.

## A second pass: remove the comfortable assumption

Choose the busiest tenant, world, route, event, or job represented by this design. Concentrate a substantial fraction of traffic there while leaving the aggregate rate unchanged. Explain whether the bottleneck becomes one row, one ordered stream, one subscription fanout, or a downstream quota. Aggregate averages can conceal that skew.

Now consider a cold cache, a worker restart, or a provider slowdown, whichever is relevant. Recalculate the request or drain rate using the same units. For a queue, if service capacity is equal to or below ongoing arrivals, an initial backlog has no positive drain rate under the model. Returning zero seconds would be a false result; the worksheet calculator uses null for that condition.

## Choose an intervention with a falsifiable trigger

Start with bounded queries, connection/concurrency budgets, and the actual dominant cost. Add caching only for eligible representations. Add workers only when downstream capacity and the ordering/ownership contract permit parallelism. Add a separate read projection or index only with an update, replay, and deletion story.

If proposing partitioning, name the partition key and the operations that cross it. If proposing replicas, identify reads allowed to be stale and the read-after-write behavior. If proposing admission control, explain the user outcome and fairness policy. These choices should preserve the invariant rather than merely move overloaded work out of view.

## Run the arithmetic checks

From the central system-design folder:

```powershell
node --test tools/check-capacity.mjs
```

The checks compare thirty hand-specified worksheet results and additional calculator boundary cases. They validate arithmetic and model preconditions only. They do not measure this application's performance. Keep load-test plans and actual measured evidence separate from these worked numbers.
