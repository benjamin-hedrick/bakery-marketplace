---
model: Opus 5.5
branch: feature/agent-method
head: 3654de7
pushed: false
work_items: [WI-AGENT-002, WI-OBS-001]
register: [243]
relative_cost: 2.68
api_minutes: 9
lines_added: 289
lines_removed: 114
---

# Session 2026-12-01T0228Z: WI-AGENT-002 closed, the assistant's memory refactored, register 243

## Handoff

- **Branch:** `feature/agent-method` at `3654de7`, 22 commits ahead of `origin/main` and 0 behind; **not pushed** (not on the remote). This session added three commits: `1a752ba` (`WI-AGENT-002` Done), `47f63c9` (register 243), `3654de7` (`WI-AGENT-002`: first live use of `session-close`). Documents and one line of the `session-close` skill only; no code.
- **Gates on `3654de7`:** status check, traceability check and link check passed; Prettier passed on the two documents changed (the register, `WI-AGENT-002.md`). Not run on this head: `node scripts/ci/node-gates.mjs` in full (its last full run, on the tree of `1a752ba` before `TRACEABILITY.md` was regenerated, passed 20 of 21 steps, the stale table being the one failure, then regenerated and checked) and `node-gates.mjs --tests` (last passed on `88992e0`). **Owed before a push:** `node scripts/ci/node-gates.mjs --tests` and `node scripts/ci/secret-scan.mjs` (Docker; never run on this branch). Push only when the lead says, with the `pre-push` skill. CI/CD is limited for now (no pull-request checks or deployments, `current-plan.md`).
- **Waiting on the lead:**
  - **The `CLAUDE.md` trim and path-scoped rules (current-plan.md, item 1; an earlier pass was register 174, resolved).** The open choice: `.claude/rules/*.md` with `paths` (recommended: one rule can cover `services/**` and `tools/**`) or folder `CLAUDE.md` files. The trim must also carry four things that, after this session's memory refactor, live only in the assistant's working notes: (1) in `CLAUDE.md`'s test-only rule, "mock customers are seed data, not auth-library logic"; (2) a tests and `chaos/**` rule: existing tests run with no chaos scenario, chaos specs are separate and additive per scenario, assert invariants about data the spec made, and record recovery metrics only, no latency (also add that last point to `chaos/README.md`); (3) a README and hub-pages rule: the front door presents the work and its evidence plainly, and gaps go to the register or a gaps list, not the README; (4) the Android flows' know-how not yet in `apps/mobile-customer/README.md`: Maestro text and ids are whole-match regular expressions, use 127.0.0.1 not `localhost` in Maestro scripts, an unquoted `: ` in YAML aborts the whole run, `spawn` not `spawnSync` for Maestro from Node, delete the generated bundle before a build that flips `EXPO_PUBLIC_*`, do not add `react-native-safe-area-context` (Windows CMake path length), delete `artifacts/mobile/flows-run.log` before a run, `gradlew --stop` after one.
  - **Register 243** (new): ADR-0016 decision 3 against the web server's `/api/graphql` span, which keeps a caller's trace id; a dated ADR note or a change.
  - **The guard hook (`WI-AGENT-001`):** whether it should also refuse multi-line scripts passed inline to an interpreter (`node -e`, a here-string `<<<`).
  - **Local branches:** 17 local branches from 2026-11-21 to 2026-11-23 (`git branch`); several are probably merged. Offered: check each with `git cherry` and list them for the lead to delete. Nothing deleted.
  - `WI-AGENT-002`'s last open point: the first live `pre-push` (the next push).
- **Next:** `WI-AGENT-003` step 2, in a **fresh session on a different model** (this one and the last were both Opus 5.5): resume from `node scripts/docs/resume.mjs` and the repository alone, report what was missing, fix the gaps; rewrite the `session-close` eval cases (they still test the old usage record) and add the two new cases (a fresh resume from a scaffold repository, `session-close` writing the handoff); the runs also check this session's new line in the skill (write the session file with Write and Edit, never the shell). Or, if the lead prefers, the `CLAUDE.md` trim above first.

## Decisions

- 2026-11-30: the lead accepted every proposal of the `WI-AGENT-002` review: which memory notes the skills replace (two removed, four trimmed, two rewritten that contradicted `session-close`); `WI-AGENT-002` closes on the evidence for the skills it built, and `WI-AGENT-003` owns the reworked `session-close`'s evals; the skill gains the Write and Edit line; the live-use open point closes after the first live use of each skill. Recorded in `docs/product/backlog/WI-AGENT-002.md` ("After the review" and the open points).
- 2026-11-30: the lead asked for the memory subset at once, then for the full memory refactor in the agreed shape (a current-state pointer, private Azure details, machine and tool facts, goals and framing; plus reference and feedback notes). Done this session; the assistant's memory now holds no per-session state. The shape was agreed in the lead's private context review (outside the repository).

## Lessons (candidates)

- Notes kept outside the repository hold findings that never reach it: 41 old memory notes, read in full before deleting, held one reconciliation finding found nowhere in the repository (register 243). Every other open item they named was already in the register. This supports `WI-AGENT-003`'s "nothing only in memory" check at each close.
- Flipping a spec's banner to Done changes `TRACEABILITY.md` (it lists each item's status) as well as `STATUS.md`: regenerate both after a banner change.

## Mistakes

- Regenerated `STATUS.md` but not `TRACEABILITY.md` after setting `WI-AGENT-002` to Done; caught by the traceability step of `node-gates.mjs`; cost one regeneration (no second full gate run).
- Wrote "re-evaluated under `WI-AGENT-003`" into `WI-AGENT-002`'s banner before any re-evaluation had run, and a sentence in the register 243 draft ("page requests start their own trace") that had not been checked; both caught on rereading before commit and corrected. No cost beyond the edits, but both were unverified claims on the way into the repository.

## Usage

Figures copied by the lead from the Claude Code usage screen; approximate. Relative cost is the screen's cost divided by 2.00, to two decimals: a size, not a price. Wall time and plan limits are not recorded. The session ended at the plan's usage limit before the figures were pasted; they were pasted at the start of the next session and added here by it.

| | This session (`feature/agent-method`) |
|---|---|
| Relative cost (screen cost ÷ 2.00) | 2.68 |
| API time | 8 min 59 s |
| Lines added / removed (the screen's count; includes documents) | 289 / 114 |
| Main model (Opus 5.5): tokens | 758 input, 59.9k output, 11.9M cache read, 221.1k cache write |
| Main model relative cost | 2.68 |
| Small model (Haiku 5.5) relative cost | under 0.01 |
| Requests to the main model; share of input served from the prompt cache | 72; 98% |
| Prompt cache misses | none |
| Subagents | none shown for this session |

The screen's "what's contributing" panel covers the last 24 hours across sessions, not this one, so it is not recorded here.
