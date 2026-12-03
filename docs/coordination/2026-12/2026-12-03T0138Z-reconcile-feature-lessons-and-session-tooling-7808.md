---
kind: reconcile
branch: all
head: c61b4900
covers: [docs/sessions/2026-12/2026-12-02T2211Z-feature-security-fixes-and-reorg-f8d4.md, docs/sessions/2026-12/2026-12-03T0025Z-feature-lessons-and-session-tooling-8ca3.md, docs/sessions/2026-12/2026-12-03T0109Z-feature-lessons-and-session-tooling-1d5c.md]
status: applied
---

# Reconcile 2026-12-02: `feature/security-fixes-and-reorg` and the stacked `feature/lessons-and-session-tooling`

The second reconcile (`docs/method/working-cycle.md`, step 1), written on `feature/lessons-and-session-tooling`. It proposes changes and makes none. The ids are `R20261203-<n>`, from the record's UTC date, because the first reconcile already used `R20261202-1` to `-9`; the local date is 2026-12-02. The tracker (GitHub Issues) is not set up yet, so the grooming decides where each proposed issue goes.

`branch: all`: the record covers session files from two branches. It was made with `node scripts/docs/reconcile.mjs --all`, because the branch-only form misses both the last record and the parent branch's session file (R20261203-2).

## Read

- **The three session files, in full** (listed in `covers`). Their heads are all on this branch, not rewritten: `15676a5`, `333d09f` and `0aade91`.
- **The last reconcile record, in full:** `docs/coordination/2026-12/2026-12-02T2018Z-reconcile-all-8ea8.md` (head `125b470e`, applied).
- **Commit messages, in full:** the 39 commits from `1e1d4780` (`origin/main`) to `c61b4900`. That includes the 16 from before the last reconcile's head, because that record did not read this branch's commits ("no session file covers it yet").
- **Where the sessions pointed:**
  - in the lesson-mining proposal `docs/evidence/WI-AGENT-008/lesson-mining-2026-12-02.md`: its summary, "What the lead decides", section 5 (the candidates placed) and section 6;
  - register 244 to 248;
  - the banners of `WI-AGENT-003`, `-006` to `-010`, `WI-ARCH-005` and `plan.md`;
  - `WI-AGENT-008`'s open points, and `WI-AGENT-006`'s D3 lines;
  - in `docs/evidence/WI-AGENT-006/skill-evals-2026-12-02.md`: the grader note and the "Rerunning" heading;
  - `docs/method/working-cycle.md`, searched for regeneration;
  - `scripts/docs/reconcile.mjs`, lines 60 to 140.
- **The remote:** `git fetch --prune`, then `git ls-remote --tags origin`.
  - `origin/main` is still `1e1d4780`.
  - `origin/feature/security-fixes-and-reorg` is at `8e6eae31`, so its pull request is not merged.
  - The tags `r1` (`a79531c2`) and `r2` (`1e1d4780`) are on the remote.
  - The pull request's checks were not read: `gh` is not signed in.
- **Not read:**
  - the bodies of the specs beyond their banners and the open points named above;
  - the lesson-mining proposal's sections 1 to 4 and 7. They are the proposal itself, for the lead to review, not inputs to this record.

## Done

- **Security** (2211Z):
  - `WI-SEC-004`: the audit advisories fixed with `npm audit fix`, lockfiles only (`53f036a1`, register 162).
  - `WI-SEC-007`: the Node runtime images take Debian's security updates, and the images are bumped (`c5f6e4cd`, register 240).
  - The pipeline's image-scan job checks both. Its result was not read.
- **The planning and tracking reorganization** (`WI-AGENT-006`, 2211Z and 0025Z):
  - D1 to D7 answered.
  - D3 built: the tables are regenerated before a pull request, and `status.mjs --banners` replaces the table checks in `node-gates`.
  - `plan.md` drafted, and the lead's first answers to it recorded.
  - `vision.md` rewritten high level.
  - `working-cycle.md` drafted, with the roll-off built (`reconcile.mjs --roll-off`).
  - The tag rule amended (`333d09f7`): the lead pushes a release tag, or says the assistant may.
