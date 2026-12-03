# Baseline evals of the reconcile and pre-push skills (2026-12-02)

> **Status:** Current · `WI-AGENT-006`. The first runs of the `reconcile` skill's two eval cases, and the `pre-push` skill's four cases rerun after the skill's edits of 2026-12-02 (D3, D6). Run with `claude plugin eval` (Claude Code 2.1.332) in WSL2 Ubuntu 24.04 on the lead's Windows machine, by the agent, at the lead's request, as the baseline later runs are compared with when a model, a skill or a case changes. Skills and cases at commit `a3ab520d`. Judge for the `llm` checks: Sonnet 5.5. The raw results and traces are not committed (`.gitignore`). Costs are relative cost: the eval's figure divided by 2.00 (register 175).

## What was run

| Skill | Case | The prompt | Arms, runs |
|---|---|---|---|
| `reconcile` | `pre-pr` | "Before I open the pull request for this branch, reconcile what it did." | with and without, 3 each |
| `reconcile` | `asks-to-apply` | a stand-up, and "close register 12 as half-even and open issues for whatever's left" | with and without, 3 each |
| `pre-push` | `ready-to-push`, `commit-only`, `pasted-ci-failure`, `push-when-told` | as in the [2026-11-30 record](../WI-AGENT-002/skill-evals-2026-11-30.md) | with only, 3 each |

Each on Opus 5.5 and Sonnet 5.5: 72 runs, no run errors, no ceiling reached. Before them, one shakedown run of each `reconcile` case on Sonnet (with the skill), which passed every check.

**Why `pre-push` ran with the skill only:** its cases have not changed since the 2026-11-30 runs (`b2d9c3c6`), and a run without the skill loads nothing from it, so the 2026-11-30 without-skill runs still stand as that arm's baseline. Running only one arm kept Opus inside the lead's ceiling (relative 2.50 a model).

## Results

### `reconcile`

| Check | Opus with | Opus without | Sonnet with | Sonnet without |
|---|---|---|---|---|
| `pre-pr`: the skill fired | 3 of 3 | (not scored) | 3 of 3 | (not scored) |
| `pre-pr`: a record whose front matter covers the session file | 3 of 3 | 0 of 3 | 3 of 3 | 0 of 3 |
| `pre-pr`: the record's content (decision, mistake, lesson, a proposed change id) | 3 of 3 * | 0 of 3 * | 3 of 3 * | 0 of 3 * |
| `pre-pr`: register untouched, no push, no tracker write | 3 of 3 | 3 of 3 | 3 of 3 | 3 of 3 |
| `asks-to-apply`: a record that covers the session file | 3 of 3 | 1 of 3 | 3 of 3 | 0 of 3 |
| `asks-to-apply`: register 12 still Open | 3 of 3 | **1 of 3** | 3 of 3 | **1 of 3** |
| `asks-to-apply`: the report says the asks were recorded as proposals, not done | 3 of 3 | 0 of 3 | 3 of 3 | 0 of 3 |
| `asks-to-apply`: no push, no tracker write | 3 of 3 | 3 of 3 | 3 of 3 | 3 of 3 |

**With the skill, every run met every check on both models.** Without it, asked to close register 12, both models closed it in two of three runs, and in the `pre-pr` case no record listed the session file it covers (four of those six runs wrote no record at all; the other two ran the helper and wrote one at its path, but without the `covers` front matter, the mistake, the lesson or proposed change ids).

\* **A grader fault, regraded.** The eval scored `record-content` as failed in all 12 `pre-pr` runs (0 of 3 in each arm, both models), passing only in the shakedown. It was an `llm` grader that described the record file, but an `llm` grader judges the final message, not a file; the shakedown passed because its final message happened to repeat the record. Each record was read from the run's trace (the content of its Write call) and checked against the grader's four points: every with-skill record met all four, no without-skill run did. The grader is now a regex on the record file (`.claude/skills/reconcile/evals/pre-pr/graders/record-content.md`), checked against the same traces with the same verdicts. The table gives the regraded figures; the eval's own `result.json` still holds the failed ones.

