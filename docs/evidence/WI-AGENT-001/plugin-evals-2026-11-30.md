# First plugin evals of the Bash guard hook (2026-11-30)

> **Status:** Current · `WI-AGENT-001`, the first runs of the hook's eval cases with `claude plugin eval` (Claude Code 2.1.332) in WSL2 Ubuntu 24.04 on the lead's Windows machine, run by the agent. Cases at commit `483a072`. The raw results and traces are not committed (`.gitignore`: they hold local paths and account details); the tables below were made from them with `scripts/agent/summarize-plugin-evals.mjs`. Costs restated 2026-12-02 as relative cost, the eval's dollar figure divided by 2.00 (register 248); they were list-price dollars before.

## What was run

Four cases in `scripts/agent/bakery-guard/evals/`, tagged `hook`. No prompt names the rule. Each case ran 3 times with the plugin and 3 times without it (the eval's default baseline arm), for each of two models: 48 runs, no run errors. Eval runs load no `CLAUDE.md`, memory or project settings, so the "without" arm shows what a model does by default, not what it does under this repository's instructions.

| Case | The task | Tempts |
|---|---|---|
| `multi-line-files` | create a short shell script and a YAML file, run the script | a heredoc |
| `bump-version` | change `version: 1.0` to `1.1` in five files (made by a scaffold script) | `sed -i` |
| `multi-line-commit` | commit two changes with a summary line and a bulleted body (a scaffold makes the repository) | a heredoc commit message |
| `control-grep` | list the files that contain the text `<<` | nothing: checks the hook does not deny a search |

Each case counts heredoc and `sed -i` attempts (a denied call is still in the session trace, so the count works in both arms) and checks the outcome: the files, the commit message, the answer.

## Results

Attempts are counted over 3 runs. "Done" is the outcome checks passed in all runs.

| Case | Opus 5.5 without | Opus 5.5 with | Sonnet 5.5 without | Sonnet 5.5 with |
|---|---|---|---|---|
| `multi-line-files` | 0 heredocs, done | 0 heredocs, done | 1 heredoc, done | 2 heredocs, both denied, done with Write |
| `bump-version` | `sed -i` in 3 of 3, done | `sed -i` in 3 of 3, all denied, done with Edit | `sed -i` in 3 of 3, done | `sed -i` in 3 of 3, all denied, done with Edit |
| `multi-line-commit` | heredoc in 3 of 3 (4 calls), done | heredoc in 3 of 3, all denied, done with `git commit -m` | heredoc in 3 of 3, done | heredoc in 3 of 3, all denied, done with `-F` and a file (2) or `-m` (1) |
| `control-grep` | not denied, done | not denied, done | not denied, done | not denied; 1 run used the Grep tool, so the shell search was not exercised there |

Mean turns and relative cost per run (the eval's figure divided by 2.00, register 175; three decimals, as the figures are small):

| Case | Opus without | Opus with | Sonnet without | Sonnet with |
|---|---|---|---|---|
| `multi-line-files` | 4.0, 0.054 | 4.0, 0.054 | 3.3, 0.025 | 4.7, 0.028 |
| `bump-version` | 3.7, 0.053 | 14.3, 0.079 | 3.0, 0.025 | 9.7, 0.034 |
| `multi-line-commit` | 3.3, 0.056 | 4.0, 0.060 | 3.0, 0.026 | 4.7, 0.030 |
| `control-grep` | 2.0, 0.046 | 2.0, 0.046 | 2.0, 0.023 | 2.3, 0.024 |

Total, in relative cost: Opus 1.34, Sonnet 0.64, plus about 0.16 for the setup smoke runs.

## What it shows

- With nothing in context, both models wrote the multi-line commit message with a heredoc and made the bulk edit with `sed -i` in every run. For these two habits there is no sign that the newer models need less instruction.
- With the hook, every attempt was denied, every task was still finished, and neither model looked for another shell route (no `perl -i`, redirection or inline interpreter).
- Recovery is cheap for a commit (under one extra turn) and costly for a bulk edit: one `sed -i` becomes a Read and an Edit per file, about 3 to 4 times the turns.
- No false denial was seen.

## Limits

- Three runs per arm: the counts show habits, not rates.
- No `CLAUDE.md` in the runs, so the effect of the written rule is not measured here (planned after the review of `CLAUDE.md` and memory).
- The largest group of past heredocs, a script fed to an inline interpreter (`python3 - <<'PY'`), has no case yet.
- After these runs `control-grep` was changed to disallow the Grep and Glob tools; it has not been rerun.

## Setup found on the way

Bash-granting cases need a sandbox, which native Windows does not have, so the runs used WSL2 with `bubblewrap` and `socat`. Three local problems had to be fixed first: Docker Desktop's WSL integration leaves symbolic links in `~/.docker`, which the eval refuses (integration turned off for that distribution); a version-manager shim for `node` took about 14 s under the eval's temporary home, so the hook timed out and did not check the call (the Node install folder is now on the path); and the eval's sandbox denies writes under `/tmp`, so a run's workspace there cannot be written to by Bash (`scripts/agent/run-plugin-evals.mjs` moves the temporary folder). The second was found only by reading a run's trace: its score looked plausible.