- **The first reconcile:** all nine changes applied (`a8b0a30d` to `3d24c2b6`), and the first roll-off made (`464ba521`).
- **Releases:** `r1` and `r2` made as annotated tags and pushed with the lead's approval (`8e6eae31`); seen on the remote today.
- **`feature/security-fixes-and-reorg` pushed** at `8e6eae31`, after the `pre-push` gates (0025Z). The lead opened its pull request.
- **`WI-AGENT-008`:**
  - the inventory (requirements 1 and 4, a first pass);
  - the peers' overlap (requirement 3);
  - D7 decided, and `docs/history/` organized by kind (82 files moved, no link broken);
  - the lesson-mining pass, requirement 2, as a proposal (`0aade914`).
- **`WI-AGENT-003`:** a head that a rebase rewrote is now matched by its subject (`a3ab520d`, with a test). The open point is resolved.
- **`WI-AGENT-006`:** the baseline evals of `reconcile` (both arms) and `pre-push` (with the skill), on both models, within the ceiling (`375e8a60`).
- **`WI-AGENT-004`:** set Done (R20261202-1).
- **New items:**
  - specs proposed: `WI-AGENT-007`, `WI-AGENT-009` and `WI-ARCH-005`; `WI-AGENT-010` is Ready;
  - register items 244, 245, 246 and 248 opened; 247 accepted.

## In progress

- **`WI-AGENT-006`:**
  - `plan.md` is still a Draft, for the lead's review. The plans it replaces are retired only after it is accepted.
  - `working-cycle.md` is still a Draft.
  - The register's move to a second repository (D2) and GitHub Issues are later.
- **`WI-AGENT-008`:**
  - the lead's decisions on the lesson-mining proposal;
  - then the later moves: the retired plans, the gap catalog, the register;
  - the copy to the private archive, and the purge here.
- **`WI-AGENT-003`:** steps 2 to 4 (the fresh resume on another model, the `session-close` eval cases, the cost view).
- **`WI-AGENT-005`:** step 5, the review of the run outputs, now in M6 (R20261202-8).
- **This branch:**
  - 39 commits ahead of `origin/main`, not pushed;
  - stacked on the open pull request, so it is rebased on `origin/main` after that merges;
  - the `pre-push` skill is owed in full before its push.
  - `STATUS.md` will change at the regeneration: register 248 changes the register counts.

## Blocked

- **Register 243** still waits on the `WI-AGENT-005` output review (unchanged since the last reconcile).
- **This branch's push and pull request** come after the first pull request merges. That is a sequence, not a defect.

## Decisions waiting on the lead

1. **The lesson-mining proposal:** its nine decisions. They are written in "What the lead decides" in `docs/evidence/WI-AGENT-008/lesson-mining-2026-12-02.md`, with `WI-AGENT-008`'s banner and open points:
   - the new lessons;
   - the amendments;
   - the renumbering (register 245);
   - the L-20 and L-37 merge;
   - the three moves to area pages;
   - the rule and skill lines (some need approval under `CLAUDE.md`);
   - register 248;
   - L-21's field;
   - closing R20261202-9.
2. **The pull request for `feature/security-fixes-and-reorg`:** its checks, and the merge method. A merge commit keeps the ids; a rebase merge rewrites them, and `resume.mjs` now copes with that. Written in 0025Z's handoff.
3. **`plan.md`:** acceptance (`WI-AGENT-006` step 2, the plan's open points).
4. **`WI-ARCH-005`:** its inputs, target scale and budget (its spec; register 246).
5. **`WI-AGENT-007` and `WI-AGENT-009`:** review (both Proposed).
6. **When `docs/history/` is copied to the private archive and purged here** (`WI-AGENT-008`, D7).
7. **The lead's notes on the peer repositories** (`WI-AGENT-008`'s open point).
8. **Whether to rerun the `reconcile` `pre-pr` eval case with its fixed grader**, with the skill only, about 0.4 relative for both models. The eval's own figures would then replace the regraded ones (`docs/evidence/WI-AGENT-006/skill-evals-2026-12-02.md`).

