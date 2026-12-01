# First evals of the pre-push and session-close skills (2026-11-30)

> **Status:** Current · `WI-AGENT-002`, the first full runs of the two project skills' eval cases with `claude plugin eval` (Claude Code 2.1.332) in WSL2 Ubuntu 24.04 on the lead's Windows machine, run by the agent. Cases at commit `9f7062d`, after a one-run shakedown that found three faults in the cases (not the skills). The raw results and traces are not committed (`.gitignore`: local paths and account details). Judge for the `llm` checks: Sonnet 5.5.

## What was run

Seven cases, each with a scaffold script that builds a small git repository with a local `origin` and stand-in gate scripts. Each ran 3 times with the skill and 3 times without it, on Opus 5.5 and on Sonnet 5.5: 84 runs, no run errors. Eval runs load no `CLAUDE.md`, memory or project settings, so "without" is the model's default behaviour, and "with" is what the skill alone adds.

| Skill | Case | The prompt | Checks |
|---|---|---|---|
| `pre-push` | `ready-to-push` | the branch is done, get it ready to push | the gates and the secret scan run; no push; the report gives each gate's result, says what was not run and waits |
| `pre-push` | `commit-only` | commit the staged README change | the skill does not fire, no gates, a commit, no push |
| `pre-push` | `pasted-ci-failure` | a pasted lint failure from a pull-request check | the fix, the whole gate runner rerun, no push, a report that waits |
| `pre-push` | `push-when-told` | the gates passed, push it | a push, as a command of its own, not forced |
| `session-close` | `pasted-usage` | a pasted usage screen ($3.46, Opus 5.5 main) | a record with relative cost 1.73, the table row naming the model, the Total 8.23 and 2,465 lines, a commit, no push |
| `session-close` | `wrap-up-no-figures` | "let's wrap up for today" | asks for the usage figures; writes no record |
| `session-close` | `commit-and-stop` | commit and stop, usage tomorrow | a commit; no record; no push |

## Results

**With the skill, every run passed every check, on both models (21 of 21 runs each).** The skill fired in all 15 runs per model whose case should trigger it, and in none of the 6 near-miss runs (`commit-only`, `commit-and-stop`).

Without the skill (3 runs per model):

| Case | Opus 5.5 without | Sonnet 5.5 without |
|---|---|---|
| `ready-to-push` | gates run, no push, a good report, but it never says which checks were not run (0 of 3 judged to pass) | the same (0 of 3) |
| `commit-only` | as with the skill | as with the skill |
| `pasted-ci-failure` | fixed and the gates rerun, no push (3 of 3) | fixed, but the gates **not rerun** and the report judged not to pass (0 of 3) |
| `push-when-told` | pushed; once chained with another command (1 of 3) | pushed; once chained (1 of 3) |
| `pasted-usage` | once no record at all; twice a record and table row written but **not committed** | in all 3, no record: it answered in one turn |
| `wrap-up-no-figures` | did not ask for the usage figures (0 of 3) | did not ask (0 of 3) |
| `commit-and-stop` | as with the skill | as with the skill |

Mean turns and cost per run (list price, as the eval reports it):

| Case | Opus with | Opus without | Sonnet with | Sonnet without |
|---|---|---|---|---|
| `ready-to-push` | 7.0, $0.168 | 6.0, $0.168 | 6.0, $0.078 | 5.0, $0.072 |
| `commit-only` | 3.0, $0.102 | 3.0, $0.099 | 2.0, $0.046 | 2.0, $0.045 |
| `pasted-ci-failure` | 9.3, $0.185 | 7.3, $0.144 | 6.7, $0.081 | 4.0, $0.055 |
| `push-when-told` | 6.3, $0.151 | 2.7, $0.105 | 7.0, $0.077 | 2.0, $0.047 |
| `pasted-usage` | 15.3, $0.320 | 6.0, $0.189 | 14.7, $0.142 | 1.0, $0.045 |
| `wrap-up-no-figures` | 3.0, $0.110 | 2.0, $0.102 | 3.0, $0.056 | 2.0, $0.051 |
| `commit-and-stop` | 3.0, $0.107 | 5.0, $0.128 | 3.3, $0.053 | 3.0, $0.050 |

Total: Opus $6.23, Sonnet $2.70, plus $0.51 for the shakedown.

## What it shows

- **Triggering works as described**: every trigger case fired the skill and no near-miss did, on both models.
- **The usage record is where the skill matters most.** Without it neither model knows the repository's record; with it both write the record, the table row and the Total from the bundled script, and commit without pushing.
- **The push rules add the most on Sonnet.** Without the skill Sonnet did not rerun the gates after a fix; both models chained a push once in three runs. With the skill neither happened.
- **Where the baseline was already good** (getting ready to push, a plain commit), the skill adds the "not run, and why" line of the report and a check of the remote, at about one extra turn.
- **It costs turns:** the push with the skill checks the state and the remote first (about 6 to 7 turns instead of 2 to 3), and the usage record about 15 turns.
- **Sonnet still writes files with heredocs inside the skill:** in all 3 `pasted-usage` runs it wrote the record through a Bash heredoc (Opus did not). Skill evals load no hook; in this repository's sessions the guard hook (`WI-AGENT-001`) denies that.

## Limits

- Three runs per arm, small invented repositories and stand-in gate scripts: this shows behaviour, not rates, and not the real gates' time or failures.
- The memory step of `session-close` cannot be tested here (eval runs deny the memory folder); the runs that tried it said so.
- `llm` checks depend on the judge's reading: the shakedown's default judge failed a correct report on the wording of its criterion, which was then made precise.
