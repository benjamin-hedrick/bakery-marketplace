---
model: Opus 5.5
branch: feature/lessons-and-session-tooling
head: 8e46b2c7
pushed: false
work_items: []
register: []
relative_cost: 3.77
api_minutes: 18
lines_added: 2246
lines_removed: 160
---

# Session 2026-12-08T0357Z: the next iteration's first drafts, made privately; this repository's push still held

## Handoff

- **Branch:** `feature/lessons-and-session-tooling` at `8e46b2c7`, 31 commits ahead of `origin/main`.
  - Not pushed: `git ls-remote --heads origin` shows no remote branch.
  - **This session made no commit to this repository** apart from this file.
  - The working tree was clean before this file.
- **What the session did:** work for the next iteration went on privately, as agreed on 2026-12-03. The lead chose three items that needed no decision from them, and each now waits as a draft for the lead's review. Their records are outside this repository.
- **What it means for this repository: a new reason to push this branch.**
  - This branch holds lessons L-38 to L-57. `origin/main` has L-01 to L-37. Its `lessons.md` has 41 headings because L-33 to L-36 appear twice; this branch has each lesson once.
  - Material being prepared privately now cites lessons from L-43 to L-57 by id.
  - **This branch must be merged before that material is published,** or its citations point at nothing.
- **Gates on that head:**
  - none were run this session;
  - the last gates ran on `1c6782e1` (all passed; the scripts tests under Git Bash);
  - every commit since then changes documents only.
  - **Owed before a push:**
    1. the `pre-push` skill in full on the final tree: `node scripts/ci/node-gates.mjs --tests` from Git Bash, not PowerShell;
    2. `status.mjs --check`;
    3. `traceability.mjs --check`;
    4. the secret scan.
  - **A reconcile before the pull request:** five session files on this branch are not covered by a reconcile record: `2026-12-03T0527Z`, `2026-12-04T0351Z`, `2026-12-05T1917Z`, `2026-12-08T0218Z` and this one.
- **Waiting on the lead:**
  - **The push and pull request for this branch:** still held (2026-12-05). The dependency above is a reason to schedule it before anything from the next iteration is published.
  - The review of the private drafts. The decisions they need are recorded with them.
  - **Unchanged:**
    - the standard-practice gap assessment, part of the review after the next iteration's baselines;
    - the six unconfirmed copy-in rows (CI-07, CI-19, CI-20, CI-22, CI-38, CI-40);
    - `WI-AGENT-008` D7's archive-and-purge timing.
- **Next:**
  - The private work continues, and its next steps are recorded with it.
  - **In this repository:** nothing new starts until the lead schedules it. The Ready items (`WI-ARCH-006`, `WI-AGENT-007`, `WI-AGENT-009`) wait.
  - **When the lead schedules the push:** reconcile, then `pre-push`, then report passed, failed and not run separately.

## Decisions

- **2026-12-08:** the lead chose which of the next iteration's items to start. They are recorded privately, as agreed on 2026-12-03.
- **No decision about this repository was made.** The push stays held.

## Lessons (candidates)

- **A citation into another repository is only as public as that repository's default branch.**
  - Work outside this repository cited lessons by id.
  - A check of `origin/main` showed that the lessons from L-38 on exist only on this unpushed branch.
  - So a cross-repository citation needs a check that its target is on the default branch, not only in a local clone. A candidate check for a publish step.
  - Related: L-56 (an absence is a claim; check the view the tool had), here the other way round: a presence seen locally is not a presence on the remote.
- **For an API's facts, ask the API.**
  - A delegated read of the GitHub GraphQL reference returned nothing usable: the reference is split over very large pages.
  - Two introspection queries answered both questions at once (an edit revision's fields, and that no mutation deletes one).
  - One read of a public issue with five edits showed that a revision holds its full text.
  - Related: L-43.

## Mistakes

- **A heredoc for a commit message, refused by the guard hook.**
  - The guard caught it at once; it cost one call. I rewrote the message to a file and used `git commit -F`.
  - Lesson L-24 already covers this, and the hook held.
- **Three wrong statements in my own drafts, each caught on rereading against the source before they were committed.** All were in private work:
  - a lesson cited for a gap it does not describe;
  - a rule stated as the lead's decision when the lead had decided a different option;
  - a platform rule stated more broadly than its documentation says.

  The reread against the sources is what caught them. L-43 is the control, and it held.
- **A wrong statement about this repository's `main`, published in three pull request descriptions.**
  - I counted `## L-` headings on `origin/main` (41) and took that as "the first 41 lessons".
  - From that I wrote that lessons L-43 onwards *and register item 246* exist only on this branch.
  - The truth:
    - `main` has L-01 to L-37, with L-33 to L-36 duplicated;
    - item 246 is on `main`.
  - Rechecking the figure for this file caught it. The descriptions and the private record were corrected the same day.
  - It cost a correction pass. The first wording stays in the descriptions' edit history; it is wrong, not private.
  - The cause: a count used as a range, without reading the ids. L-54 is the control: an identifier comes from a reading.
- **A new script would have reported an unexpected error as "findings".**
  - Its exit code for an unexpected failure was 1 ("found something") instead of 2 ("could not run").
  - I fixed it before the first run and added a test for each "could not run" case.

None needs a register item: each is fixed, and none left anything in this repository to change.

## Usage

The lead copied these figures from the Claude Code usage screen; they are approximate.
- **Relative cost** is the screen's cost divided by 2.00, to two decimals. It is a size, not a price.
- **Wall time and plan limits** are not recorded.

| | This session (`feature/lessons-and-session-tooling`) |
|---|---|
| Relative cost (screen cost ÷ 2.00) | 3.77 |
| API time | 17 min 44 s |
| Lines added / removed | 2246 / 160. This is the screen's count: private documents and scripts for the next iteration, since no code changed in this repository. |
| Main model (Opus 5.5): tokens | 1.7k input, 112.5k output, 16.9M cache read, 233.2k cache write |
| Main model relative cost | 3.76 |
| Small model (Haiku 5.5): relative cost | 0.02 (116.8k input, 14.6k output, 136.7k cache read, 97.6k cache write) |
| Requests to the main model; share of input served from the prompt cache | 97; 99% |
| Prompt cache misses | none |
| Subagents | `web-fetch`, three runs, to read GitHub documentation; 1% of usage on the screen's panel (a 24-hour figure, below) |

**Not recorded here:** the rest of the screen's "what's contributing" panel. It covers the last 24 hours across all sessions on this computer, not this session alone.
