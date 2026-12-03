> **Status:** Ready · written 2026-12-02 from the lead's direction the same day: separate the eval work into one folder that can become its own repository, make packet v3 without the batch read, and eval `CLAUDE.md` before it changes again; the folder's layout and the `CLAUDE.md` eval cases are the lead's to agree. Approved by the lead the same day, who expects some of it may need exploring together before it settles

```
WI ID:                AGENT-007
Title:                The evals in one folder ready to become their own repository; packet v3; a baseline eval of CLAUDE.md
Type:                 Tooling
Epic:                 EPIC-REPO-OPS
Shared with epic(s):  none
Hat/Owner:            Engineering/Build
Status:               Ready
Size:                 M
Verification class:   V1
ADRs and NFRs affected: none
```

**Context / Why**
The lead, 2026-12-02: the evals will soon be a repository of their own; for now they are organized and separated inside this one. The analysis runs of 2026-12-01 (`WI-AGENT-005` step 2) went against the expectation behind packet v2: the lead expected batched reads to give the same context more cheaply, but the single iterative reads of v1 gave the better answers. Batching lost breadth and depth (Sonnet's AP-002 v2 run missed a defect its v1 run found), and Opus's AP-002 v2 run issued its whole first batch twice and cost about double its v1 run. Simpler instructions did better. The same question applies to `CLAUDE.md`: its next trim (`WI-AGENT-004`) should be measured against a baseline taken first.

**What exists** (eval-related files, 2026-12-02)
- Analysis packets: `docs/agent-tasks/analysis/AP-001` to `AP-004`; the method and templates in `docs/method/` (`analysis-packet-template.md`, `delegation-packets.md`, `delegation-packet-template.md`, `scoring-checklist.md`); `scripts/agent/analysis-tree.mjs`.
- Plugin and skill evals: `scripts/agent/run-plugin-evals.mjs`, `summarize-plugin-evals.mjs`, the guard hook plugin's evals (`scripts/agent/bakery-guard/evals/`), the skills' evals (`.claude/skills/pre-push/evals/`, `.claude/skills/session-close/evals/`).
- Evidence: `docs/evidence/WI-AGENT-001/`, `WI-AGENT-002/`; the answer keys, word lists, raw runs and the draft stream summarizer are in the lead's private store and stay there.

**Requirements**
1. **One folder** (proposed: `evals/` at the root) holding what is about the method of evaluating, not about this product: the run and summarize scripts, the tree script, the packet and scoring templates, the packets (they name bakery paths and pin a bakery commit: bakery is their target), and a README that says what moves out and what stays. The skills' and the guard plugin's own evals stay beside what they test. Nothing in `evals/` reads a bakery file except as the target of a run, so the folder can be split out with its history (`git subtree split` or `git filter-repo`).
2. **Packet v3** for the four packets and the template: the batch-read instruction removed (read the listed files as the work needs them); the lesson recorded in `WI-AGENT-005` and as a candidate lesson; runs of v3 on Sonnet and Opus compared with v1 and v2.
3. **A baseline eval of `CLAUDE.md`** before it changes again: a small set of cases, each a prompt in a scaffolded copy of the repository, graded on whether the session does what `CLAUDE.md` asks (for example: run the resume script; refuse to push unasked; put an unreconciled finding in the register; report passed, failed and not run separately), run with the current file and with no `CLAUDE.md`, on two models. The cases are agreed with the lead first.
4. The runs' costs in relative cost only; dollar figures stay private.

**Out of scope**
- The new repository itself (later; the lead creates it).
- Trimming `CLAUDE.md`: `WI-AGENT-004`, after the baseline.

**Dependencies**
- Blocked by: the lead's agreement on the folder layout and the `CLAUDE.md` cases.
- Blocks: `WI-AGENT-004` step 2 (the trim measured against the baseline).

**Definition of Done**
See `docs/process/definition-of-done.md`. Done when the folder exists with its README, the scripts run from it, packet v3 has run on both models with an evidence record, and the `CLAUDE.md` baseline is recorded.

**AI-agent suitability**
Full for the move and the scripts; the cases, the keys and the verdicts are the lead's.

**Open Points (working)**
- [ ] The folder's name and layout (the lead).
- [ ] The `CLAUDE.md` eval cases (the lead).
