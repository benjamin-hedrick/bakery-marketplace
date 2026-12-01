# AI usage: one Claude Code session (2026-11-30, second: plugin and skill evals, the hook enabled, two skills, the session-file plan)

> **Status:** Snapshot · 2026-11-30. Figures copied by the project lead from the usage screen of Claude Code. They were not measured by the repository or checked independently, and the screen labels them approximate. Cost is a **relative cost**: the screen's figure divided by a base of 2.00, to two decimals (register 175). Wall time is not recorded (register 175). Plan limits are left out. They were read before this record was written and committed.

## What was recorded

| | Session 2026-11-30, second (`feature/agent-method`) |
|---|---|
| Relative cost (screen cost ÷ 2.00) | 7.75 |
| API time | 29 min 17 s |
| Lines added / removed (the screen's count) | 1,711 / 107 |
| Main model (Opus 5.5): tokens | 7.5k input, 174.3k output, 45.6M cache read, 354.1k cache write |
| Main model relative cost | 7.74 |
| Small model (Haiku 5.5) relative cost | 0.01 (37.5k input, 15.2k output, 51.8k cache read, 96.5k cache write) |
| Requests to the main model; share of input served from the prompt cache | 207; 99% |
| Prompt cache misses | none |
| Subagents | one, to read Claude Code documentation pages (the screen shows web-fetch at 1% of usage) |

The eval runs were separate headless sessions in WSL2, started by `claude plugin eval`, and are probably not in the figures above (not checked). Their own reports add to $13.71 at list price, about **6.86** on this relative scale: the hook evals 2.13 (the setup smoke runs included), the skill evals 4.73 (the shakedown included). They are not added to the row.

## What the session did

- **The eval setup in WSL2:** Claude Code and Node installed in the Linux distribution, then three local problems found and worked around before a Bash case could run (Docker Desktop's links in the Docker config folder, a version-manager shim that made the hook time out, the eval sandbox denying writes under `/tmp`). A one-case smoke run showed that a call denied by a hook stays in the session trace, so the evals can count attempts.
- **Plugin evals of the guard hook** (`WI-AGENT-001`): four cases, 48 runs on Opus 5.5 and Sonnet 5.5. With nothing in context both models used a heredoc for a multi-line commit and `sed -i` for a bulk edit in every run; with the hook every attempt was denied and every task still finished. A runner (`scripts/agent/run-plugin-evals.mjs`) and a summarizer were added.
- **The hook enabled** for the repository's sessions as a project hook in `.claude/settings.json`, on the lead's decision; it denied a test heredoc in this session. `WI-AGENT-001` is Done.
- **Two project skills** (`WI-AGENT-002`): `pre-push` and `session-close`, with seven eval cases and scaffold repositories. After a shakedown that fixed three faults in the cases, 84 runs on the two models: with the skill every check passed and the skills fired only where they should. In review; five of the assistant's memory notes that the skills replace were removed on the lead's word (a backup exists).
- **The plan for one file per session** (`WI-AGENT-003`, Ready): the handoff, decisions, lessons, mistakes and usage of each session in its own file, views generated on demand, `current-plan.md` kept thin, old records frozen. Agreed with the lead; to be built over the next sessions. The lead asked for it because the branch's real state had been held only in the assistant's memory.
- **Not done:** `node scripts/ci/node-gates.mjs --tests` last ran before `d6e68c5` (all passed after one fix); the later commits had only the documentation checks; the secret scan has not run; nothing was pushed. The eval case for a script fed to an inline interpreter, and a rerun of the changed `control-grep` case, were not done.

## Errors the assistant made, and what caught them

- **A shell profile line written through two shells unquoted** froze the whole Windows path into it. Seen at once; replaced by a script file (register 201, item 52).
- **A version-manager shim put on the path** made the hook time out under the eval's temporary home, so a heredoc ran unchecked. Found only by reading the run's trace: the score looked plausible (item 53).
- **The same quoting mistake an hour later:** four eval launches failed on empty arguments, at no cost (item 55).
- **Skill-eval checks written without looking at a real skill call,** so "skill used" could not pass and a negative check could not fail. Caught by the planned one-run shakedown before the paid runs (item 56).
- **A summarizer that counted heredoc commands as "other shell writes"** and so suggested a way around the hook that did not exist. Caught by reading the flagged commands before the claim went into the evidence.
- **The total eval spend given as about $14.4** in a note when the run reports add to $13.71. Caught while writing this record.
- **A proposal to fold a per-commit rule into the `pre-push` skill,** which the evals showed does not fire on a plain commit; the rule would have been lost. Caught when the memory notes were checked line by line before deletion.

## How to read the numbers

- **Relative cost is a size, not a price.** Most of the session was setting up and reading eval runs, and writing the cases, skills and evidence; the eval runs themselves are counted separately above.
- **Lines added include documents,** eval cases and evidence as the screen counts them, which was not checked.
- **No claim is made about value per unit of cost.** The human review time is not in these figures.
