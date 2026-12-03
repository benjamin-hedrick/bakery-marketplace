---
model: Opus 5.5
branch: feature/lessons-and-session-tooling
head: 333d09f
pushed: false
work_items: [WI-AGENT-003, WI-AGENT-006, WI-AGENT-008]
register: []
relative_cost: 2.69
api_minutes: 11
lines_added: 410
lines_removed: 30
---

# Session 2026-12-03T0025Z: the push of feature/security-fixes-and-reorg, the release tags, the rebased-head fix and the skill eval baselines

The lead's session of the evening of 2026-12-02 (local date; the file name is UTC). It began on `feature/security-fixes-and-reorg` and continued on a new branch stacked on it.

## Handoff

- **Pushed earlier in this session:** `feature/security-fixes-and-reorg` at `8e6eae31` (on the remote, confirmed with `git ls-remote`), 31 commits ahead of `origin/main` (`1e1d4780`). Before it, the `pre-push` gates on `8e6eae31`: `node scripts/ci/node-gates.mjs --tests` passed (28 of 28), `status.mjs --check` and `traceability.mjs --check` passed, `secret-scan.mjs` passed (811 commits, no leaks). Not run, with the reason: the .NET gates and `terraform-checks` (no .NET or `infra/` paths changed); `skeleton-smoke` (the lead said skip) and `image-scan` (the assistant proposed leaving it to the pipeline's image-scan job); the lockfile and Dockerfile changes of `WI-SEC-004` and `WI-SEC-007` are checked there. The tags `r1` (`a79531c2`) and `r2` (`1e1d4780`) were made as annotated tags and pushed. The lead then opened the pull request; its checks were running at the session's end.
- **Branch:** `feature/lessons-and-session-tooling` at `333d09f`, stacked on `feature/security-fixes-and-reorg` (`docs/history/` exists only there), 35 commits ahead of `origin/main` before this file's usage commit; **not pushed**. Its work commits: `a3ab520d` (`WI-AGENT-003`, the rebased-head fix), `375e8a60` (`WI-AGENT-006`, the eval baselines) and `333d09f7` (`WI-AGENT-006`, the tag rule amended); `cf1c75d8` is this file's first version. When the first branch is merged, rebase this one on `origin/main`; `resume.mjs` now matches a head the rebase rewrites.
- **Gates on that head:** `node --test scripts/ci/tests/resume.test.mjs scripts/ci/tests/reconcile.test.mjs` passed (12 of 12; run on the tree committed as `a3ab520d`); Prettier passed on every file changed by the three commits; `status.mjs --banners` passed on `333d09f`. **Not run:** `node-gates.mjs --tests`, the table checks, the secret scan. **Owed before a push:** the `pre-push` skill in full.
- **Waiting on the lead:**
  - The pull request for `feature/security-fixes-and-reorg`: opened by the lead, its checks running at the session's end on `8e6eae31`. The merge method: a merge commit keeps the commit ids; a rebase merge rewrites them, and then this branch is rebased on `origin/main` (its session heads are matched by subject). The session file `docs/sessions/2026-12/2026-12-02T2211Z-feature-security-fixes-and-reorg-f8d4.md` has no reconcile record; a reconcile now goes on this branch, not the pull request's, so the running checks are not restarted.
  - Whether to rerun the `reconcile` `pre-pr` case with its fixed grader, so the eval's own figures replace the regraded ones (with the skill only, about 0.4 relative for both models) (`docs/evidence/WI-AGENT-006/skill-evals-2026-12-02.md`).
  - Carried over: the plan draft `docs/product/plan.md` (`WI-AGENT-006` step 2); `WI-ARCH-005`'s inputs, target scale and budget; the review of `WI-AGENT-009` and `WI-AGENT-007`; when to copy `docs/history/` to the private archive and purge it here (`WI-AGENT-008`, D7); the lead's notes on the peer repositories (`WI-AGENT-008`).
- **Next:** `WI-AGENT-008` requirement 2, the lesson-mining pass, in a fresh session (the lead agreed, so the whole read fits before any compaction). Read `docs/history/` in full: 87 files, about 710 KB (`project/` 19 files, 380 KB; `ai-usage/` 45 files, 175 KB; `september-2026/` 18 files, 123 KB; `sessions/` 4 files, 30 KB). Then `docs/method/lessons.md` (36 KB), the twelve candidate lessons in `docs/coordination/2026-12/2026-12-02T2018Z-reconcile-all-8ea8.md`, and the candidates in the two session files not yet reconciled (last session's and this one). Analyse first, then write one proposal: each lesson still in force or not, and where each distilled lesson belongs (an evidence record under `docs/evidence/WI-AGENT-008/`, for the lead to review; nothing moved or promoted).

## Decisions

- 2026-12-02: the order: push the branch first, then lesson-mining on a fresh branch (this file).
- 2026-12-02: the tags `r1` and `r2` approved to push; the assistant made and pushed them (`plan.md`, revision log).
- 2026-12-02: skip `skeleton-smoke` before the push (this file, the handoff above).
- 2026-12-02: the `WI-AGENT-003` recommendation for a head rewritten by a rebase accepted (`WI-AGENT-003.md`, open point resolved).
- 2026-12-02: the skill evals are a baseline to rerun when a model, a skill or a case changes, on Sonnet 5.5 and Opus 5.5, each within a ceiling of relative 2.50 (`WI-AGENT-006.md` step 5; the evidence record).
- 2026-12-02: lesson-mining starts in a fresh session (this file).
- 2026-12-02: the tag rule amended: the lead pushes a tag, or says the assistant may; never unasked (`docs/method/working-cycle.md` step 6 and release checklist step 4; `plan.md`), committed after this file's first version.
- 2026-12-02: the pull request description for `feature/security-fixes-and-reorg` drafted for the lead (not committed); the lead opened the pull request and its checks were running at the session's end.

## Lessons (candidates)

- In `claude plugin eval`, an `llm` grader judges the final message, not a file in the workspace; a check of a file's content must be a regex (or another file-targeted grader). A one-run shakedown can hide this when the final message happens to repeat the file.
- When a case has not changed, its without-skill arm does not depend on the skill, so an earlier run of that arm stays valid as the baseline; running only the with-skill arm halves the cost of a rerun.
- Git Bash rewrites a `/mnt/c/...` argument passed to `wsl.exe` into a Windows path (`ERROR_PATH_NOT_FOUND`); run the WSL eval command from PowerShell. Worth a line in `scripts/agent/README.md`'s traps.
- `run-plugin-evals.mjs --tag` filters cases by their tag; it is not a label for the run.
- The previous handoff listed "pushing the tags `r1` and `r2`" as waiting, but the tags had never been made (`plan.md` said so). A handoff item that names an artifact should say whether it exists.

## Mistakes

- A commit message written through a Bash heredoc (lesson L-24): the guard hook refused it; one refused call, rewritten with `git commit -F <file>`.
- A Bash command with a stray `cat > /dev/null < /dev/null` before a `node -e` script was stopped by Claude Code's removal safety check; nothing ran. Rewritten as a script file.
- The first draft of the eval evidence record said two without-skill runs wrote their record "elsewhere"; the traces showed they wrote it at the helper's path but without the `covers` front matter. Caught by checking the traces before the commit.
- The first eval command was sent through Git Bash (the path was rewritten, nothing ran), and the second passed `--tag` as a label (no cases matched, no cost).

## Usage

Figures copied by the lead from the Claude Code usage screen; approximate. Relative cost is the screen's cost divided by 2.00, to two decimals: a size, not a price. Wall time and plan limits are not recorded.

| | This session (`feature/security-fixes-and-reorg`, then `feature/lessons-and-session-tooling`) |
|---|---|
| Relative cost (screen cost ÷ 2.00) | 2.69 |
| API time | 11 min 2 s |
| Lines added / removed (the screen's count; includes documents) | 410 / 30 |
| Main model (Opus 5.5): tokens | 2.3k input, 68.7k output, 12.8M cache read, 177.3k cache write |
| Main model relative cost | 2.69 |
| Small model (Haiku 5.5) relative cost | under 0.01 |
| Requests to the main model; share of input served from the prompt cache | 100; 99% |
| Prompt cache misses | none |
| Subagents | none in this session |

**Not in these figures:** the 74 eval runs (`WI-AGENT-006`) ran as separate Claude Code processes in WSL2, so the screen does not count them. The evals report their own cost: relative 2.23 on Opus 5.5 and 1.13 on Sonnet 5.5, 3.36 in all (`docs/evidence/WI-AGENT-006/skill-evals-2026-12-02.md`). The session and its evals together: relative 6.05. The screen's "what's contributing" panel covers the last 24 hours across sessions, not this one, so it is not recorded here. The figures were read before the tag-rule commit (`333d09f`) and this file's usage commit, so those are not in them.
