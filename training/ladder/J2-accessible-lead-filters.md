# J2: Accessible lead filters and deal moves

**Context.** `src/components/crm/LeadTable.tsx` renders the lead search box and status filter. `src/components/crm/DealBoard.tsx`
renders pipeline columns with an icon-only "next stage" button per deal. Central page: apprenticeship `curriculum/11-accessibility-essentials.md`.

**Ticket (support escalation).** "A customer's SDR uses NVDA. On the Leads page she hears 'edit text, blank' and
'combo box, All statuses' with no idea what they filter. On the deal board every card has a button announced only as
'button'. She can't tell which deal it moves or where it goes."

**Constraints.**
- No visual redesign. The search box keeps its icon and placeholder.
- Keyboard users must be able to move a deal forward **and** see (hear) that it moved.
- No new UI library.

**Definition of done.**
- Every form control in `LeadTable.tsx` and `CreateLeadForm.tsx` has a programmatic name that you checked in the browser's accessibility tree.
- The deal-move button's accessible name says which deal and which stage (e.g. "Move Acme renewal to Proposal").
- A status message is announced after a move (think about which element announces changes without stealing focus).
- The lead table has a caption or an accessible name, and the numeric "Value" column header stays associated with its cells.
- A short note in your PR: what you tested with (keyboard only + one screen reader or the accessibility tree), and what you did not test.

**Explain before touching.**
1. `LeadTable.tsx:21-28` wraps the input in a `<label>`. Why does that still produce no useful name? What does the label contain?
2. `DealBoard.tsx` uses `title="Move to next stage"`. Why is `title` a weak accessible name, and what would you use instead?
3. After `moveDeal.mutate(...)` succeeds, the card re-renders in another column. Where does keyboard focus go? What should happen?
4. Which of your changes can a unit test prove, and which need a manual check?

<details><summary>Hints</summary>

- A visually hidden text span, or `aria-label` on the control. Know when each is right.
- `role="status"` / `aria-live="polite"` on a region that exists *before* the message is inserted.
</details>

Answer: `training/_answers/ladder/J2.md`
