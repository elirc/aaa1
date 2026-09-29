# Blind review: aaa1 multi-tenant CRM (60 minutes)

You're the new senior on this team. Before your first on-call week, review `main` as if it were one giant PR.

**Scope:** `src/` (lib, repositories, services, jobs, app/api, components, hooks), `prisma/schema.prisma`, `prisma/seed.ts`,
`tests/`, `.env.example`, `docs/`. Skip styling.

**Timebox:** 60 minutes. Stop when the timer ends, even mid-thought. Missing things is part of the exercise.

**Output:** `training/_work/review.md` with one table:

| # | Severity (S1 data loss/leak · S2 outage/incorrect results · S3 degraded/ops pain · S4 maintainability) | Category | Evidence (`file:line`) | What happens in production | Fix in one line |

Categories: correctness, security, data integrity, concurrency, failure handling, performance, operability, tests, maintainability.

**Focus prompts (they don't give away answers):**
- This is a multi-tenant system. Look for the paths where the tenant comes from somewhere other than an authenticated request.
- The worker has no HTTP request. Follow a job from enqueue to "done" and note every state transition and what happens if the process dies between two of them.
- One tenant's heavy usage: what shared resources does it consume?
- What code ships to the browser?
- What do the tests actually exercise: SQL, or mocks of SQL?
- Do the docs promise anything the code doesn't do?

When you're done, fill in [COMPARE.md](COMPARE.md), then open `training/_answers/review.md`.
