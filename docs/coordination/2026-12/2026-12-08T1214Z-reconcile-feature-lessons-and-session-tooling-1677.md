---
kind: reconcile
branch: feature/lessons-and-session-tooling
head: 19dbbb9c
covers: [docs/sessions/2026-12/2026-12-03T0527Z-feature-lessons-and-session-tooling-dd96.md, docs/sessions/2026-12/2026-12-04T0351Z-feature-lessons-and-session-tooling-7bd2.md, docs/sessions/2026-12/2026-12-05T1917Z-feature-lessons-and-session-tooling-ad06.md, docs/sessions/2026-12/2026-12-08T0218Z-feature-lessons-and-session-tooling-b67f.md, docs/sessions/2026-12/2026-12-08T0357Z-feature-lessons-and-session-tooling-78ca.md]
status: applied
---

# Reconcile 2026-12-08: `feature/lessons-and-session-tooling` before its pull request

The third reconcile (`docs/method/working-cycle.md`, step 1). The lead asked for it on 2026-12-08 as the first part of getting this branch ready to push ("go ahead with step 1": the reconcile, then the `pre-push` skill). It proposes changes and makes none. The ids are `R20261208-<n>`. The tracker (GitHub Issues, `WI-AGENT-006` D1) is still not set up, so the apply is by hand, as the working cycle says.

## Read

- **The five session files, in full** (listed in `covers`). Their heads are all on this branch, not rewritten: `5481956d`, `0724a930`, `ea8a7bf9`, `1ec6b790` and `8e46b2c7`.
- **The inputs:** `node scripts/docs/reconcile.mjs` (branch form). It found the last record, `2026-12-03T0138Z-reconcile-feature-lessons-and-session-tooling-7808.md` (head `c61b4900`, now `bd9e4a63` after the rebase, matched by subject). Its front matter (`status: applied`) and its body down to its surprises section were read, for the format; its applied list was not reread (commit `cfb81740` records it).
- **Commit messages, in full:** the 25 commits from `bd9e4a63` to `19dbbb9c`.
- **The remote:** `git fetch --prune`, then `git ls-remote --heads origin`. `origin/main` is `3155baaf` (2026-12-02), and is the only remote branch. This branch is 33 ahead and 0 behind.
- **Where the sessions pointed:**
  - the banners (line 1) of `WI-AGENT-006`, `WI-AGENT-007`, `WI-AGENT-008`, `WI-AGENT-009` and `WI-ARCH-006`;
  - register 246 and 249 (headings and the 249 resolution);
  - `docs/product/backlog/current-plan.md` and `docs/product/plan.md`, searched for the hold and this branch;
  - `docs/method/working-cycle.md`, searched for candidate lessons and the roll-off;
  - `docs/` (outside `history/`) and `.claude/`, searched for the Git Bash and `sh` trap.
- **Not read:** the spec bodies beyond their banners; `lessons.md`; the evidence files the commits name. The work outside this repository that the session files mention is private and is not part of this record.

## Done

- **The 2026-12-02 reconcile applied** (0527Z): R20261203-1 to -5 (`dd5067cd`, `75ffa772`, `f68e15af`, `146a00da`, `bc1812ea`), -6 withdrawn by the lead; the applied list in `cfb81740`.
  - `reconcile.mjs` now finds records and session files by their heads on the branch's history (R20261203-2). **This reconcile is the first use since:** the branch form found the last record through a rebased head, where the 2026-12-02 run needed `--all`.
- **The lesson-mining proposal applied** (`WI-AGENT-008`, 0527Z): `lessons.md` (`4c718ef5`: 15 amendments, L-37 into L-20, L-38 to L-41 renumbered, three lessons moved to area pages, L-42 to L-57 added), register 245 and 248 resolved (`f3535fa8`), the rule and skill lines (`146a00da`), the Windows traps (`5481956d`), the banner (`7f9e052d`).
- **Search renumbered and Ready:** `WI-ARCH-006` (was `ARCH-005`), register 249 resolved (`c2a8acaa`, `b578c8dc`).
- **`WI-AGENT-007` and `WI-AGENT-009` Ready** (`c847549a`).
- **The `reconcile` `pre-pr` eval rerun** with its fixed grader: all 18 outcome checks passed on Opus 5.5 and Sonnet 5.5 (`1a726554`).
- **The gates on `1c6782e1`** (0351Z): all passed; the scripts tests under Git Bash (287 of 287). .NET, Terraform and smoke not run (paths not touched).
- **Register 246 written as architecture principle 6** in `tech-stack.md`, with `vision.md` principle 4 and the definition of ready (`8e8774ee`). 246 stays open for search's target state.
- **The lead's notes read in full and compared** (`0724a930`, `WI-AGENT-008`): nothing lost; the comparison held privately; six copy-in rows never confirmed (CI-07, CI-19, CI-20, CI-22, CI-38, CI-40).

