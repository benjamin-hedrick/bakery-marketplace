---
model: Opus 5.5
branch: feature/lessons-and-session-tooling
head: 5481956d
pushed: false
work_items: [WI-AGENT-006, WI-AGENT-007, WI-AGENT-008, WI-AGENT-009, WI-ARCH-006]
register: [245, 246, 248, 249]
relative_cost: 4.97
api_minutes: 17
lines_added: 672
lines_removed: 128
---

# Session 2026-12-03T0527Z: the lesson-mining proposal and the 2026-12-02 reconcile applied (written the next session)

This session ran on 2026-12-02 from `826ce2ed` to `5481956d` (15 commits). It reached the usage limit before it could write its session file. The next session wrote this file on 2026-12-03 from the commit messages and the repository, and the lead pasted the usage figures. It replaces the handoff of `2026-12-03T0109Z`, which this session made out of date.

## Handoff

- **Branch:** `feature/lessons-and-session-tooling` at `5481956d`. It is 23 commits ahead of `origin/main` and 0 behind before this file's commit. It is **not pushed**: after `git fetch --prune`, the remote has only `main`.
  - `feature/security-fixes-and-reorg` has merged into `origin/main` (`3155baaf`), and this branch is already rebased onto it. The local branch `feature/security-fixes-and-reorg` still exists.
