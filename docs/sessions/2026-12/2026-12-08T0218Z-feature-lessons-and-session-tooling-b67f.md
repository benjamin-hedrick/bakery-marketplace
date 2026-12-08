---
model: Opus 5.5
branch: feature/lessons-and-session-tooling
head: 1ec6b790
pushed: false
work_items: []
register: []
relative_cost: 5.35
api_minutes: 24
lines_added: 1743
lines_removed: 99
---

# Session 2026-12-08T0218Z: planning for the next iteration, with this repository's work still held

## Handoff

- **Branch:** `feature/lessons-and-session-tooling` at `1ec6b790`, 29 commits ahead of `origin/main`.
  - Not pushed: `git ls-remote` shows no remote branch.
  - **No commit was made to this repository this session** apart from this file.
  - The working tree was clean before this file.
- **What the session did:** the planning for the next iteration went on, in rounds with the lead, and moved from planning into setting up. As agreed on 2026-12-03, it continues privately, and its records are outside this repository.
- **What it means for this repository:**
  - **Unchanged:** only upkeep until the lead schedules this repository's work.
  - **New (the lead, this session):** this repository's review against the new plan comes after the next iteration's baselines are created and analysed. Its two purposes:
    - to see how well the plan covers this repository's gaps;
    - to keep public progress going here.
- **Gates on that head:**
  - none were run this session;
  - the last gates ran on `1c6782e1` (all passed; the scripts tests under Git Bash);
  - every commit since then changes documents only.
  - **Owed before a push:**
    1. the `pre-push` skill in full on the final tree: `node scripts/ci/node-gates.mjs --tests` from Git Bash, not PowerShell;
    2. `status.mjs --check`;
    3. `traceability.mjs --check`;
    4. the secret scan.
  - **A reconcile before the pull request:** four session files on this branch are not covered by a reconcile record: `2026-12-03T0527Z`, `2026-12-04T0351Z`, `2026-12-05T1917Z` and this one.
- **Waiting on the lead:**
  - **The push and pull request for this branch:** still held (2026-12-05). It is the first ready piece of public progress whenever the lead schedules it.
  - **The rest stays as before:**
    - the standard-practice gap assessment, now part of the review above;
    - the six unconfirmed copy-in rows (CI-07, CI-19, CI-20, CI-22, CI-38, CI-40);
    - `WI-AGENT-008` D7's archive-and-purge timing.
- **Next:**
  - The private planning continues. Its next steps are recorded with it.
  - **In this repository:** nothing new starts until the lead schedules it. The Ready items (`WI-ARCH-006`, `WI-AGENT-007`, `WI-AGENT-009`) wait.
  - **When the lead schedules the push:** reconcile, then `pre-push`, then report passed, failed and not run separately.

## Decisions

- **2026-12-08:** this repository's review against the new plan, and its true-up, comes after the next iteration's baselines are created and analysed. It covers gap coverage and public progress here. Recorded in this file; no spec changed.
- **2026-12-08:** the push of `feature/lessons-and-session-tooling` stays held.
- Decisions about the next iteration itself are recorded privately, as agreed on 2026-12-03.

## Lessons (candidates)

- **A fact about this repository that a recommendation rests on is checked in the repository first.** A recommendation this session rested on a wrong fact about `apps/mobile-customer`, carried from an earlier session's notes. One read of the app's `package.json` corrected it. Related: L-43 (a claim needs the check that makes it true).
- **A "nothing found" scan proves nothing until a positive control shows it finds what it should.** A new content scan passed on its real targets. It was trusted only after a throwaway repository with planted content showed every planted item found, including one that existed only in the history. Related: L-47 (a check shows that it observed its subject).
- **A resume pointer must name where private work continues, even when the public record must not.** The session file said only that the planning "continues privately", which was right. But the assistant's private notes named the parent folder, not the planning itself, so the session could not find it until the lead pointed to the previous conversation. Fixed this session in the private notes. A candidate check for `session-close`: when work continues outside the repository, confirm that a private pointer names exactly where.

## Mistakes

- **I did not find where the private planning continued.**
  - I started the resume without knowing where the planning was.
  - The lead had to point me to the previous conversation's history. It cost a turn, and it troubled the lead.
  - The private pointer is fixed; the third lesson above is the candidate control.
- **A recommendation built on a wrong fact.**
  - I recommended a mobile approach that rested on "the existing Android app is native Kotlin", carried from an earlier session's notes. The app is React Native with Expo (`apps/mobile-customer`).
  - I found it while checking that fact, before the recommendation was recorded, and corrected the earlier notes.
  - It cost one turn of the lead's reading. The first lesson above is the control.
- **Broken test fixtures in a first positive control.**
  - I wrote the fixtures with `printf`, which turned `\b` in the patterns into backspace characters and broke a Windows path. The first run therefore tested the wrong data.
  - The output showed it: the planted items were not found.
  - I rewrote the fixtures with the Write tool and reran.
  - Lesson L-24 already says to write files with Write, not shell redirection; this was the same mistake in a scratch folder.

None of these needs a register item: each is fixed, and none left anything in this repository to change.

## Usage

The lead copied these figures from the Claude Code usage screen; they are approximate.
- **Relative cost** is the screen's cost divided by 2.00, to two decimals. It is a size, not a price.
- **Wall time and plan limits** are not recorded.

| | This session (`feature/lessons-and-session-tooling`) |
|---|---|
| Relative cost (screen cost ÷ 2.00) | 5.35 |
| API time | 24 min 13 s |
| Lines added / removed (the screen's count: documents, private files and the next iteration's setup, since no code changed in this repository) | 1743 / 99 |
| Main model (Opus 5.5): tokens | 7.3k input, 152.7k output, 25.8M cache read, 293.0k cache write |
| Main model relative cost | 5.30 |
| Small model (Haiku 5.5) relative cost | 0.05 (139.2k input, 8.1k output, 9 web searches) |
| Requests to the main model; share of input served from the prompt cache | 109; 99% |
| Prompt cache misses | none |
| Subagents | none used |

**Not recorded here:** the screen's "what's contributing" panel. It covers the last 24 hours across all sessions on this computer, not this session alone.