## In progress

- **`WI-AGENT-006`:** `plan.md` and `working-cycle.md` are still Drafts; the tracker (D1) and the register's move (D2) are later.
- **`WI-AGENT-008`:** the later moves (the retired plans, the gap catalog, the register) and D7's archive and purge, with no timing decided.
- **This branch:** 33 commits ahead of `origin/main`, not pushed. Since the gates on `1c6782e1`, every commit changes documents only. The `pre-push` skill is next, on the tree that includes this record.

## Blocked

- **Nothing in this repository is blocked by a defect.** This repository's next work waits by the lead's choice (2026-12-05, 2026-12-08), not on a blocker. That is a sequence (R20261208-3).
- **Register 243** still waits on the `WI-AGENT-005` output review (unchanged).

## Decisions waiting on the lead

1. **The push and pull request for this branch.** Held since 2026-12-05. On 2026-12-08 the lead asked for the reconcile and `pre-push`; the push and the pull request remain the lead's. Written in each handoff (1917Z, 0218Z, 0357Z).
2. **The standard-practice gap assessment** (recovery, data lifecycle, rollback, bulkhead and timeouts, data migration, feature flags, the Redis test fallback): part of the review after the next iteration's baselines (0218Z). Written in 0351Z's and 1917Z's handoffs; no register item or spec.
3. **The six unconfirmed copy-in rows:** inputs to the next iteration's planning (0351Z, 1917Z); the `WI-AGENT-008` open point.
4. **`WI-AGENT-008` D7:** when `docs/history/` is copied to the archive and purged. No decision scheduled (its banner).
5. **`plan.md` acceptance** (`WI-AGENT-006` step 2; unchanged since the last reconcile).
6. **This record's proposed changes,** below.

## Surprises and mistakes

- **A session ended at its usage limit with 15 commits and no session file** (0527Z). The next session rebuilt it from the commit messages; the in-conversation detail is lost.
- **`status.mjs` committed without running it** (`75ffa772`, fixed in `f68e15af`).
- **A false gate failure from the shell, not the code** (0351Z): `node-gates --tests` under PowerShell fails 8 pipeline-structure tests because `sh` is not on PATH there. The handoffs now say "from Git Bash", but no rule or skill says it (searched `docs/` and `.claude/`). See R20261208-5.
- **Heredocs refused by the guard hook twice** (0351Z, 0357Z), and fixtures broken by `printf` in a scratch folder (0218Z). L-24 covers all three; the hook held each time it applied.
- **Statements without the check that makes them true:**
  - the 246 diagnosis (0351Z), corrected by the lead;
  - a file count stated early (0351Z);
  - a fact about `apps/mobile-customer` carried from old notes (0218Z);
  - a heading count read as a range of ids, published in three descriptions outside this repository and corrected the same day (0357Z; L-54).
- **Plans that skipped what was already persisted** (1917Z): a full reread proposed where earlier reads existed; a temporary subscription limit proposed as a design constraint, against principle 6.
- **A resume that could not find where private work continued** (0218Z): fixed in the private notes.
- **A dependency found on this branch** (0357Z): work outside this repository cites lessons L-43 to L-57, which exist only here. `origin/main` has L-01 to L-37 (with L-33 to L-36 twice). See R20261208-4.

## Candidate lessons

From the five session files, not yet placed. Several extend existing lessons, named beside them.