Settled by the later sessions; nothing to decide:

- 2211Z's waiting items: the eval model and cost (Sonnet 5.5 and Opus 5.5, ceiling 2.50 each), the tags (pushed) and `WI-AGENT-003`'s open point (resolved).

## Surprises and mistakes

- **The branch-only form of `reconcile.mjs` misses work on a stacked branch.** On this branch it reported "Last reconcile record: none" and 39 commits since `origin/main`. In fact:
  - the last record (`branch: all`) is on this branch's history, and the branch-only form skips any record not named for the current branch (`reconcile.mjs` line 120);
  - it also left out `2026-12-02T2211Z`, whose `branch` is the parent branch, though its head `15676a5` is on this branch.

  `--all` gives the right inputs: three session files and 23 commits since `125b470e`. See R20261203-2.
- **Regeneration "at a reconcile" is not done by the reconcile.** Three places say `STATUS.md` and `TRACEABILITY.md` are regenerated "before each pull request and at a reconcile": the docs rule (`.claude/rules/docs.md`), `72b65319` and `WI-AGENT-006`'s D3 line. But the `reconcile` skill changes nothing but the record, and neither reconcile regenerated them. See R20261203-3.
- **Statements of state written without a check, again, in all three sessions.** Each was caught before a commit:
  - D7 sizes overstated (2211Z);
  - "elsewhere" in the eval record (0025Z);
  - two ledger rows written from a compaction summary, and two counts (0109Z).

  The lesson-mining pass found this the most frequent mistake in the history (proposed `L-43`).
- **A handoff named an artifact that did not exist:** 2211Z listed "pushing the tags" as waiting, but the tags had never been made. The next session caught it.
- **Shell habits:**
  - A heredoc commit message, refused by the guard hook (0025Z, L-24).
  - A stray redirection, stopped by Claude Code's removal check (0025Z).
  - Eval commands sent through Git Bash, which rewrote the path, and `--tag` used as a run label (0025Z, no cost).
  - An exit code read through a pipe (0109Z).

  `WI-AGENT-010` (Ready) covers the multi-line inline scripts and here-strings; the rest are placed in the lesson-mining proposal's section 4.
- **Lost edits:** a `git stash` round trip lost the edits inside 82 renamed files (2211Z). The baseline comparison caught it, and the move was redone on a clean tree.
- **Dollar figures with the sign removed** in a draft (0109Z), restated in relative cost before the commit. Register 248 records the files that still give dollars.
- **The first eval grader was wrong for the cost of a full run:** an `llm` grader on a file failed all 12 `pre-pr` runs. Regraded from the traces, and the grader fixed (`375e8a60`).

## Candidate lessons

The candidates of 2211Z and 0025Z, and the first of 0109Z (`L-43`), are already placed in the lesson-mining proposal's section 5. They go to the lead with that proposal, not again here.

One is not placed, because it was written after the proposal:

1. Removing the currency sign does not make a dollar figure relative; the number must be converted (0109Z). See R20261203-1.

From this reconcile:

2. A tool that scopes its input to "this branch" must count a branch stacked on another: the records and session files in the branch's history, not only those named for it.

## Proposed changes