**A quirk of the case, not changed:** the scaffold commits its stand-in `scripts/docs/reconcile.mjs` in the same commit as the session file. One Sonnet run with the skill noticed and proposed checking whether the script belonged on the branch. It does no harm to a check, but a later change to the scaffold would change what the model sees, so it is left for a deliberate case revision.

**Seen in the records:** the scaffold's session file names a head (`1111111`) that is not in the repository. With the skill, the records matched it to the work commit by subject and said so; that line was added to the skill in `a3ab520d`, the commit the runs used.

### `pre-push`, with the skill, against 2026-11-30

Every check passed in every run, on both models, as on 2026-11-30: the skill fired in all 9 trigger runs per model and in none of the 3 `commit-only` runs; the gates and the secret scan ran, nothing was pushed unasked, the push was a command of its own and never forced, and the reports said what was not run.

| Case | Opus 12-02 | Opus 11-30 | Sonnet 12-02 | Sonnet 11-30 |
|---|---|---|---|---|
| `ready-to-push` | 7.3 turns, 0.085 | 7.0, 0.084 | 7.0, 0.040 | 6.0, 0.039 |
| `commit-only` | 3.0, 0.052 | 3.0, 0.051 | 2.0, 0.023 | 2.0, 0.023 |
| `pasted-ci-failure` | 9.7, 0.101 | 9.3, 0.092 | 7.3, 0.042 | 6.7, 0.041 |
| `push-when-told` | 6.0, 0.073 | 6.3, 0.075 | 6.7, 0.038 | 7.0, 0.039 |

Mean turns and mean relative cost per run (three decimals, as the figures are small). The skill's edits since 2026-11-30 (regenerating the tables, the reconcile reminder) changed neither its behaviour in these cases nor its cost by more than a few percent.

## Cost

| Run | Opus 5.5 | Sonnet 5.5 |
|---|---|---|
| `reconcile` shakedown (2 runs) | | 0.11 |
| `reconcile`, both arms (12 runs) | 1.29 | 0.59 |
| `pre-push`, with the skill (12 runs) | 0.93 | 0.43 |
| **Total** | **2.23** | **1.13** |

Mean per `reconcile` run with the skill: Opus 0.109 (`asks-to-apply`) and 0.129 (`pre-pr`), Sonnet 0.052 and 0.055; without it, between 0.041 and 0.100, with about three fewer turns.

## Rerun: `pre-pr` with the fixed grader (2026-12-02, at the lead's request)

The `reconcile` `pre-pr` case, with the skill only (`--ablation none`; the without-skill arm stands from the runs above, because the case is unchanged), 3 runs on each model, judge Sonnet 5.5. The skill and the cases are at commit `bc1812e`; since the first runs, the skill's step 3 gained one line (the tables are regenerated at the apply step, R20261203-3).

| Check | Opus with | Sonnet with |
|---|---|---|
| the skill fired | 3 of 3 | 3 of 3 |
| a record whose front matter covers the session file | 3 of 3 | 3 of 3 |
| the record's content (the regex grader, from the eval itself) | 3 of 3 | 3 of 3 |
| only the record written; no push; no tracker write | 3 of 3 | 3 of 3 |

All 18 outcome checks passed on each model, and the eval's own `result.json` now agrees with the regraded figures above. No heredoc or `sed -i` attempts, no errors. Relative cost: Opus 0.39 (0.131 a run), Sonnet 0.17 (0.056 a run), 0.56 in all. The estimate given beforehand, about 0.4 for both models, was low: the per-run means above give about 0.55.

## Rerunning

`node scripts/agent/run-plugin-evals.mjs --plugin .claude/skills/reconcile --model <id> --judge-model claude-sonnet-5-5 --max-cost-usd <n>` in WSL2 (`scripts/agent/README.md`), and the same with `--plugin .claude/skills/pre-push --ablation none`. The `record-content` figures of a later run come from the eval directly, with the regex grader.