1. A session near its usage limit writes its session file before the last of its work (0527Z).
2. `node-gates` from PowerShell gives a false failure; run it from Git Bash, or make the check say why (0351Z).
3. Before a coverage check, look for an earlier pass (0351Z).
4. Say defaults out loud: collaborators do not share the defaults one takes for granted (0351Z, the lead).
5. Write the assumptions down as a numbered list for confirmation before proposing deep work (1917Z; L-53, L-57).
6. Memory-only context keeps turning up; a `session-close` check that each changed memory note has a file copy (1917Z; L-45).
7. A fact about this repository that a recommendation rests on is checked in the repository first (0218Z; L-43).
8. A "nothing found" scan proves nothing until a positive control shows it finds what it should (0218Z; L-47).
9. A resume pointer names exactly where private work continues, even when the public record must not; a `session-close` check (0218Z).
10. A citation into another repository is only as public as that repository's default branch; a check for a publish step (0357Z; L-56).
11. For an API's facts, ask the API (introspection), not a page about it (0357Z; L-43).

## Proposed changes

| Id | Kind | Change | Why (source) |
|---|---|---|---|
| R20261208-1 | status | Bring `WI-AGENT-006`'s banner up to date: its "next: the D7 options, nothing moved yet" predates D7's decision and move, the regeneration at the apply step (`75ffa772`), `reconcile.mjs`'s branch scope (`dd5067cd`) and register 246's principle (`8e8774ee`). State what is next. Banner check after. | The banner, against 0527Z and 0351Z |
| R20261208-2 | status | `WI-AGENT-008`'s banner and open points: say, in the public wording agreed on 2026-12-03, that the plan for the peer repositories continues in the next iteration's planning, held privately, and that the six unconfirmed copy-in rows are inputs to it. | 0351Z, 1917Z; the banner says neither |
| R20261208-3 | plan impact | Record in `current-plan.md` (or `plan.md`, at grooming) the lead's order: upkeep only here until the next iteration's planning guides this repository's work (2026-12-05); this repository's review against the new plan after the next iteration's baselines (2026-12-08); and, when scheduled, a public write-up of the lessons, a retrospective of the September 2026 plan, and the gaps (2026-12-05). | 1917Z and 0218Z decisions; `current-plan.md` mentions none |
| R20261208-4 | plan impact | Sequence: this branch merges before any outside work that cites its lessons is published. The pull request description says so in public words (the lessons L-38 to L-57 reach `main`; the duplicate L-33 to L-36 headings go). | 0357Z |
| R20261208-5 | new register item | `node-gates --tests` under PowerShell: 8 pipeline-structure tests fail because `sh` is not on PATH. Options: the tests (or `node-gates`) check for `sh` and fail with a plain message; or the `pre-push` skill says "from Git Bash". A skill line needs the lead's approval. | 0351Z, repeated in four handoffs |
| R20261208-6 | plan impact | Place the eleven candidate lessons above in a lesson-mining pass, the method of `WI-AGENT-008` requirement 2, when the lead schedules it; most extend L-43, L-45, L-47, L-53, L-56 or L-57. | All five session files |
| R20261208-7 | new issue | `session-close` gains two checks, for the lead's approval (a skill change): each memory note changed this session has a file copy (candidate 6); when work continues outside the repository, a private pointer names exactly where (candidate 9). And one guidance line: near the usage limit, write the session file first (candidate 1). | 0527Z, 1917Z, 0218Z |
| R20261208-8 | roll-off | Step 3, after this record is applied: move the five session files it covers to `docs/history/sessions/2026-12/` (`reconcile.mjs --roll-off --apply`). | `working-cycle.md` step 3 |

## Applied

2026-12-08: the lead approved R20261208-1, -2 and -8 ("do 1, 2, and 8 and get ready to push"), after the recommendation to leave the rest for grooming. The tracker is not set up yet, so they were applied by hand.

| Id | Result |
|---|---|
| R20261208-1 | Applied: `WI-AGENT-006`'s banner (`0784d970`) |
| R20261208-2 | Applied: `WI-AGENT-008`'s banner and its first open point (`699e5b80`) |
| R20261208-3 | Not applied: for grooming |
| R20261208-4 | Not applied: wording for the pull request description, which the lead writes |
| R20261208-5 | Not applied: for grooming |
| R20261208-6 | Not applied: for grooming |
| R20261208-7 | Not applied: for grooming (a skill change, the lead's approval) |
| R20261208-8 | Applied after this list: the roll-off of the five session files, in its own commit |

`STATUS.md` and `TRACEABILITY.md` are regenerated with this list (step 2). R20261208-3 and -5 to -7 stay in this record for the next grooming; the roll-off moves the session files, not this record.
