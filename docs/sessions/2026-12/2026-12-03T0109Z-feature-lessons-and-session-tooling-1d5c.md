---
model: Opus 5.5
branch: feature/lessons-and-session-tooling
head: 0aade91
pushed: false
work_items: [WI-AGENT-008]
register: [248]
relative_cost: 4.91
api_minutes: 16
lines_added: 682
lines_removed: 9
---

# Session 2026-12-03T0109Z: the lesson-mining pass (WI-AGENT-008 requirement 2)

The lead's session of the evening of 2026-12-02 (local date; the file name is UTC), started fresh for this pass as the previous handoff planned. The conversation was compacted once, partway through the reading; the per-file notes were kept in a scratch file outside the repository, and everything in them is now in the evidence record.

## Handoff

- **Branch:** `feature/lessons-and-session-tooling` at `0aade91`.
  - It is stacked on `feature/security-fixes-and-reorg`. That branch is on the remote at `8e6eae31`; its pull request was open, with checks running when this session started, and its result was not read this session.
  - This branch is 37 commits ahead of `origin/main` before this file's commit, and is **not pushed** (`git ls-remote` shows no remote branch).
  - When the first branch merges, rebase this one on `origin/main`. `resume.mjs` matches a head that the rebase rewrites.
- **The work:** `0aade91` (`WI-AGENT-008`) commits three things:
  - the proposal `docs/evidence/WI-AGENT-008/lesson-mining-2026-12-02.md`;
  - register 248;
  - the spec's banner and open point.

  In the pass:
  - Read in full:
    - all 87 files of `docs/history/`;
    - `docs/method/lessons.md`;
    - the twelve candidates of the 2026-12-02 reconcile;
    - the two session files no reconcile covers.
  - All 41 lessons are still true. 15 need a status or text change. L-37 merges into L-20. The chaos set of L-33 to L-36 is renumbered to L-38 to L-41. Three narrow lessons move to the pages of their area.
  - 16 new lessons are proposed, L-42 to L-57.
  - The 21 candidates are each placed.

  **Nothing in `lessons.md`, the rules or the skills was changed.**
- **Gates on that head:**
  - Passed:
    - `node scripts/docs/status.mjs --banners`;
    - Prettier on the three changed files;
    - `node scripts/docs/linkcheck.mjs . <out> --fail-on-broken-links` (0 broken links; 314 unresolved backtick paths, under the 315 baseline).
  - Not run:
    - `node scripts/ci/node-gates.mjs --tests`;
    - `status.mjs --check` and `traceability.mjs --check`;
    - the secret scan.
  - **Owed before a push:** the `pre-push` skill in full. Register 248 changes the register counts that `STATUS.md` reports, so the regeneration it does before a pull request will change `STATUS.md`.
- **Waiting on the lead:**
  - The nine decisions at the top of the lesson-mining record:
    - accept the new lessons;
    - apply the amendments;
    - the renumbering (register 245);
    - the L-20 and L-37 merge;
    - the three moves to area pages;
    - the rule and skill lines (some need approval under `CLAUDE.md`);
    - register 248;
    - whether L-21's "ADRs and NFRs affected" field is adopted;
    - closing R20261202-9.
  - The pull request for `feature/security-fixes-and-reorg`: its checks and the merge method.
  - Carried over:
    - the plan draft `docs/product/plan.md` (`WI-AGENT-006` step 2);
    - `WI-ARCH-005`'s inputs;
    - the review of `WI-AGENT-009` and `WI-AGENT-007`;
    - when to copy `docs/history/` to the private archive and purge it (`WI-AGENT-008`, D7);
    - the lead's notes on the peer repositories;
    - whether to rerun the `reconcile` `pre-pr` eval case with its fixed grader.
- **Next:** the lead's decisions on the lesson-mining record. Then apply those accepted, one change per kind:
  - `lessons.md` edits and the renumbering, with register 245;
  - the rule and skill lines, each with its approval;
  - register 248's correction or acceptance.

  A reconcile of the two session files this branch adds (2026-12-03T0025Z and this one) and of `2026-12-02T2211Z` is also due. Their candidates are already placed in the record's section 5.

## Decisions

- 2026-12-02: start the lesson-mining pass now while the pull request runs, and read the two unreconciled session files directly instead of reconciling them first (the lead, at the start of this session; recorded here).

## Lessons (candidates)

- The history's strongest signal is the assistant's working habits, not the product. Statements of state written without a check are the most frequent mistake, about 20 cases across 16 sessions, and rereading before a commit caught nearly all of them (proposed `L-43`).
- Removing the currency sign does not make a dollar figure relative: the number must be converted (see Mistakes).

## Mistakes

- **Dollar figures without the sign.** The first version of the record quoted two eval totals that were dollar figures with the sign removed. The read-back of the staged diff caught it, and they were restated in relative cost (7.2 against 6.86) before the commit. Nothing was published.
- **Ledger rows not read.** Two rows of the reading ledger (`ai-usage-2026-10-31.md`, `ai-usage-2026-11-02-b.md`) were first written from the compaction summary, not the text. They were reread and the 10-31 row corrected to "no finding" before the commit.
- **Counts not checked.** Two counts in the record's first draft did not match the records:
  - the heredoc tally's range should have started at the late session of 2026-11-11;
  - six records gave percentages, not seven.

  Both were checked against the files and corrected before the commit.
- **Exit code through a pipe.** A link-check rerun was piped through `Select-Object`, which reported exit -1. It was rerun with the exit code read directly (0). This is the pattern of proposed `L-23`. No cost.
- **The link check.** It was first called without its arguments (usage error, no cost).

None needs a register item beyond 248.

## Usage

Figures copied by the lead from the Claude Code usage screen; approximate. Relative cost is the screen's cost divided by 2.00, to two decimals: a size, not a price. Wall time and plan limits are not recorded.

| | This session (`feature/lessons-and-session-tooling`) |
|---|---|
| Relative cost (screen cost ÷ 2.00) | 4.91 |
| API time | 15 min 38 s |
| Lines added / removed (the screen's count; includes documents) | 682 / 9 |
| Main model (Opus 5.5): tokens | 12.2k input, 103.0k output, 15.8M cache read, 568.0k cache write |
| Main model relative cost | 4.91 |
| Small model (Haiku 5.5) relative cost | under 0.01 (1.2k input, 15 output) |
| Requests to the main model; share of input served from the prompt cache | 85; 96% |
| Prompt cache misses | none; 1 expected rebuild (compaction or tool-result clearing) |
| Subagents | none |

Most of the session was reading: 87 history files (about 710 KB) and the other sources, before one evidence record was written. The screen's "what's contributing" panel covers the last 24 hours across sessions on this computer, not this session, so it is not recorded here. The figures were read after the session file's first commit (`514dad6`), so this update is not in them.
