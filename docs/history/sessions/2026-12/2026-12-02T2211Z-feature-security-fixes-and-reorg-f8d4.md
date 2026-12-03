---
model: Opus 5.5
branch: feature/security-fixes-and-reorg
head: 15676a5
pushed: false
work_items: [WI-SEC-004, WI-SEC-007, WI-AGENT-003, WI-AGENT-004, WI-AGENT-005, WI-AGENT-006, WI-AGENT-007, WI-AGENT-008, WI-AGENT-009, WI-AGENT-010, WI-ARCH-005, WI-OBS-001]
register: [162, 201, 240, 244, 245, 246, 247]
relative_cost: 10.28
api_minutes: 42
lines_added: 1701
lines_removed: 169
---

# Session 2026-12-02T2211Z: security fixes, the planning and tracking reorganization, the first reconcile and the history move

## Handoff

- **Branch:** `feature/security-fixes-and-reorg` at `15676a5`, 27 commits ahead of `origin/main` (which is at `1e1d4780`); **not pushed** (the branch is not on the remote). Working tree clean.
- **Gates on that head:** run on the tree committed as `15676a5`: `node scripts/ci/node-gates.mjs --tests` passed (all 28 steps); `node scripts/docs/status.mjs --banners` passed; the link check found no broken link (the count of unresolved backtick paths is at its 315 baseline); `node scripts/docs/reconcile.mjs --all` reports no uncovered session file; `node scripts/docs/resume.mjs --list` finds the rolled-off sessions in `docs/history/sessions/`. **Not run:** the secret scan, the STATUS/TRACEABILITY regeneration, the .NET and app gates the `pre-push` skill would choose, the two new `reconcile` eval cases and the `pre-push` evals after its edit. **Owed before a push:** the `pre-push` skill in full. It regenerates `STATUS.md` and `TRACEABILITY.md` (`STATUS.md` was touched by the path rewrite; the usage records left `docs/evidence/`, so TRACEABILITY will stop listing them as evidence).
- **Waiting on the lead:**
  - Review and acceptance of the plan draft `docs/product/plan.md` (`WI-AGENT-006` step 2; its open points). The retired plans move to `docs/history/` after it is accepted.
  - `WI-ARCH-005` (Proposed): the inputs, target scale and budget, before the search design starts.
  - `WI-AGENT-009` and `WI-AGENT-007` (both Proposed): review.
  - Which model and cost to use for running the `reconcile` evals (`.claude/skills/reconcile/evals/`) and the `pre-push` evals.
  - Pushing the tags `r1` (`a79531c2`) and `r2` (`1e1d4780`) (`docs/method/working-cycle.md`, release checklist).
  - When to copy `docs/history/` to the private archive repository and purge it here (`WI-AGENT-008`, D7).
  - The lead's notes on the peer repositories (`WI-AGENT-008` open point).
  - `WI-AGENT-003`'s open point on a session's head after a rebase merge (a fix is recommended there).
  - The push and the pull request for this branch.
- **Next:** `WI-AGENT-008` requirement 2, the lesson-mining pass. Read `docs/history/` in full, then `docs/method/lessons.md` and the twelve candidate lessons in `docs/coordination/2026-12/2026-12-02T2018Z-reconcile-all-8ea8.md`, and list which lessons are still in force and where each distilled lesson belongs. Or, if the lead asks to push first: the `pre-push` skill.

## Decisions

All 2026-12-02, by the lead:

- **Security:** the audit advisories after the `feature/agent-method` merge are fixed with `npm audit fix`, lockfiles only (`WI-SEC-004`, register 162). The Node runtime images take Debian's security updates when built (`WI-SEC-007`, register 240).
- **Analysis packets:** the single iterative reads of packet v1 beat the batched reads of v2. Packet v3, and the same question for `CLAUDE.md`, go to `WI-AGENT-007` (`WI-AGENT-005`).
- **`WI-AGENT-006` D1 to D7** (answers recorded in the spec):
  - GitHub Issues later.
  - The register moves to a second repository with its numbers kept resolvable.
  - D3, the middle option: STATUS and TRACEABILITY are regenerated before each pull request and at a reconcile.
  - The plan is drafted first.
  - Retroactive releases R1 and R2, ending in git tags.
  - The working cycle as separate steps.
  - D7: the destination compared before choosing.
- **The plan draft:** R2 is complete at `1e1d4780`. R3 is M6 and M7. The admin's screens are deferred. `vision.md` is high level only, now rewritten. Search goes to `WI-ARCH-005` first; sizing goes to `WI-AGENT-009` (`docs/product/plan.md`).
- **D6, the working cycle** (`docs/method/working-cycle.md`):
  - A reconcile before a pull request is expected, not required.
  - Approval is worked out with the apply step.
  - Records go in `docs/coordination/` for now and stay there to start, unless a GitHub tool replaces them.
  - Roll-off goes to a history folder in this repository first.
- **The first reconcile:** all nine proposed changes (R20261202-1 to -9) approved and applied where recommended. Where each went is in the record's Applied table.
- **D7:** the recommendation accepted. The archive repository is private and not linked from this one. The layout of `docs/history/` by kind is approved and the move is made (`WI-AGENT-008`, `WI-AGENT-006`, `docs/history/README.md`).
- **Register 247** (commit messages on `main` that give costs in dollars): accepted; history not rewritten.

## Lessons (candidates)

- `git stash` followed by `git stash pop` over a tree of staged renames plus edits to the renamed files does not round-trip: the renames came back, but the edits inside the moved files were lost. To measure a "before" state, use a saved earlier run or a separate worktree, not a stash.
- Anything that records coverage of a file that will move (the reconcile record's `covers` list) must match it by something that survives the move. File names here are unique by construction, so match on the base name, not the path.
- The link checker rejects links to folders; link to a file (a README or the first record) instead.
- A first estimate of the peer repositories' sizes was taken from a rough listing and overstated. Measure sizes before putting them in a decision record.

## Mistakes

- The stash round trip above lost the rewritten links in the 82 moved files before the commit. The comparison with the baseline caught it. Fixed by resetting the uncommitted move (nothing else was uncommitted) and rerunning the move script on a clean tree; the committed result is from that rerun.
- The first version of the roll-off matched coverage by exact path, so a session file would have read as uncovered once it moved. Caught while writing the roll-off; switched to base names, with a test.
- The D7 options draft overstated two peer repositories' sizes; corrected to 155 KB and 198 KB before the commit.
- The first reconcile record's line mapping the old `feature/agent-method` heads to commits on `main` was imprecise; replaced with the mapping verified by commit subject.
- Two folder links in `plan.md` failed the link check; pointed at files.
- None of these needs a register item: each was fixed in the same change.

## Usage

Figures copied by the lead from the Claude Code usage screen; approximate. Relative cost is the screen's cost divided by 2.00: a size, not a price.

| Measure | Value |
|---|---|
| Relative cost | 10.28 |
| API time | 42 minutes (41m 32s) |
| Lines added / removed | 1,701 / 169 |
| Main model | Opus 5.5: 12.1k input, 262.5k output, 52.2M cache read, 603.7k cache write; relative cost 10.28 |
| Small model | Haiku 5.5: 1.9k input, 310 output; relative cost under 0.01 |
| Requests and cache share | 254 requests; 99% of input tokens from the cache |
| Cache misses | None; 2 expected rebuilds (compaction or tool-result clearing) |
| Subagents | None |
| Skills' share of usage (last 24 hours, this computer) | `session-close` 5%, `reconcile` 5%, `pre-push` 2% |
