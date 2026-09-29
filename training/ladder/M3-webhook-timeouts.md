# M3: A slow webhook endpoint stalls every tenant

**Context.** `src/lib/jobs/webhookDeliveryWorker.ts` loops over up to 25 due deliveries **sequentially** and calls
`fetchImpl(delivery.subscription.url, …)` with no timeout or `AbortSignal`. `claimWebhookDelivery` sets status `RUNNING`.
`listPendingWebhookDeliveries` only picks `PENDING`/`FAILED`. `nextRetryAt()` backs off up to 300 s, and there are at most 5 attempts.

**Ticket (on-call follow-up).** "Globex's webhook receiver hung (accepted the TCP connection, never answered). For
40 minutes nobody's webhooks were delivered. After we restarted the worker, 25 deliveries were stuck in RUNNING forever."

**Constraints.**
- Keep at-least-once delivery. Receivers dedupe on `x-crm-event-id`.
- One tenant's broken endpoint may slow **its own** deliveries, not anyone else's.
- No new queue technology.

**Definition of done.**
- Per-request timeout (connect + total) with `AbortSignal.timeout`. A timeout counts as a failed attempt.
- Stuck `RUNNING` deliveries are recovered (a lease with an expiry, not "reset everything on boot").
- Per-subscription circuit breaker, or bounded concurrency per tenant, so one bad endpoint can't take the whole batch.
- Tests with a fake `fetchImpl` that never resolves (the worker already accepts `fetchImpl`, see `tests/webhook.worker.test.ts`).

**Explain before touching.**
1. With 25 deliveries per tick and a hung receiver, how long is one tick? What else in `runOnce()` waits for it?
2. Crash after `claimWebhookDelivery` but before `markWebhookDeliverySucceeded`: what state is the row in, and who ever picks it up again?
3. Where would you record "this endpoint is failing": on the subscription, in memory, or in a new table? What happens with 2 workers?
4. What should `nextRetryAt` do after the 5th failure, and who gets told?

Answer: `training/_answers/ladder/M3.md`