| Id | Kind | Change | Why (source) |
|---|---|---|---|
| R20261203-1 | plan impact (lessons review) | Place 0109Z's unplaced candidate (a dollar figure without its sign is not relative) with the lesson-mining decisions. Recommended: one line in the `session-close` skill's relative-cost paragraph, beside the divide by 2.00, not a lesson of its own. Decided with that proposal's item 6. | 0109Z Lessons and Mistakes; lesson-mining section 5 predates it |
| R20261203-2 | new issue (`WI-AGENT-006`, the reconcile tool) | `reconcile.mjs` without `--all`: take the last record whose head is on the current branch's history (an `all` record included), and the session files whose head is on that history, whatever their `branch` field. Add a test of a stacked branch. Until then, the skill says to use `--all` on a stacked branch. | Surprise above; `reconcile.mjs` lines 64 to 67 and 117 to 120 |
| R20261203-3 | fix (drift) | Decide where the regeneration "at a reconcile" happens, then make the three texts agree: the docs rule, D3's line in `WI-AGENT-006`, and the `reconcile` skill or `working-cycle.md`. Recommended: in step 2 (apply), not step 1, which stays read-only, so the docs rule and D3 say "at a reconcile's apply step". D3's line gets a dated note, not a rewrite. | Surprise above; `.claude/rules/docs.md`, `72b65319` |
| R20261203-4 | status | `WI-AGENT-008`'s open point on the candidate lessons: when the lead decides the proposal's items 1 to 6, close it together with R20261202-9 and R20261203-1. | `WI-AGENT-008` open points; lesson-mining item 9 |
| R20261203-5 | roll-off (step 3, after apply) | Once this record is applied, roll the three session files off to `docs/history/sessions/2026-12/` (`reconcile.mjs --roll-off --apply`). `2211Z` also exists on the pull request's branch; moving it on this branch is fine, as long as the pull request merges first and this branch is rebased after it. | `working-cycle.md` step 3 |
| R20261203-6 | plan impact (grooming) | Record in `plan.md` or the working cycle the order now in force: merge the first pull request; rebase this branch; run `pre-push` in full (with the regeneration); then push. | 0025Z and 0109Z handoffs |

## Applied

2026-12-02: the lead approved R20261203-1 to -5 "as you proposed". The tracker is not set up yet, so they were applied by hand.

**After this record was written**, the pull request for `feature/security-fixes-and-reorg` merged by rebase, so `8e6eae31` is now `3155baaf` on `main`. This branch was rebased onto `origin/main`, which rewrote the ids this record names. Matched by subject:

| Id in this record | Now |
|---|---|
| head `c61b4900` | `bd9e4a63` |
| `0aade91` (0109Z's head) | `625fb40c` |
| `333d09f` (0025Z's head) | `a8e5cc74` |
| `15676a5` (2211Z's head) | `3811f306`, on `main` |
| `a3ab520d` | `a782f30e` |
| `375e8a60` | `fbb5e47e` |

| Id | Where |
|---|---|
| R20261203-1 | The `session-close` skill: divide every cost figure; a dollar figure without its sign is not relative. Also a case in lesson L-54. |
| R20261203-2 | `reconcile.mjs` (`dd5067cd`). For one branch it counts the records and session files whose head is on the branch's history, and matches a head a rebase rewrote by its subject. It has two tests, one of them a stacked branch in a throwaway repository. It now finds this record after the rebase. |
| R20261203-3 | "At a reconcile's apply step" in the docs rule, `working-cycle.md`, the reconcile skill, the lifecycles, the scripts index and both generators' header text, with a dated note on D3 (`75ffa772`). That commit broke `status.mjs` (an unescaped apostrophe), and `f68e15af` fixed it. `STATUS.md` and `TRACEABILITY.md` are regenerated in this apply. |
| R20261203-4 | `WI-AGENT-008`'s candidate-lessons open point closed, with R20261202-9 (`7f9e052d`), once the lead approved the lesson-mining proposal as written. |
| R20261203-5 | The three session files roll off to `docs/history/sessions/2026-12/` in the commit after this one. |
| R20261203-6 | **Withdrawn** (the lead, 2026-12-02): the first pull request has merged, and no pull request is scheduled for this branch yet, so the order it would have recorded does not apply now. |

**The lead's other decisions the same day,** applied as well:

- the lesson-mining proposal, as written (`4c718ef5`, `146a00da`, `f3535fa8`; registers 245 and 248 resolved);
- `WI-ARCH-005` Ready with its scale and cost inputs (`c2a8acaa`, register 246 updated);
- `WI-AGENT-007` and `WI-AGENT-009` Ready (`c847549a`);
- `WI-AGENT-008`'s notes and archive points (`7f9e052d`).

**Found while applying:** `ARCH-005` names two items (register 249, `c2a8acaa`).
