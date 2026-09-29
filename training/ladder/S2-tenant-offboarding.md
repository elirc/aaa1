# S2: Tenant offboarding: export + provable delete

**Context.** A tenant's data is spread over ~35 tables (the policy list in `prisma/rls/010_tenant_policies.sql` on the
base branch), plus data that has already left the database: `WebhookDelivery` payloads sent to customer endpoints,
`ExportJob.resultData` CSVs (`src/lib/jobs/exportQueue.ts` also keeps them in an in-process `Map`), `SearchDocument`
rows, `AuditLog`, logs, and backups. `Tenant` relations use `onDelete: Cascade` in many places (`prisma/schema.prisma`).
Retention today purges only soft-deleted deals/contacts/leads (`src/services/retentionService.ts`).

**Scenario.** Globex churns. The contract says: full machine-readable export within 7 days, deletion of all personal data
within 30 days, a signed deletion certificate, and legal holds (`RetentionHold`) respected. They also ask you to
delete one *individual's* data now (a data-subject request) while the tenant stays active.

**Write a design doc (≤ 3 pages):**
1. Export: format, consistency (snapshot vs incremental), size (a tenant with 2M activities), delivery, and who can trigger it (permission, audit).
2. Delete: order of operations across tables and FKs. `Cascade` vs explicit batched deletes. Lock and replication-lag impact on other tenants (noisy neighbour again).
3. What you can't delete immediately: backups, logs, data already delivered via webhooks. What do you promise, and how is that stated?
4. Legal holds: how the job refuses, and who can override.
5. Proof: what the deletion certificate contains, and how you verify "zero rows for tenant X" (the RLS canary is a starting point).
6. The individual data-subject request: which tables hold personal data about a *person* (leads, contacts, notes, activities, search documents, audit metadata)? How do you find them all?

**Pressure points:** a delete job that dies at table 17 of 35 · a webhook retry that re-sends deleted data after the delete ·
the search index still returning a deleted lead · an audit log that must keep "who deleted what" without keeping the personal data.

Answer: `training/_answers/ladder/S2.md`
