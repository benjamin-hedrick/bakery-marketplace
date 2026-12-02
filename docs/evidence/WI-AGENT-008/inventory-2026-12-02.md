# Inventory of history, lessons and process artifacts, 2026-12-02

**Current result:** 180 files in the candidate areas identified at `c4dfbac5` plus the session's uncommitted work: about 1.3 MB would leave the repository under the proposals below (the whole register, 428 KB, included), against 143 KB of `docs/method/` that stays. Nothing was moved. **How:** every tracked file under the candidate paths was listed with its size, last commit date, commit count and status banner, and live files (outside `docs/history/` and the session files) were searched for links to each folder and for citations of register items by number. **Not done:** no file was read in full; this pass identifies, and the lesson-mining pass reads each file in full, folder by folder, once the destination exists (`WI-AGENT-008` requirement 2). The peer repositories were listed read only and are not named here.

## What would leave, and what stays

| Group | Files, size | Last change | Live files linking to it | Proposed fate |
|---|---|---|---|---|
| `docs/history/` (activity log, September planning and delegation, worklogs, the October review, the pre-publish review, retired plans) | 34, 473 KB | 2026-11-17 | 42 | Move whole; mine for lessons after the move |
| `docs/evidence/ai-usage/` (one usage record per session, 2026-10-31 to 2026-11-30) | 45, 171 KB | 2026-12-02 | 11 | Move whole; the totals the method needs stay summarized in `docs/method/ai-collaboration.md` |
| Register: resolved items (`WI-AGENT-006` D2) | 130 items, 248 KB | 2026-12-02 | (by number, below) | Move with the frozen register |
| Register: Open, Tracking, Deferred, Accepted items | 113 items, 181 KB | 2026-12-02 | (by number, below) | Rewritten as tracker issues (D1, D2); the full text moves with the frozen register |
| Session files `docs/sessions/2026-12/` | 4, 29 KB | 2026-12-02 | 11 (to the folder) | Roll off once reconciled (D6); `docs/sessions/README.md` stays |
| Reconciliation records `docs/product/backlog/reconciliation/` | 4, 20 KB | 2026-11-09 | 12 | Move |
| Gap catalog `docs/product/backlog/gap-catalog/` | 3, 42 KB | 2026-11-23 | 15 | Open rows to the tracker, then move |
| Plans replaced by `plan.md` (D4): `docs/management/portfolio-slice/` (11, 40 KB), `docs/management/slice-1/` (3, 38 KB, snapshots of 2026-10-29), `docs/management/project-plan.md` (11 KB), `docs/product/roadmap.md`, `demo-milestones.md`, `docs/product/backlog/current-plan.md`, `PARKING-LOT.md` | 18, about 112 KB | 2026-12-02 | `portfolio-slice` 17, `slice-1` 45 | Inputs to the draft plan; move after it is accepted |
| Evals: `scripts/agent/`, `docs/agent-tasks/` | 45, 55 KB | 2026-12-02 | | `WI-AGENT-007` (their own folder, later their own repository), not this item |
| `STATUS.md`, `TRACEABILITY.md` | 2, 63 KB | 2026-12-02 | 72 and 18 | `WI-AGENT-006` D3 |
| **Stays:** `docs/method/` (16 files: the templates, the AI-collaboration record, 41 lessons, the status rules) | 16, 143 KB | 2026-12-02 | | This project's implementation (the lead, 2026-12-02); its master copies may later live elsewhere |
| **Stays, reviewed with the plan:** `docs/management/risk-register.md` (Current), `budget-cost-estimate.md` (Snapshot), `stakeholder-communications-plan.md` (Hypothetical); `docs/governance/architecture-review.md`, `review-statement.md` (Current) | 5 | | | Kept unless the plan replaces them |
| **Stays:** the per-item evidence in `docs/evidence/WI-*` and the dated records beside them | | | | Evidence of what was built; not history |

## What a move breaks

- **Links by path:** the live-link counts above. Each moved folder needs its links rewritten to the destination or removed; `scripts/docs/linkcheck.mjs` finds the ones missed.
- **Register numbers:** live files cite register items by number 1,259 times, 411 of them in code, script, infrastructure and pipeline comments. The numbers must stay resolvable after the register moves (`WI-AGENT-006` D2: a small index here, or the citations rewritten).
- **Rules and generators that name these paths:** `CLAUDE.md`, `.claude/rules/docs.md`, `docs/method/document-lifecycles.md`, `docs/sessions/README.md`, `scripts/docs/resume.mjs` (reads `docs/sessions/`), `scripts/docs/status.mjs` (counts the register), `scripts/docs/traceability.mjs`.

## Lessons

- `docs/method/lessons.md`: 41 lessons, last changed 2026-11-11; it stays. Whether each is still in force is part of register 244's practices review. Its numbers run `L-01` to `L-37` with `L-33` to `L-36` used twice (register 245).
- Candidate lessons: the "Lessons (candidates)" sections of the 4 session files; earlier candidates are in `docs/history/`, the usage records and register item 201's per-session entries. All are inputs to the mining pass.

## The destination (D7), options to compare

1. **A new repository for this project's history** (for example a history or archive repository paired with this one): no dependency in either direction, free to restructure, and the lesson mining happens there; the cost is one more repository to keep.
2. **Into the lead's existing process and AI-collaboration repositories:** the history sits beside the practices it informs; but those repositories were last changed in October and September 2026, were written for another purpose, and are not public.
3. **A new combined repository for process and AI collaboration** that takes this history and later absorbs or replaces the existing ones: one home for the practices and their evidence; the largest change.

To decide with the lead's notes on the peer repositories (`WI-AGENT-008` open points).
