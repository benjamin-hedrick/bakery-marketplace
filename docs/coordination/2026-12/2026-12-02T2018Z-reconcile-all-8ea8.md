---
kind: reconcile
branch: all
head: 125b470e
covers: [docs/sessions/2026-12/2026-12-01T0113Z-feature-agent-method-b267.md, docs/sessions/2026-12/2026-12-01T0228Z-feature-agent-method-fcef.md, docs/sessions/2026-12/2026-12-01T1318Z-feature-agent-method-e85e.md, docs/sessions/2026-12/2026-12-02T0340Z-feature-agent-method-96ae.md]
status: applied
---

# Reconcile 2026-12-02: the four `feature/agent-method` sessions (2026-11-30 to 2026-12-01)

The first reconcile (`docs/method/working-cycle.md`, step 1). It proposes; it changed nothing else. The tracker (GitHub Issues) is not set up and `gh` is not signed in, so proposed issues have nowhere to go yet: until then, the grooming decides whether each becomes a spec, an open point or a register item.

## Read

- The four session files, in full (listed in `covers`).
- `git log` from `4223d730` to `1e1d4780` on `origin/main` (the branch as merged), subjects in full.
- Where the sessions pointed: the banners and open points of `WI-AGENT-001` to `WI-AGENT-005`; register 174, 201 (its end), 243; ADR-0016 line 77; `git ls-remote` for the two remote branches the sessions named; `git branch`.
- Not read: the specs' bodies beyond their banners and open points, the analysis outputs (in the lead's private store), the commits of this branch (`feature/security-fixes-and-reorg`; no session file covers it yet).

## Done

