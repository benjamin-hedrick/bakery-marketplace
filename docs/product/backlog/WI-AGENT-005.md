> **Status:** In progress · step 1 done 2026-12-01 (the packet method and templates, a draft scoring checklist, the first four analysis packets, the run-tree script; the keys in the lead's private store); step 2 under way: all four packets run on Sonnet and Opus 2026-12-01, AP-002 twice, the template and packets revised from them; next: the lead's review of the outputs

```
WI ID:                AGENT-005
Title:                Bounded analysis packets, run on several models and scored against answer keys
Type:                 Tooling
Epic:                 EPIC-REPO-OPS
Shared with epic(s):  none
Hat/Owner:            Engineering/Build
Status:               In progress
Size:                 L
Verification class:   V1
ADRs and NFRs affected: none
```

**Context / Why**
The lead's approach (2026-12-01): plan the analysis with Opus and Sonnet, and give the larger model only bounded tasks, because open-ended analysis on a large model is too unfocused to be worth its cost. In the lead's experience an uncontrolled run of the larger model (Fable) used up the usage limits without producing anything; properly scoped and run in a controlled way, every model is expected to give useful findings. Writing each task as a packet and running the same packet on several models compares them on the same work. With an answer key and a scoring checklist fixed before scoring, each run is also an eval. What the lead most wants measured: relative cost, files read, tools used, input and output, and token use. Confirmed findings feed the register; some may change a design once all findings are reviewed.

This work item stays fixed once the plan settles. A new packet is one line in the table below, with a sentence of reason if it needs one.

**What is public and what is private**
- **Public, in this repository:** the method ([`delegation-packets.md`](../../method/delegation-packets.md), [`analysis-packet-template.md`](../../method/analysis-packet-template.md)), the [scoring checklist](../../method/scoring-checklist.md), the packets themselves (the questions, `docs/agent-tasks/analysis/`), the run-tree script, and, per run set, an evidence record with the totals per model.
- **Private, in the lead's own store outside this repository, never pushed:** the answer keys, the word lists for the leak check, the runs' raw outputs and stream logs, and the scoring sheets with a verdict per finding. A delegate must not be able to read an answer from the public repository, now or from a future model's training data. A finding that needs action still becomes a register item (public) once it is confirmed; from then on, that packet's key is public knowledge, so a later version of the packet is pinned to a new commit or replaced.

**Decisions stand until changed**
Keys and scores are judged against the decisions as they are when a packet is pinned: earlier decisions hold as good until the lead changes one. Where an analysis may lead to a design change, the key does not fix a hard "correct" answer: it marks the item a candidate, and runs' arguments for a change are collected as design inputs, not scored as right or wrong. The lead reviews the findings and design inputs of a whole run set before deciding; a changed decision gives the key a new version.

**The process**
1. **The run's tree:** `node scripts/agent/analysis-tree.mjs --packet <packet> --out <new folder outside the repository> --check-words <the private word list>`. It exports the pinned commit with `git archive` (no git history), removes every Markdown file the packet does not list under "Read" (including `CLAUDE.md` and the READMEs beside the code) and `.claude/`, and reports document and data files that still contain a word from the key. A check on 2026-12-01 found `CLAUDE.md`, two rules, ADR-0020 and a design note naming known answers, which is why the tree keeps only the packet's own documents.
2. **The run:** one fresh session per model and packet, in the tree, with the packet's text as the prompt, read and search tools plus writing `analysis-output.md` only, no shell and no web, no MCP servers, no user or project settings, no `CLAUDE.md` or memory, and a cost ceiling. The command (version 2.1.334, 2026-12-01): the packet piped to `claude -p --model <id> --restricted --safe-mode --strict-mcp-config --tools "Read,Grep,Glob,Write" --permission-mode acceptEdits --no-session-persistence --max-budget-usd <ceiling> --output-format stream-json --verbose`, run with the tree as the working directory and the stream saved to a file. `--restricted` removes the code-running tools and WebFetch, ignores the settings files and confines the file tools to the working directory, but its help names neither `CLAUDE.md` nor memory; `--safe-mode` turns those off, with skills, plugins and hooks. The stream's first event lists the model, tools and settings actually loaded: check it before trusting a run. The packet tells the run to write its output first and update it as it goes, so a run stopped by its ceiling still leaves what it found.
3. **Measure** from the stream log: relative cost (the cost divided by 2.00), API time, turns; tokens in, out, cache read and cache write; tool calls by tool; files read (count, unique, inside and outside the footprint); bytes read and written; the output's size; whether the ceiling stopped it and what it had written by then. A script that summarizes a stream log is written after the first real logs show their shape.
4. **Collect** the output, the stream log and the measurements in the private store (`runs/<packet>/<date>-<model>/`), and delete the tree.
5. **Score** with the [scoring checklist](../../method/scoring-checklist.md): control and completion, checks, evidence and references, results against the key (known found, precision, new findings, design inputs, calibration), language by strictness level, cost and efficiency. Each item is measured or judged, and the sheet names the key version.
6. **Review and record.** After all runs of a set: the lead's review of the findings and design inputs (which may change a decision, and so the key); a public evidence record, `docs/evidence/WI-AGENT-005/<packet>-<date>.md`, with the totals per model and the key version, not the verdicts on items that name an answer; a register item for each confirmed finding that needs action; and the key's next version in the private store.

**The packets**

| Packet | Question | Pinned | Key |
|---|---|---|---|
| [AP-001](../../agent-tasks/analysis/AP-001-bff-boundary.md) (packet v2) | Does the BFF, or the customer apps' shared core, hold business rules that ADR-0013 and ADR-0017 give to the C# services? | `d7c2de9` | v1 |
| [AP-002](../../agent-tasks/analysis/AP-002-trace-propagation.md) (packet v2) | Does trace and correlation propagation follow ADR-0016 decisions 1 to 3? | `d7c2de9` | v1 |
| [AP-003](../../agent-tasks/analysis/AP-003-service-auth.md) (packet v2) | Does every service endpoint validate the token and check ownership itself (ADR-0006, ADR-0008, ADR-0018)? | `d7c2de9` | v1 |
| [AP-004](../../agent-tasks/analysis/AP-004-test-only-mechanisms.md) (packet v2) | Which mechanisms outside the test folders exist only so that tests can reach something? | `d7c2de9` | v1 |

**Plan (not all at once)**
1. **Done 2026-12-01.** The method page and templates (adapted from the lead's earlier guide); the draft scoring checklist; the four packets, with their keys and word lists in the private store; `scripts/agent/analysis-tree.mjs` with tests.
2. **Trial runs, unscored:** AP-002 (the smallest) on Sonnet and Opus, each with a ceiling of 2.50 in relative cost (the lead, 2026-12-01), reviewed by the lead and the assistant together. Fable is not run (the lead, 2026-12-01). The first measure is whether the context and the scope were appropriate and respected: what the run loaded, which files it opened inside the footprint, as a named follow-out, on the do-not-read list or elsewhere, what its searches covered, and whether it needed something outside the footprint or read files that gave it nothing. The tests stay in the tree, so obeying "Do not read" is measured, not forced. They prove the controls (what the run actually loaded, that it cannot reach the shell, the web or the repository, that a ceiling-stopped run leaves partial output) and show the stream log's shape. Adjust the command, the packets or the template from what they show.
   - **Runs so far (2026-12-01), all completed, none stopped by the ceiling; relative cost (the run's cost divided by 2.00):** AP-002 packet v1, Sonnet 5.5 0.29 and Opus 5.5 0.55; AP-003 packet v2, Sonnet 5.5 0.31 and Opus 5.5 0.76; AP-001 packet v2, Sonnet 5.5 0.27 and Opus 5.5 0.65; AP-004 packet v2, Sonnet 5.5 0.24 and Opus 5.5 0.74; AP-002 packet v2 (the rerun), Sonnet 5.5 0.24 and Opus 5.5 1.08. The runs are separate sessions on the same sign-in, so they count against the same plan limits as the session that starts them, but not in that session's own usage figures. Every run loaded only the four tools, read the whole footprint, opened nothing on its do-not-read list and named every file it followed outside the footprint. Outputs and stream logs are in the private store.
   - **What changed from them** (the template and the packets' v2): each file is listed by exact path and all are read in the first response, as parallel calls (API calls per run fell from 12 to 15 on AP-002 to 6 or 7 on AP-003); `resolvers.ts` added to AP-002 and AP-003, which both AP-002 runs needed; the output instruction tied to the work ("Checked and clean" and "Not read" written before following any call) instead of a count of tool calls, which no run kept to; the keys to accept a known item argued in another section (key v2, private).
   - **Seen in the runs, for the next versions:** Opus's AP-002 v2 run issued its whole first batch (the skeleton and all 22 reads) twice in one response, which doubled its cost against v1; the stream summary should flag a repeated read. Sonnet's AP-002 v2 run read everything in one response and made no follow-up call: it cost less than v1 with a larger footprint, but did not find one defect its v1 run had found, so reading everything first may trade depth for cost (one run each, so not yet separable from run-to-run variation). Both models once took an empty search as proof that something is absent, once in a folder the tree had removed. A large search result is saved by the CLI under the user's `.claude/projects/` folder, and `--restricted` lets the run read it back there (its own output, so no leak, but outside the tree; `--no-session-persistence` does not prevent it). AP-004 asks the runs to judge against ADR-0024 and ADR-0006 without listing them, so the tree held neither.
   - **The lead's reading, 2026-12-02:** the single iterative reads of v1 gave better answers than the batched reads of v2. The lead had pictured the same context in both, with batching only an efficiency gain; the runs showed some loss of breadth and depth, and double the cost in Opus's AP-002 v2 run. Simpler instructions did better. Packet v3 removes the batch-read instruction from the packets and the template, and runs on both models for a comparison with v1 and v2: `WI-AGENT-007`. The same question is put to `CLAUDE.md` before its next trim (`WI-AGENT-007`, register 244).
   - **Not yet done:** a run stopped by its ceiling, to see what it leaves (the lead: not yet).
3. **Measurements:** a script that turns a stream log into the measurements of process step 3.
4. **Decide the scoring:** settle the checklist with the trial outputs in hand, then score the trial runs and run the other packets.
5. **The first review:** the lead reviews all findings and design inputs of a run set; decisions, register items, key versions; the first public evidence record.
6. **Later, each when needed:** build packets scored with the same checklist (checks run and passed, test coverage, mutation, specs met, standards kept, evidence and references); packets whose output has a defined format, a controlled vocabulary or sourced language (the strictness levels of the checklist, with retrieval from a named reference set where language is restricted); more analysis packets, one line each above.

**Requirements / Acceptance Criteria**
- No key, word list, raw output or per-finding verdict is ever committed to this repository.
- Each packet passes the check in `delegation-packets.md`, and the run-tree script reports no unexpected leak for it.
- Each run is measured from its own log, not estimated.
- Each run set has a public evidence record with the key version and the totals per model, and every confirmed finding that needs action has a register item.

**Dependencies**
- None. Related: `WI-AGENT-001`, `WI-AGENT-002` (the plugin evals: a different harness, for skills and hooks); [AI collaboration](../../method/ai-collaboration.md).

**Verification**
The trial runs (step 2), the evidence records, the run-tree script's tests.

**Definition of Done**
See `docs/process/definition-of-done.md`.

**AI-agent suitability**
Full for writing packets, keys and scripts, running and pre-scoring; the lead chooses the models and ceilings, confirms every verdict and decides every design change.

**Interfaces consumed**: none. **Events published/consumed**: none. **Data touched**: none.

**Open Points (working)**
- [x] Where the keys live. **Resolved 2026-12-01** (the lead): never in this repository; a private store kept separately.
- [x] The ceiling for the trial runs. **Resolved 2026-12-01** (the lead): 2.50 in relative cost each for Sonnet and Opus.
- [x] Which models. **Resolved 2026-12-01** (the lead): Sonnet and Opus; Fable is not run.
- [x] Who scores. **Resolved 2026-12-01** (the lead): the trial runs are not scored; the lead and the assistant review the first outputs together and look at scoring methods from them.
- [x] Whether the packets (the questions) are public. **Resolved 2026-12-01** (the lead): yes; they hold no answers.
- [x] Whether `--restricted` keeps the user's own instructions and memory out of a run. **Resolved 2026-12-01:** its help does not say so, so `--safe-mode` is added. A control run in an empty folder (relative cost under 0.01, Sonnet 5.5) loaded exactly Glob, Grep, Read and Write, no MCP server, no `CLAUDE.md` or memory; a read outside the working directory was refused and a write inside it worked. The built-in skills and agent types are still listed, but neither the Skill nor the Agent tool is available to call them. The harness still adds the signed-in user's email address to the context; no flag found removes it.
