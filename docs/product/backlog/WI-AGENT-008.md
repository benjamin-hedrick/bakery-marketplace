> **Status:** In progress · written 2026-12-02 from the lead's direction the same day; requirements 1, 2 and 4 done the same day as a first pass (metadata, banners and links; no file read in full): [inventory](../../evidence/WI-AGENT-008/inventory-2026-12-02.md); requirement 3 (the peers' overlap, by name and size, read only) and the D7 options compared the same day: [D7 options](../../evidence/WI-AGENT-008/d7-options-2026-12-02.md) (recommended: `docs/history/` organized by kind now, one archive repository later, distilled lessons into the practice repositories separately). **D7 decided by the lead the same day:** the recommendation accepted, the archive repository private (not linked from this one), the layout approved, and the move made: `docs/history/` organized into `project/`, `sessions/`, `ai-usage/` and `september-2026/`, with the usage records and the reconciliation records moved in (82 files; links rewritten, none broken). **Requirement 2, the lesson-mining pass, done the same day as a proposal:** all 87 files of `docs/history/` read in full, with the lessons, the twelve reconcile candidates and the two unreconciled session files: [lesson mining](../../evidence/WI-AGENT-008/lesson-mining-2026-12-02.md) (41 lessons still true, 15 status or text changes, 16 new lessons proposed, the 21 candidates placed; nothing promoted or moved; register 248 opened). **The proposal approved by the lead as written and applied the same day:** `lessons.md` (the amendments, the renumbering, the merge, the three moves to area pages, `L-42` to `L-57`), register 245 and 248 resolved, L-21's field adopted, and the rule and skill lines. The lead's notes on the peer repositories read in full and compared item by item on 2026-12-03 (open points). The plan for the peer repositories continues in the planning for the next iteration, held privately (2026-12-03); the six unconfirmed copy-in rows are inputs to it. Next: the plan for the later moves as their decisions land (the retired plans, the gap catalog, the register)

```
WI ID:                AGENT-008
Title:                Inventory of the history, lessons and process artifacts that should leave this repository, and the peer repositories' overlap
Type:                 Process
Epic:                 EPIC-REPO-OPS
Shared with epic(s):  none
Hat/Owner:            Manager/Lead
Status:               In progress
Size:                 M
Verification class:   V0
ADRs and NFRs affected: none
```

**Context / Why**
The lead, 2026-12-02: history and lessons learned belong outside the bakery marketplace repository, in a separate repository or in a folder of another one for project process and AI collaboration. The lead's notes on the future of those repositories are still to be found. The first pass identifies everything; a plan follows, most likely a mix of moving files, analyzing the lessons, and consolidating.

**What stays** (the lead, 2026-12-02): `docs/method/` is this project's implementation of the process. Its master templates and lessons may be maintained elsewhere later, but here they stay as the visible, living artifacts of this repository.

**Candidates to leave** (to be confirmed by the inventory): `docs/history/` (565 KB), `docs/history/ai-usage/`, reconciled session files (`docs/sessions/`), the register's resolved items (`WI-AGENT-006` D2), the retired plan documents (`WI-AGENT-006`), the reconciliation records (`docs/history/project/reconciliation/`), and the evals once they are separated (`WI-AGENT-007`).

**Requirements**
1. A table of every candidate file or folder: what it is, its size, what links to it (in this repository), its last change, and a proposed fate (move, keep, summarize then move, or delete with git as the record).
2. The lessons: `docs/method/lessons.md` and the candidate lessons in the session files, listed with which are still in force here.
3. The peer repositories, **read only, never edited** (the standing rule): what each holds that overlaps the candidates, so the plan can consolidate.
4. The links that would break, and what replaces them.

**Out of scope**
- Moving anything, and creating a repository (the plan after this item).
- Editing the peer repositories.

**Dependencies**
- Blocked by: nothing for the inventory; the lead's notes for the plan.
- Can be worked in parallel with: `WI-AGENT-006`, `WI-AGENT-007`.

**Definition of Done**
See `docs/process/definition-of-done.md`. Done when the inventory is recorded and the lead has a plan to decide on.

**AI-agent suitability**
Full for the inventory; the fate of each artifact is the lead's.

**Open Points (working)**
- [ ] The lead's notes on the future of the peer repositories. **Update 2026-12-02:** the lead has gathered the raw notes in one folder outside this repository (58 files in three bundles from September 2026; the lead expects duplication and partial work). Next: read them in full, read only, and use them for the plan; their contents stay out of this repository unless the lead says otherwise. **Update 2026-12-03:** all of them read in full (58 files, 50 unique), and each item compared with this repository; the comparison is held privately. Nothing in them was lost: the bakery material is already in `docs/history/september-2026/`, the planning packet is live in `docs/management/portfolio-slice/` and ADR-0012 to ADR-0016, and the rest went into the peer repositories and was read in the October 2026 review. The standard-practice gaps the comparison found in this repository are in the session file of 2026-12-03 (`2026-12-04T0351Z`), waiting on the lead. Planning for the next iteration continues privately. **Update 2026-12-08 (the reconcile of that date, R20261208-2):** the plan for the peer repositories continues in that planning (the lead, 2026-12-03), not in this item. The six copy-in rows never confirmed in the October 2026 review (CI-07, CI-19, CI-20, CI-22, CI-38 and CI-40, in `docs/history/project/review-2026-10/peer-copy-in-register.md`) are inputs to it; none is lost. The standard-practice gaps are part of this repository's review against the new plan, after the next iteration's baselines (the lead, 2026-12-05 and 2026-12-08).
- [ ] **When to copy `docs/history/` to the private archive and purge it here** (D7's later step). No decision is scheduled (the lead, 2026-12-02): the move is known so the design allows for it, and there is no reason yet to decide when. Raise it with the lead if one appears.
- [x] **Candidate lessons waiting for the lessons review** (the reconcile of 2026-12-02, R20261202-9): the twelve in `docs/coordination/2026-12/2026-12-02T2018Z-reconcile-all-8ea8.md` ("Candidate lessons"), from the four `feature/agent-method` session files. Reviewed once D7 decides where lessons live; later reconcile records add theirs the same way. **Update 2026-12-02:** each is placed in the lesson-mining proposal (section 5), with the nine candidates of the two later session files; closes when the lead decides the proposal. **Resolved 2026-12-02:** the lead approved the proposal as written and it is applied; this closes R20261202-9, and the later reconcile's one unplaced candidate (a dollar figure without its sign is not relative cost) went into the `session-close` skill and L-54 (R20261203-1, R20261203-4).
- [x] Where the inventory itself lives. **Resolved 2026-12-02:** an evidence record, `docs/evidence/WI-AGENT-008/inventory-2026-12-02.md`; it moves with the rest when the destination exists.
