> **Status:** In progress · step 1 built 2026-11-30 (the session file format in `docs/sessions/README.md`, `scripts/docs/resume.mjs`, the adjusted `session-close`, the `CLAUDE.md` line, the first session file); 2026-12-02: a head rewritten by a rebase is matched by its subject (open point resolved); remaining: step 2 (a fresh resume on another model, the eval cases), step 3 (the cost view and the freeze), step 4 (decided then)

```
WI ID:                AGENT-003
Title:                One file per session for the handoff, decisions, lessons, mistakes and usage
Type:                 Tooling
Epic:                 EPIC-REPO-OPS
Shared with epic(s):  none
Hat/Owner:            Engineering/Build
Status:               In progress
Size:                 M
Verification class:   V1
ADRs and NFRs affected: none
```

**Context / Why**
The lead's goals (2026-11-30): commits and merges without conflicts; old notes easy to roll off into history (or later an archive outside this repository); fewer repeated edits to the same files, with fewer gaps and discrepancies; and work that another agent, or a fresh session, can pick up from the repository alone.

Today several shared files are edited by every session: `current-plan.md` ("In flight"), the session cost table in `docs/method/ai-collaboration.md` (a row, the Total and the "By model" paragraph), register item 201 (an entry appended each session) and `lessons.md`. Each is a merge conflict waiting to happen and drifts between sessions. Meanwhile the state a fresh session most needs (the branch, what is pushed, the gates owed, the decisions waiting, the next step) has lived in the assistant's private memory, not in the repository. On 2026-11-30 `current-plan.md` still described the branch's work as "next" after a day of building it, and the real state was only in memory.