- **The work, in order:**
  - `826ce2ed`: the 2026-12-02 reconcile record (`docs/coordination/`). It covers 3 session files and proposes 6 changes.
  - Applied from that reconcile:
    - `dd5067cd` (R20261203-2): for one branch, `reconcile.mjs` now counts the records and session files whose head is on that branch's history. A head that a rebase rewrote is matched by its subject. Two tests were added.
    - `75ffa772` (R20261203-3): `STATUS.md` and `TRACEABILITY.md` are regenerated at a reconcile's apply step, not by the reconcile itself.
    - `f68e15af`: fixes the parse error that `75ffa772` introduced into `status.mjs`.
    - `cfb81740`: the record's applied list. R20261203-6 was withdrawn by the lead.
    - `bc1812ea` (R20261203-5): the three session files the record covers were moved to `docs/history/sessions/2026-12/`.
  - The lesson-mining proposal (`WI-AGENT-008`), approved as written, applied as follows:
    - `f3535fa8`: register 248, with the eval records' costs restated as relative cost.
    - `4c718ef5`: `lessons.md` changes:
      - 15 amendments;
      - L-37 merged into L-20;
      - the second L-33 to L-36 renumbered to L-38 to L-41 (register 245);
      - three lessons moved to their area pages;
      - L-42 to L-57 added;
      - L-21's field added to the work-item template and the Definition of Done.
    - `146a00da`: the rule and skill lines.
    - `5481956d`: the Windows traps in `ai-collaboration.md`.
    - `7f9e052d`: the banner and the closed open point.
    - **Not done:** the practice-repository items (D7's later step).
  - `c2a8acaa`: `WI-ARCH-005` (search) set to Ready with the lead's inputs, and register 249 opened. `b578c8dc` renamed it `WI-ARCH-006` and resolved 249.
  - `c847549a`: `WI-AGENT-007` and `WI-AGENT-009` set to Ready.
  - `1a726554`: the `reconcile` `pre-pr` eval case rerun with its fixed grader. All 18 outcome checks passed on both Opus 5.5 and Sonnet 5.5. The results are in `docs/evidence/WI-AGENT-006/skill-evals-2026-12-02.md`.
- **Gates on that head:** none were run on `5481956d`.
  - `f68e15af`'s message records two results on that earlier commit: `status.mjs --banners` passed, and both generators passed `node --check`.
  - **Owed before a push:** the `pre-push` skill in full: `node scripts/ci/node-gates.mjs --tests` (it includes the new `reconcile.test.mjs` tests), `status.mjs --check`, `traceability.mjs --check`, the link check and the secret scan.
- **Waiting on the lead:**
  - When to push this branch and open its pull request.
  - Register 246: write the "design the target state for scale, build cheaply" rule as an ADR or an architecture principle.
  - `WI-AGENT-008` D7: copying `docs/history/` to an archive and purging it. No decision is scheduled (the lead, 2026-12-02); raise it again if a reason appears.
- **Next:**
  - The lead's notes on the peer repositories (`WI-AGENT-008`, open point): 58 files in three bundles, held outside this repository. This session recorded that they had arrived but **did not read them**. Read them in full, read-only, for the plan draft `docs/product/plan.md` (`WI-AGENT-006` step 2). Their contents stay out of this repository.
  - After that: `WI-ARCH-006` (search) and `WI-AGENT-007` and `WI-AGENT-009`, all Ready.

## Decisions

All on 2026-12-02:

- **The lesson-mining proposal was approved as written,** decisions 1 to 8. The lead also chose to add to `ai-collaboration.md` the Windows traps still worth watching. All of this is recorded in `docs/evidence/WI-AGENT-008/lesson-mining-2026-12-02.md` and in the commits above.
- **The 2026-12-02 reconcile:** R20261203-1 to -5 were approved and -6 withdrawn. This is recorded in the reconcile record's applied list (`cfb81740`).
- **`WI-ARCH-005`'s inputs** are recorded in the spec and in register 246:
  - **Scale:** hundreds of thousands of listings across thousands of bakeries, and hundreds of searches a minute (tens or more a second).
  - **Budget:** there is no hard budget. The options are to be costed at that scale for the lead to choose from.
  - **Path to scale:** a reasonable one, without a painful redesign. Past some cost, a phased design and migration plan is acceptable.
- **The search design is renumbered `WI-ARCH-006`,** because `ARCH-005` already names the C4 component diagrams. Recorded in register 249 and the spec's banner.
- **`WI-AGENT-007` and `WI-AGENT-009` are Ready.** The lead expects that parts of each may need to be explored together first. Recorded in their banners.
- **The archive copy and purge have no decision scheduled.** Recorded in the `WI-AGENT-008` banner.
- **The `reconcile` `pre-pr` eval was rerun** with the skill only, at the lead's request.

## Lessons (candidates)

- **A session near its usage limit should write its session file before the last of its work.** This one ended at the limit with 15 commits and no file, so the latest handoff (`0109Z`) still listed as waiting on the lead decisions that had already been made. The next session had to rebuild the handoff from the commit messages. Detailed commit messages are what made that rebuild possible.

## Mistakes

- **`75ffa772` committed `status.mjs` without running it.** The new header text added an unescaped apostrophe inside a single-quoted string, so the script failed to parse. It was found and fixed in `f68e15af`, four commits later in the same session. It cost one commit. No register item was needed.
- **No session file was written** before the usage limit (see the candidate lesson). It was caught at the next resume, when `resume.mjs` reported 15 commits after the handoff's head. The cost was this file being written after the fact, so it holds only what the commits and the repository show; the session's in-conversation details are lost.

None needs a register item.

## Usage

The figures were copied by the lead from the Claude Code usage screen after the session reached its limit, and are approximate. Relative cost is the screen's cost divided by 2.00, to two decimals: a size, not a price. Wall time and plan limits are not recorded.

| | This session (`feature/lessons-and-session-tooling`) |
|---|---|
| Relative cost (screen cost ÷ 2.00) | 4.97 |
| API time | 17 min 1 s |
| Lines added / removed (the screen's count; includes documents) | 672 / 128 |
| Main model (Opus 5.5): tokens | 868 input, 118.7k output, 26.1M cache read, 291.5k cache write |
| Main model relative cost | 4.97 |
| Small model (Haiku 5.5) relative cost | under 0.01 (1.2k input, 18 output) |
| Requests to the main model; share of input served from the prompt cache | 126; 99% |
| Prompt cache misses | none |
| Subagents | not shown on the screen |

The eval rerun's own runs have separate costs, recorded in `skill-evals-2026-12-02.md`: relative cost 0.39 on Opus and 0.17 on Sonnet. The screen's "what's contributing" panel covers the last 24 hours across all sessions on this computer, not this session alone, so it is not recorded here.