- `WI-AGENT-001` (the guard hook) and `WI-AGENT-002` (the `pre-push` and `session-close` skills): Done, as the sessions recorded.
- `WI-AGENT-003` step 1: the session file format, `resume.mjs`, the adjusted `session-close`; in use since (these four files).
- `WI-AGENT-004` steps 1 and 2: `CLAUDE.md` trimmed (8,999 to 5,947 bytes), six path-scoped rules; what lived only in memory moved into the repository.
- `WI-AGENT-005` steps 1 and 2: the packet method and templates, four analysis packets, `analysis-tree.mjs`, trial runs of all four on Sonnet 5.5 and Opus 5.5 (Fable not run, the lead's decision).
- The assistant's memory refactored to private details and working preferences (2026-11-30); register 243 written from a finding that lived only in memory.
- Housekeeping the sessions left open, now done: the 16 obsolete local branches deleted (only `main` and this branch remain); `origin/feature/pipeline-followups` and `origin/feature/agent-method` are gone from the remote (`ls-remote` shows neither).
- The branch merged to `main`; its last commit there is `1e1d4780`, the end of R2 (`plan.md`).

## In progress

- `WI-AGENT-003`: step 2 (a fresh resume on another model; the `session-close` eval cases still test the old usage record), step 3 (the cost view, the freeze, `usage-totals.mjs`), step 4.
- `WI-AGENT-004`: step 3 (see a path-scoped rule load). See R20261202-1: the evidence may now exist.
- `WI-AGENT-005`: step 5, the lead's review of the run outputs. The lead's reading of 2026-12-02 is in the spec (single iterative reads beat batch reads; packet v3 moved to `WI-AGENT-007`).

## Blocked

- Register 243 (ADR-0016 decision 3 against the web server's span) waits on the `WI-AGENT-005` review of AP-002 (the lead leans to changing the code).

## Decisions waiting on the lead

1. **The review of the analysis outputs** (`WI-AGENT-005` step 5) and with it: the unconfirmed findings the runs raised (the stream route `/api/graphql-stream` starts no trace and forwards the browser's trace headers; without an OTLP endpoint the JSON route forwards the caller's `traceparent`, both checked against the code by the assistant; the browser's `tracestate` and `baggage` pass; the BFF's second trace; AP-003's app-only token and partition scoping as ownership; AP-001's client copies of ordering's rules; AP-004's test counters and the missing deployment guard on `ENABLE_TEST_HOOKS` and `GRAPHQL_EXTRA_FORWARDED_HEADERS`). None has a register item yet, by the spec's design.
2. **Register 243**, after that review.
3. **The dollar figures in commit messages** (session 2026-12-02T0340Z: "reword before the push or leave"): not reworded; they reached `main` (R20261202-3).
4. **`WI-AGENT-002`'s last open point:** whether the skills trigger reliably in live sessions. Whether `pre-push` fired at the `feature/agent-method` push cannot be told from these sessions (no session file covers the push).
5. **`WI-AGENT-003`'s open points:** a `resume` skill or not; `usage-totals.mjs` reused or removed.

## Surprises and mistakes

- **Session heads do not survive the merge.** The heads the four files name (`88992e0`, `3654de7`, `1633256`, `677682a`) and the commit ids in their handoffs are not on `main`: the branch was rebased when merged, so `main` has new ids. Matched by subject: `88992e0` is `8dab0a12`, `3654de7` is `2bbb21e8`, `1633256` is `5b687953`, `677682a` is `f8cdb25d`; the branch ends at `1e1d4780`. The old ids still resolve locally only. `resume.mjs` and this reconcile key on `head` (R20261202-4).
- **The shell habit, twice more:** a `node -e` here-string edit (2026-12-01T0113Z) and a heredoc commit message refused by the hook (2026-12-02T0340Z). The case for the hook extension (R20261202-5).
- **Unverified claims, four times:** a banner saying "re-evaluated" before any re-evaluation; an unchecked sentence in the register 243 draft; "about 35 turns re-read the whole context"; "delegated runs will not show in usage". All caught, by rereading or by the lead.
- **Leaks caught before a push:** the answer keys committed beside the packets (the lead caught it; amended before any push); the first run-tree design kept documents that named the answers (the assistant's leak check).
- **A chained command** (`&&` and `;` around a delete) ran a search in the repository root; nothing changed.
- **Register 201 stopped at 2026-11-30:** from 2026-12-01 the mistakes are in the session files only. Not a mistake; a change of record that nothing states (R20261202-7).

## Candidate lessons

From the four files, for the lessons review (where lessons go is `WI-AGENT-008`, D7):

1. A generator that reads `git ls-files` must run after new files are staged; test fixtures use made-up work item ids.
2. Notes outside the repository hold findings that never reach it (41 memory notes held one, register 243): the "nothing only in memory" check at each close.
3. A banner flip changes `TRACEABILITY.md` as well as `STATUS.md` (now moot: both are regenerated before a pull request, D3).
4. The repository's own documents carry known answers; an eval tree keeps only the documents its packet lists.
5. A key in a public repository leaks even when every run tree is clean.
6. Memory notes go stale unseen; moving one into the repository is the moment to check each line against the code.
7. Git Bash's `tar` reads `C:` as a remote host.
8. Isolated runs with only the code and the quoted decision found defects the building sessions had not.
9. Reading everything before any analysis may trade depth for cost (the lead's reading of 2026-12-02 confirms the direction).
10. An empty search is not proof of absence.
11. Delegated runs count against the same plan limits as the session that starts them.
12. A repeated batch of reads doubled one run's cost; flag repeated reads.

## Proposed changes

| Id | Kind | Change | Why (source) |
|---|---|---|---|
| R20261202-1 | status | Close `WI-AGENT-004`'s step 3 open point and set the spec Done: in the 2026-12-02 session on `feature/security-fixes-and-reorg`, `.claude/rules/front-door.md` and `.claude/rules/docs.md` were loaded into the session when files under their paths were read or edited (the harness showed their contents). The lead confirms the evidence is enough. | `WI-AGENT-004` open point; this session |
| R20261202-2 | fix | ADR-0016 line 77 cites register 36 for the C# services' `OTEL_EXPORTER_OTLP_PROTOCOL` hazard; the run found it is register 82 (register 36 is the Node tiers' hand-rolled OTLP export). A dated correction note on ADR-0016, not a rewrite. | 2026-12-02T0340Z, AP-002 finding, checked by the assistant |
| R20261202-3 | new register item, or a note on an existing one | Dollar figures in public commit messages on `main` (`af65b95e` three, `8330ffe4` one, `37b0ce2b` one, and three of 2026-11-30): the lead decides to accept them, as with the old employer-name commits (history not rewritten), and the item records it. | 2026-12-02T0340Z handoff; `git log` |
| R20261202-4 | new issue (or a `WI-AGENT-003` open point) | Session heads after a rebase merge: `session-close` and `resume.mjs` should say what `head` means once a branch is merged (a commit subject to match, or the reconcile recording the merged id). | Surprise above |
| R20261202-5 | new issue (`WI-AGENT-001` extension) | Build the decided guard hook extension (multi-line inline interpreter scripts and `<<<` here-strings, Bash only), with eval cases. | `WI-AGENT-001` open point; two repeats in these sessions |
| R20261202-6 | new issue (`WI-AGENT-003` step 2) | The fresh resume on another model, and the `session-close` eval cases rewritten for the session file. | `WI-AGENT-003` open points; all four handoffs |
| R20261202-7 | status (grooming) | Register 201: record that mistakes are kept in the session files from 2026-12-01, and decide whether 201 closes or summarizes them at each reconcile (part of the register reorganization, `WI-AGENT-006`). | Register 201 ends at 2026-11-30 |
| R20261202-8 | plan impact (grooming) | Schedule the `WI-AGENT-005` output review; register 243 and the unconfirmed findings (decision 1 above) follow it, and may feed register 244's BFF review. | 2026-12-02T0340Z |
| R20261202-9 | plan impact (grooming) | The twelve candidate lessons above go to the lessons review once `WI-AGENT-008` and D7 decide where lessons live. | All four files |

## Applied

2026-12-02: the lead approved all nine ("put them where you recommend"). Applied by hand, as the tracker is not set up:

| Id | Where |
|---|---|
| R20261202-1 | `WI-AGENT-004` set Done: banner, header and the step 3 open point resolved with this session's evidence |
| R20261202-2 | ADR-0016: a dated correction note at the bottom; the note of 2026-11-22 left as written |
| R20261202-3 | Register 247, Accepted: the six commits named, history not rewritten |
| R20261202-4 | `WI-AGENT-003`: a new open point with the id mapping and a recommended fix, decided with step 2 |
| R20261202-5 | `WI-AGENT-010` (Ready), split from `WI-AGENT-001`'s open point (now pointing to it); a line in the epic catalog |
| R20261202-6 | `WI-AGENT-003`: already its step 2 open point; a line confirming it, no new item |
| R20261202-7 | Register 201: a dated update (mistakes now in session files and reconcile records; the item stays Open as the umbrella until the register reorganization decides) |
| R20261202-8 | `plan.md`: M6 includes the output review; a revision-log line |
| R20261202-9 | `WI-AGENT-008`: an open point pointing to this record's candidate lessons |

The four session files roll off to `docs/history/sessions/2026-12/` after this (step 3).