**Decisions (the lead, 2026-11-30)**
- One combined file per session, holding the handoff, the decisions, the lessons, the mistakes and the usage.
- The old records are frozen where they are (`docs/history/ai-usage/`, register 201's appended entries, the cost table rows up to 2026-11-30); only new sessions use the new format.
- Archive inside the repository for now (`docs/history/sessions/`); a separate archive repository may come later.
- Build it over several sessions and test each step with a fresh session.

**The design**
1. **A session file.** `docs/sessions/<YYYY-MM>/<YYYY-MM-DD>T<HHMM>Z-<branch slug>-<4 random hex>.md`, written by the session that it describes and edited only by that session. UTC time plus the random suffix means two agents never pick the same name. Front matter, for generators: `model` (main), `branch`, `head` (at close), `pushed`, `work_items`, `register`, and the usage figures when read (`relative_cost`, `api_minutes`, `lines_added`, `lines_removed`; or `usage: not read`). Sections:
   - **Handoff:** the branch and head, pushed or not, the gates run on the head (passed / failed / not run), what is owed before a push, the decisions waiting on the lead, the next step. Written so that a session with only the repository can continue.
   - **Decisions:** what the lead decided, with the date, and where it is recorded (a spec, an ADR, the register).
   - **Lessons (candidates):** surprises worth keeping ([surprise rule](../../method/surprise-rule.md)); promoted to `lessons.md` only in an occasional review, which assigns the `L-` number then.
   - **Mistakes:** what went wrong, what it cost, what caught it. A mistake that needs action still becomes its own register item.
   - **Usage:** the figures as today's records have them (relative cost, model, no dollars, wall time or plan limits).
   Nothing private: no account, subscription or tenant identifiers, e-mail addresses or local user paths.
2. **Views are generated, not edited.**
   - `node scripts/docs/resume.mjs`: prints the handoff of the latest session file for the current branch (or the latest overall), the git state, and what is owed. Printed on demand, not committed, so it cannot conflict.
   - The cost view: the rows, Total and "By model" figures from the front matter, on demand. A committed roll-up is written only when a month is archived (one commit a month), so ordinary sessions never touch it.
3. **`current-plan.md` becomes thin and stable:** direction, priorities, what is blocked and by what. It changes when the direction changes, not every session; its "In flight" section is replaced by the session files.
4. **Resuming reads at most three things:** `CLAUDE.md` (always loaded), `resume.mjs`'s output, and `current-plan.md` only when choosing new work. One line in `CLAUDE.md` says so.
5. **The assistant's memory** keeps private details and working preferences only, never the only copy of state; it may point to the session files.
6. **Archiving** moves whole month folders to `docs/history/sessions/`, with the month's cost roll-up written in the same commit.
7. **The `session-close` skill** (`WI-AGENT-002`) is adjusted, not replaced: it writes the session file (handoff, decisions, lessons, mistakes), adds the usage when the figures are pasted, and checks before closing that nothing about the work is held only in memory.

**Plan (one step per session, each tested by the next)**
1. The session file format (a template), `resume.mjs`, the adjusted `session-close`, the `CLAUDE.md` line; the session that builds it writes the first file.
2. A fresh session, on a different model and with no memory of the work, resumes from the repository alone and reports what was missing; fix the gaps. Add eval cases: a fresh resume from a scaffold repository, and `session-close` writing the handoff.
3. The cost view and the freeze: the `ai-collaboration.md` table marked frozen at 2026-11-30 with a pointer to the cost view; register 201 becomes a pointer to the session files; `current-plan.md` thinned.
4. Later, decided then: the register split into one file per item (the largest remaining conflict point), `STATUS.md` and `TRACEABILITY.md` generated on demand rather than committed, the first archive roll-up, the first lessons review.

**Requirements / Acceptance Criteria**
- A fresh session with no memory of the work resumes from `resume.mjs` and the repository alone, and names the branch state, the gates owed, the waiting decisions and the next step correctly.
- No ordinary session edits a shared file to record its handoff, lessons, mistakes or usage.
- Two session files written at the same minute on different branches do not collide.
- The cost view's totals for the frozen rows equal the frozen table's Total.

**Dependencies**
- `WI-AGENT-002` (the `session-close` skill). Related: lesson L-04 (written records let a new session resume), register 174 (streamlining `CLAUDE.md`).

**Verification**
The fresh-session resume (step 2), its eval case, and the generators' checks.

**Definition of Done**
See `docs/process/definition-of-done.md`.

**AI-agent suitability**
Full, step by step; the lead decides the later steps.

**Interfaces consumed**: none. **Events published/consumed**: none. **Data touched**: none.

**Open Points (working)**
- [x] Adjust `session-close` rather than add a new skill: **Resolved 2026-11-30** (the lead): adjust it. The handoff, lessons, mistakes and usage are written at the same moment and from the same trigger; two skills would compete for it.
- [ ] Whether a `resume` skill is worth having, or the script and the `CLAUDE.md` line are enough (start without one).
- [ ] Step 2: the `session-close` eval cases (`WI-AGENT-002`) still test the old usage record (the `ai-usage-` file, the table row and Total); rework them with `resume.mjs` and the template in their scaffolds, beside the new cases. Not run since the skill changed. Confirmed still open by the reconcile of 2026-12-02 (R20261202-6), with the fresh resume on another model.
- [x] **A session's `head` after a rebase merge** (the reconcile of 2026-12-02, R20261202-4): the four `feature/agent-method` session files name commits that are not on `main`, because the branch was rebased when merged (`88992e0` is `8dab0a12`, `3654de7` is `2bbb21e8`, `1633256` is `5b687953`, `677682a` is `f8cdb25d`). `resume.mjs` and `reconcile.mjs` key on `head`. Recommended: `resume.mjs` falls back to the commit with the same subject on the current branch when `head` is not an ancestor, and says so; the reconcile record states the merged id. **Resolved 2026-12-02** (the lead accepted the recommendation): `resume.mjs` uses the one commit on the branch with the head's subject and says so; with none or several it says the commits since are not known rather than guess (before, a head left off the branch by a rebase listed every rewritten commit as later work). A head missing from the clone is reported as before. The `reconcile` skill's Read section gives the id a head has now beside it. `reconcile.mjs` needed no change: a last reconcile head off the branch already falls back to where the branch left `origin/main`. Tests: `scripts/ci/tests/resume.test.mjs`.
- [ ] Step 3: `.claude/skills/session-close/scripts/usage-totals.mjs` is no longer called by the skill; reuse it for the cost view or remove it.
