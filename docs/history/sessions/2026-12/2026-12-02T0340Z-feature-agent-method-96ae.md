---
model: Opus 5.5
branch: feature/agent-method
head: 677682a
pushed: false
work_items: [WI-AGENT-005, WI-AGENT-001]
register: [243]
relative_cost: 3.88
api_minutes: 16
lines_added: 177
lines_removed: 68
---

# Session 2026-12-02T0340Z: the analysis packets run on Sonnet and Opus

## Handoff

- **Branch:** `feature/agent-method` at `677682a`, 38 commits ahead of `origin/main` and 0 behind (this file's own commits come after it); **not pushed** (not on the remote). This session's commits: `a52ce02` (AP-002 and AP-003 runs, packets v2, template), `e6b2d37` (AP-001 v2 and its runs), `efc3ec0` (AP-004 v2, its runs and the AP-002 v2 reruns), `1b56f5b` (the spec's run costs in relative cost), `677682a` (register 243's waiting note, the CI/CD limit lifted in `current-plan.md`) — `WI-AGENT-005`; `71cb167` (the guard hook extension as an open point) — `WI-AGENT-001`.
- **Gates:** on `1b56f5b`, `node scripts/ci/node-gates.mjs` passed 21 of 21; on `677682a`, `node scripts/docs/status.mjs` regenerated and Prettier on each changed document passed; node gates not run on `677682a` (two documents changed since). Never run on this branch: `node-gates.mjs --tests` on the final tree (last passed on `88992e0`), `node scripts/ci/secret-scan.mjs` (Docker). **Owed before a push:** all three on the final tree, with the `pre-push` skill (its first live use). The lead plans a pull request; the CI/CD limit was the month's pipeline minutes, renewed with the new month (`current-plan.md`).
- **What changed:** all four analysis packets (`docs/agent-tasks/analysis/`) were run on Sonnet 5.5 and Opus 5.5 in the isolated run tree, AP-002 twice (packet v1, then v2). Packets AP-001 to AP-004 are now version 2 (exact paths read in the first response; `resolvers.ts` added to AP-002 and AP-003; AP-004's searches made at once), and the template carries the same instructions (`docs/method/analysis-packet-template.md`). The run command adds `--safe-mode`, `--permission-mode acceptEdits` and `--no-session-persistence` (spec process step 2). Outputs, stream logs, the draft stream summarizer and the key comparisons are in the lead's private store, never in this repository. The spec's step 2 records the runs (relative cost per run) and what they showed.
- **Waiting on the lead:**
  - **The review of the run outputs** (`WI-AGENT-005` step 5). The items the runs raised for a decision, all unconfirmed by the lead and with no register item yet (the spec makes register items after the review): the relay route and its neighbours in AP-002 (the stream route `/api/graphql-stream` starts no trace and forwards the browser's trace headers; without an OTLP endpoint the JSON route forwards the caller's `traceparent`; the browser's `tracestate` and `baggage` always pass; the BFF's `onSubscribe` makes a second trace, so ordering gets a different trace id from the BFF's `X-Correlation-Id`), the first two checked against the code at `d7c2de9` by the assistant; ADR-0016's 2026-11-22 note cites register 36 for the C# services' `OTEL_EXPORTER_OTLP_PROTOCOL` hazard, which is register 82 (checked); AP-003: the user role policies do not refuse an app-only token (Opus, low), and whether ADR-0006 should name partition scoping as an ownership check (both models); AP-001: client copies of ordering's rules in `packages/customer-core` (order limits, cancellable statuses, final statuses) and whether ADR-0013 binds client code; AP-004: whether public test counters and test doubles in `src/` count as test-only mechanisms, and that `ENABLE_TEST_HOOKS` and `GRAPHQL_EXTRA_FORWARDED_HEADERS` have no deployment guard while `SESSION_ALLOW_MEMORY_STORE` has one.
  - **Register 243:** the lead leans to changing the code, perhaps a new trace with a span link to the caller's context; revisit after the AP-002 review (the dated line on register 243).
  - **The guard hook extension:** decided, not started; the open point in `WI-AGENT-001`.
  - **Dollar figures in three of this session's commit messages** (`a52ce02`, `e6b2d37`, `efc3ec0`; three commits of 2026-11-30 also carry them): reword before the push or leave; none is pushed.
  - Carried over: `WI-AGENT-004` step 3 (see a path-scoped rule load in a fresh session); deleting `origin/feature/pipeline-followups` after the next push and pull request (the lead).
- **Next:** the lead's review of the outputs, item by item, then key version 2 for each packet in the private store (accept a known item argued in another section; mark AP-001's client copies and AP-003's K1 as the lead rules) and the scoring checklist additions (an absence claimed from an empty search is unverified; whether the output was kept current; a repeated read). Then the guard hook extension (`WI-AGENT-001`). Packet v3 ideas, in the spec: list ADR-0024 and ADR-0006 in AP-004; a step to trace each value across files before judging.

## Decisions

- 2026-12-01: the trial runs use Sonnet 5.5 and Opus 5.5 with a ceiling of 2.50 in relative cost each; **Fable is not run** (its one earlier uncontrolled run used much of the usage with no output); the trial runs are not scored but reviewed by the lead and the assistant together; the packets are public. Recorded in `WI-AGENT-005` (step 2, open points).
- 2026-12-01: register 243 waits for the AP-002 review; the lead leans to changing the code (a new trace, perhaps linked to the caller's `traceparent`). Recorded on register 243 (a dated line).
- 2026-12-01: extend the guard hook (`WI-AGENT-001`) to refuse multi-line scripts passed inline to an interpreter (`node -e`, `python -c`, `bash -c` with a line break) and `<<<` here-strings, for Bash only, after the trial runs; PowerShell later. The evidence: register 201 (3), (50), (52), (55) and the 2026-12-01T0113Z session's mistake. The goal is still that the assistant uses Edit and Write; the hook enforces it. Recorded as an open point in `WI-AGENT-001`.
- 2026-12-01: the CI/CD limit was the month's pipeline minutes, renewed with the new month; pull-request checks run again (the lead). Recorded in `current-plan.md`.
- 2026-12-01: the packets take exact paths and batch reads; the output instruction ties writing to the work rather than to a count of tool calls; AP-002 was rerun with batch reads. Recorded in the template and the spec.
- 2026-12-01: the remote branch `origin/feature/pipeline-followups` is deleted after the next push and pull request.
- Not a decision yet: the lead is rethinking the lessons and the context given to sessions, leaning towards moving the lessons into a separate history repository, because the isolated runs found more defects with less context. A measured comparison was offered (one packet run with and without `CLAUDE.md`, the rules and the lessons in the tree).

## Lessons (candidates)

- Isolated runs with only the code and the quoted decision, and no history, found defects that the building sessions had not: the stream route, the BFF's second trace, a wrong register citation in an ADR note. One bounded question read whole against quoted decision text, with no prior conclusions to anchor on, seems to be the cause; tests sharing the code's assumptions is another.
- Listing files by exact path and asking for them all in the first response cut a run from 12 to 15 API calls to 3 to 7. Reading everything before any analysis may trade depth for cost: Sonnet's AP-002 v2 run cost less than its v1 run but missed a defect v1 had found (one run each).
- Both models once took an empty search as proof that something is absent, once in a folder the run tree had removed. A checklist item, not a model difference.
- A delegated run counts against the same plan limits as the session that starts it, though not in that session's usage figures; the plan's session meter can look high for a cheap session.
- Opus once issued its whole first batch of reads twice in one response, which doubled the run's cost; the summarizer should flag repeated reads.

## Mistakes

- Started a commit message as a Bash heredoc; the guard hook refused it before anything ran, and it was redone with `git commit -F`. The habit the hook exists for, again; no cost beyond one call.
- Told the lead each of about 35 turns re-read the whole context, from the CLI's turn count; the stream showed 12 to 15 API calls with up to 7 parallel reads each. Corrected in the next answer after checking the stream.
- Told the lead the delegated runs would not show in this session's usage. True of the session's cost figure, but the plan's session meter, which the lead was looking at, includes them. The lead's question caught it.
- Wrote the run costs, the ceiling and the control run in dollars in the public spec and in three commit messages, against the relative-cost convention of the spec's own measurements. Caught at session close; the spec is corrected in `1b56f5b`; the commit messages wait for the lead (Handoff).
- The first wording of the batch-read instruction named `analysis-output.md` inside the packets' "Read" section, which the run-tree script takes as a document to keep; the script refused to build the tree before writing anything, and the instruction was reworded.

## Usage

Figures copied by the lead from the Claude Code usage screen; approximate. Relative cost is the screen's cost divided by 2.00; it is a size, not a price.

| Measure | Value |
|---|---|
| Relative cost (this session) | 3.88 |
| API time | 16 minutes |
| Lines added / removed | 177 / 68 |
| Opus 5.5 (main) | 3.4k input, 100.3k output, 18.6m cache read, 252.0k cache write; relative cost 3.88 |
| Haiku 5.5 | 1.2k input, 13 output; relative cost under 0.01 |
| Requests / from cache | 105 / 99% of input tokens |
| Cache misses | none |
| Subagents | none |
| Delegated runs (separate sessions, not in the figures above) | 11 headless runs (one control, ten packet runs), relative cost about 5.14 in all, from each run's own stream log; per run in `WI-AGENT-005` step 2 |
