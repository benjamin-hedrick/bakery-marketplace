---
model: Opus 5.5
branch: feature/lessons-and-session-tooling
head: 0724a930
pushed: false
work_items: [WI-AGENT-006, WI-AGENT-008]
register: [246]
relative_cost: 3.43
api_minutes: 11
lines_added: 593
lines_removed: 9
---

# Session 2026-12-04T0351Z: gates, the lead's notes read and compared, register 246 written as a principle

The session ran on 2026-12-03 (local date).

## Handoff

- **Branch:** `feature/lessons-and-session-tooling` at `0724a930`. It is 26 commits ahead of `origin/main` and 0 behind before this file's commit. It is **not pushed**: `git ls-remote` shows no remote branch.
- **The work, in order:**
  - **The `pre-push` gates on `1c6782e1`** (the previous head), without a push:
    - Passed: all 27 other `node-gates --tests` steps; `status.mjs --check`; `traceability.mjs --check`; the secret scan (865 commits, no leaks).
    - The scripts-tests step failed under PowerShell, because `sh` is not on PATH there (8 pipeline-structure tests spawn `sh`). It passed under Git Bash: 287 of 287, including the new `reconcile.test.mjs` tests.
    - Not run, because the branch touches none of their paths: .NET, Terraform, smoke.
  - **`8e8774ee`, register 246** (`WI-AGENT-006`):
    - `tech-stack.md` principle 6: design the target state, build the first version cheaply, never build it badly.
    - `vision.md` principle 4: the MVP line limits what is built, not how well.
    - The definition of ready asks for the target-state design.
    - Register 246 stays open only for search's target state (`WI-ARCH-006`).
  - **`0724a930`, `WI-AGENT-008`:** the lead's notes were read in full (58 files, 50 unique) and compared item by item with this repository. The comparison is held privately. The spec's banner and open point now say so.
    - Nothing in the notes was lost. The bakery material is already in `docs/history/september-2026/`; the planning packet is live (`docs/management/portfolio-slice/`, ADR-0012 to ADR-0016); the rest went into the peer repositories and was read in the October 2026 review (`docs/history/project/review-2026-10/peer-copy-in-register.md`).
    - Six of that register's rows were never confirmed: CI-07, CI-19, CI-20, CI-22, CI-38 and CI-40.
- **Gates on that head (`0724a930`):** banner check and link check passed. Nothing else has run since `1c6782e1`; the two commits after it change documents only.
  - **Owed before a push:** the `pre-push` skill in full on the final tree. Run `node scripts/ci/node-gates.mjs --tests` from Git Bash, not PowerShell (see the candidate lesson). Then `status.mjs --check`, `traceability.mjs --check` and the secret scan.
  - **Reconcile before the pull request:** expected. Two session files on this branch are not covered by a reconcile record: `2026-12-03T0527Z` and this one.
- **Waiting on the lead:**
  - When to push this branch and open its pull request.
  - **The standard-practice gaps the comparison found in this repository.** Proposed: one assessment work item that records, for each practice, *build here*, *design for later* or *not applicable, with the reason*. Then work items for what gets built, and the register only for real contradictions. The lead agreed to track them; the flow is not yet decided. The gaps:
    - The Redis adapter tests quietly fall back to in-memory when Redis is unreachable. `CLAUDE.md` and `pre-push` mention it; there is no register item. A fix here is proposed.
    - Recovery: no RTO/RPO, backup and restore, restore test or disaster-recovery position (runbooks exist).
    - Data lifecycle: no retention, deletion, export or correction rules; the privacy scope (`GOV-002`) is pending.
    - Rollback: no approach is written (ADR-0020 builds once and promotes by digest).
    - Bulkhead is absent; timeout propagation and graceful shutdown in the services are partial.
    - No data-migration strategy is written as a decision (Cosmos needs no schema, but that is not recorded).
    - Feature flags appear in plans only.
  - The six unconfirmed copy-in register rows: to be carried into the planning for the next iteration (none is lost).
  - `WI-AGENT-008` D7: archive and purge `docs/history/`. No decision is scheduled.
- **Next:**
  - **Planning for the next iteration continues privately.** The lead wanted a couple more planning rounds before creating anything.
  - In this repository: the lead's decision on the gap assessment above. Then `WI-ARCH-006` (search target state), `WI-AGENT-007` and `WI-AGENT-009`, all Ready.

## Decisions

All on 2026-12-03:

- **Register 246 is an architecture principle, not an ADR,** with the wording as proposed. The lead's own reading: these were defaults the lead had taken for granted. The lesson is in collaboration (expect blind spots, make defaults explicit), not a flaw in the written principles. Recorded in register 246 and `8e8774ee`.
- **Two tracks:**
  - keep improving this repository incrementally;
  - revisit everything that led here and improve the collaboration and the process.

  Planning for the next iteration continues privately.
- **The comparison of the lead's notes is held privately;** only its conclusions enter this repository. Recorded in `WI-AGENT-008`.
- **This file names the private planning only in those words.** The lead approved that wording.

## Lessons (candidates)

- **`node-gates` run from PowerShell gives a false failure.** The pipeline-structure tests spawn `sh`, which is on PATH under Git Bash but not under PowerShell. The spawn fails, the status is `null`, and 8 tests fail in about 2 ms each. Run the gates from Git Bash, or have the tests or `node-gates` check for `sh` and say so plainly.
- **Before a coverage check, look for an earlier pass.** The October review's copy-in register had already checked these bundles file by file. Finding it turned the check into an item-level one and avoided redoing it.
- **Say defaults out loud** (the lead). Collaborators, people or agents, do not share the defaults one takes for granted, and each brings different blind spots. Write the defaults down rather than expect them to be inferred.

## Mistakes

- **A commit message passed through a heredoc,** which the guard refuses (lesson L-24). Cost: one refused call, then the message was written to a file.
- **The 246 diagnosis was wrong.** Claude said the written principles ("small", "free tier first", "MVP line") pointed agents towards simplifying. The lead corrected it: none of those means a shortcut, and the interfaces, fallbacks and chaos support were documented from the first designs. Cost: one exchange and a rewritten memory note.
- **A file count stated too early.** Claude said 46 unique files; the correct count is 50 (four files appear three times). Corrected in the same turn.
- **The gates were first run from PowerShell,** which produced the false failure above. Cost: one rerun of that step.

None needs a register item.

## Usage

The figures were copied by the lead from the Claude Code usage screen and are approximate. Relative cost is the screen's cost divided by 2.00, to two decimals: a size, not a price. Wall time and plan limits are not recorded.

| | This session (`feature/lessons-and-session-tooling`) |
|---|---|
| Relative cost (screen cost ÷ 2.00) | 3.43 |
| API time | 10 min 58 s |
| Lines added / removed (the screen's count; includes documents and private files) | 593 / 9 |
| Main model (Opus 5.5): tokens | 1.5k input, 69.0k output, 11.5M cache read, 396.7k cache write |
| Main model relative cost | 3.43 |
| Small model (Haiku 5.5) relative cost | under 0.01 (1.2k input, 13 output) |
| Requests to the main model; share of input served from the prompt cache | 76; 96% |
| Prompt cache misses | 1: idle past the cache's one-hour lifetime, 158.5k tokens cached again |
| Subagents | none used |

The screen's "what's contributing" panel covers the last 24 hours across all sessions on this computer, not this session alone, so it is not recorded here.
