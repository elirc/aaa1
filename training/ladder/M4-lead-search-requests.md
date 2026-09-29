# M4: Search fires a request per keystroke

**Context.** `src/components/crm/LeadTable.tsx` keeps `search` in state and passes it to `useLeads({ search, status })`
(`src/hooks/useLeads.ts`). The query key is `["leads", params]`, and the query function fetches `/api/leads?search=…`.
On the server, `compileSearch("LEAD", query.search)` in `src/lib/filtering/filterCompiler.ts` builds the `where`, and
each call now also opens an RLS transaction (`withTenant`) on the base branch.

**Ticket (perf review).** "Typing 'globex industries' in the lead search sends 17 requests. On slow connections the
results flicker between old and new, and sometimes the results for 'glob' arrive last and stay on screen."

**Constraints.** No new dependencies. Keep the URL shareable if you can (optional stretch: search in the query string).

**Definition of done.**
- One request per pause in typing (debounce ~250 ms). In-flight requests for stale terms are cancelled (React Query passes a `signal`, and `apiFetch` must forward it).
- The previous results stay visible while the next page loads (no empty flash). The loading state is announced to assistive tech (tie back to J2).
- A test proving that stale responses can't overwrite fresh ones.
- Before/after numbers: requests per search and server-side DB transactions per search.

**Explain before touching.**
1. Why can the response for "glob" arrive after the one for "globex"? Does React Query already protect you, and under which conditions?
2. `apiFetch` (`src/hooks/apiClient.ts`) spreads `init` into `fetch`. Does it forward an `AbortSignal` today? What happens server-side to an aborted request that already started a `withTenant` transaction?
3. Debounce vs throttle vs `useDeferredValue`: which fits, and why?
4. Which index would a `contains` search on name/email/company need in Postgres? (See apprenticeship `curriculum/10-query-plans-and-indexes.md`.)

Answer: `training/_answers/ladder/M4.md`
