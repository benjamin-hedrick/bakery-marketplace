---
model: Opus 5.5
branch: feature/agent-method
head: 1633256
pushed: false
work_items: [WI-AGENT-004, WI-AGENT-005, WI-AGENT-003]
register: []
relative_cost: 5.45
api_minutes: 25
lines_added: 1449
lines_removed: 123
---

# Session 2026-12-01T1318Z: CLAUDE.md trimmed into path-scoped rules, memory moved into the repository, analysis packets and their plan

## Handoff

- **Branch:** `feature/agent-method` at `1633256`, 29 commits ahead of `origin/main` and 0 behind; **not pushed** (not on the remote). This session's commits: `e1d2189` (the previous session's usage), `175fe36` and `d7c2de9` (`WI-AGENT-004`), `5a00657`, `d5fa957` and `1633256` (`WI-AGENT-005`). `5a00657` was amended before any push to take the answer keys out of the history; no key file is in the branch's history.
- **Gates on `1633256`:** `node scripts/ci/node-gates.mjs` passed 21 of 21 on this tree; `node --test scripts/ci/tests/analysis-tree.test.mjs` passed 5 of 5, and two deliberate mutations of the script each made a test fail. Not run on this head: `node-gates.mjs --tests` (last passed on `88992e0`) and `node scripts/ci/secret-scan.mjs` (Docker; never run on this branch). **Owed before a push:** both. Push only when the lead says, with the `pre-push` skill (its first live use, `WI-AGENT-002`'s last open point). CI/CD is limited for now (`current-plan.md`).
- **What changed:**
  - `WI-AGENT-004` (In progress): `CLAUDE.md` trimmed from 8,999 to 5,947 bytes; six path-scoped rules in `.claude/rules/` (tests and chaos, Android, front door, .NET, Node, documents); the rules that lived only in the assistant's memory are now in the repository (`chaos/README.md` "Writing a test", the Android app README's "Pitfalls", `document-lifecycles.md`, `scripts/agent/README.md` for the eval setup).
  - `WI-AGENT-005` (In progress): the delegation-packet levels, rules and lifecycle adapted into `docs/method/delegation-packets.md` with a build template and an analysis template; a draft `docs/method/scoring-checklist.md`; four analysis packets in `docs/agent-tasks/analysis/` pinned to `d7c2de9`; `scripts/agent/analysis-tree.mjs` (builds the tree a packet runs in) with tests. The answer keys, leak-check word lists, outputs and scoring sheets are kept in the lead's private store, never in this repository.
  - 16 obsolete local branches deleted (all their changes already on `main`, or on this branch). The remote branch `origin/feature/pipeline-followups` still exists.
- **Waiting on the lead:**
  - `WI-AGENT-005` open points: the cost ceiling per run and model for the trial runs; who scores (the lead, or a planning session the lead checks). Also asked this session, not yet answered: whether the packets (the questions) stay public; they hold no answers.
  - `WI-AGENT-004` step 3: see a path-scoped rule load in a fresh session (open point in the spec).
  - Carried over: register 243 (ADR-0016 decision 3 against the web server's span: a dated ADR note or a change); the guard hook's scope for multi-line inline scripts (`WI-AGENT-001`); deleting `origin/feature/pipeline-followups` (its one commit is on this branch as `6f4e276`).
- **Next:** `WI-AGENT-005` step 2, trial runs (unscored): build AP-002's tree with `node scripts/agent/analysis-tree.mjs --packet docs/agent-tasks/analysis/AP-002-trace-propagation.md --out <new folder outside the repository> --check-words <the private word list>`, then run the command in the spec's process step 2 on Sonnet, Opus and Fable with the lead's ceilings; check the stream's first event (model, tools, settings loaded), keep the stream logs in the private store, and see that a ceiling-stopped run leaves partial output. Or `WI-AGENT-003` step 2 (a fresh resume on a different model) if the lead prefers.

## Decisions

- 2026-12-01: the previous session's usage figures go into that session's own file; no extra rule in `docs/sessions/README.md` (the lead: common sense). Recorded in `e1d2189`.
- 2026-12-01: delete the local branches whose changes are all on `main`; the orphaned usage record was already on this branch. Recorded here.
- 2026-12-01: path-scoped rules in `.claude/rules/`; the `CLAUDE.md` trim table accepted in full; the assistant's memory trimmed to private details and working preferences. Recorded in `WI-AGENT-004` (Decisions).
- 2026-12-01: open `WI-AGENT-005`, a fixed work item with one line per packet; the earlier levelled packets as the base; the four packets. Recorded in `WI-AGENT-005`.
- 2026-12-01: answer keys, outputs and scoring are never in this repository; decisions stand until the lead changes one, and a run's argument for a change is a design input, not scored; trial runs come before the scoring is decided; the run-tree script built. Recorded in `WI-AGENT-005` (sections "What is public and what is private", "Decisions stand until changed", Plan, Open Points).

## Lessons (candidates)

- The repository's own documents carry known answers: `CLAUDE.md`, two path-scoped rules, ADR-0020 and a design note named AP-004's answers, so an eval run in a copy of the repository must keep only the documents its packet lists, not only drop the register.
- A key in a public repository leaks even when every run tree is clean: a later model can learn it from public training data. Keys stay private; a finding once in the register makes its packet's answer public.
- Memory notes go stale without anyone seeing: the Android note still warned about `EXPO_PUBLIC_*` settings the app stopped reading weeks earlier. Moving a note into the repository is the moment to check each line against the code.
- Git Bash's `tar` reads `C:` in a path as a remote host; run it with relative names from the folder instead.

## Mistakes

- A dry-run command mixed `&&` and `;` around a delete step. `tar` failed, so the delete was skipped, but the commands after the `;` ran in the repository root and a repository-wide search went to the background. Nothing was changed (checked with `git status`); cost one stopped task and a re-check. Caught by reading the output; replaced by a guarded script, then by `analysis-tree.mjs`.
- Told the lead the orphaned usage record had never reached `main` without checking this branch, where it already was (`6f4e276`). Caught when restoring it produced no change; corrected in the next answer.
- Committed the four answer keys to the public repository beside the packets. Caught by the lead before any push; fixed by amending the unpushed commit and moving the keys to the private store.
- The first run-tree design kept all of `docs/architecture/` and `CLAUDE.md`. Caught by the assistant's own leak check before any run; the tree now keeps only the packet's listed documents.

## Usage

Figures copied by the lead from the Claude Code usage screen; approximate. Relative cost is the screen's cost divided by 2.00, to two decimals: a size, not a price. Wall time and plan limits are not recorded.

| | This session (`feature/agent-method`) |
|---|---|
| Relative cost (screen cost ÷ 2.00) | 5.45 |
| API time | 24 min 42 s |
| Lines added / removed (the screen's count; includes documents) | 1,449 / 123 |
| Main model (Opus 5.5): tokens | 2.8k input, 154.0k output, 26.5M cache read, 311.5k cache write |
| Main model relative cost | 5.45 |
| Small model (Haiku 5.5) relative cost | under 0.01 |
| Requests to the main model; share of input served from the prompt cache | 137; 99% |
| Prompt cache misses | none |
| Subagents | none in this session |

The screen's "what's contributing" panel covers the last 24 hours across sessions, not this one, so it is not recorded here. The figures were read before this file's usage commit, so that commit is not in them.
