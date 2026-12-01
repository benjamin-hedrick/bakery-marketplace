> **Status:** In progress · step 1 done 2026-12-01 (the packet method and templates in `docs/method/`, the first four analysis packets; their keys in the lead's private store); next: step 2, the first runs (the models and budget are the lead's to choose)

```
WI ID:                AGENT-005
Title:                Bounded analysis packets, run on several models and scored against answer keys
Type:                 Tooling
Epic:                 EPIC-REPO-OPS
Shared with epic(s):  none
Hat/Owner:            Engineering/Build
Status:               In progress
Size:                 M
Verification class:   V1
ADRs and NFRs affected: none
```

**Context / Why**
The lead's approach (2026-12-01): plan the analysis with Opus and Sonnet, and give a larger model only bounded analysis tasks, because open-ended analysis on a large model is too unfocused to be worth its cost. Writing each task as a packet and running the same packet on several models compares them on the same work. With an answer key and a scoring rule fixed in advance, each run is also an eval: it measures how much of what is already known each model finds, how many of its findings hold up, whether it read what it was asked to, and its relative cost. Confirmed new findings feed the register.

This work item stays fixed. A new packet is one line in the table below, with a sentence of reason if it needs one.

**The method**
- Packets follow [`delegation-packets.md`](../../method/delegation-packets.md) (levels, rules, lifecycle) and [`analysis-packet-template.md`](../../method/analysis-packet-template.md) (the packet, its output format and the key). Unlike build packets, analysis packets are kept: the same version is run on several models.
- The packets (the questions) are public, in `docs/agent-tasks/analysis/`. Their keys, the raw outputs and the scoring sheets are kept in the lead's private store, never in this repository. A packet is pinned to a commit; a change to the packet or a new pin is a new version.

**The process**
1. **The run's tree.** Export the pinned commit with `git archive` into a new scratch folder outside the repository, so there is no git history to read. Then delete every document the packet does not list under "Read": every Markdown file anywhere in the tree except the listed ones (that includes `docs/`, `CLAUDE.md` and the READMEs beside the code), and `.claude/`. The tree then holds the code and the packet's own documents only: no key, register, spec, session file, evidence, design note or assistant rule, several of which name known answers (a check on 2026-12-01 found `CLAUDE.md`, two rules, ADR-0020 and a design note under `docs/architecture/` naming AP-004's known items). The packet itself carries the conventions the run needs.
2. **The run.** One fresh session per model and packet, started in that tree with the packet's text as the prompt, allowed to read, search and write only `analysis-output.md`. The run's relative cost comes from the usage screen, or from the result of a headless run.
3. **Collect.** Copy `analysis-output.md` to `artifacts/agent-tasks/<packet>/<model>-<date>.md` (git-ignored) and delete the tree.
4. **Score.** Against the key (by the lead, or by a planning session the lead checks), for each run:
   - **Known found:** the share of the key's known items a finding matches.
   - **Precision:** confirmed findings over all findings; a matched decoy counts against it.
   - **New:** findings not in the key, each confirmed, refuted or left unverified.
   - **Coverage:** the files in "Read" that the run says it read, and anything it read outside the footprint.
   - **Relative cost**, and findings confirmed per unit of it.
5. **Record.** One evidence record per packet and run set, `docs/evidence/WI-AGENT-005/<packet>-<date>.md`: the key version, a table of runs (model, the scores), and every new finding with its verdict.
6. **Fold back.** A confirmed new finding goes into the key as known (new key version) and, if it needs action, into the register. A candidate the lead rules on becomes known or decoy.

**The packets**

| Packet | Question | Pinned | Key |
|---|---|---|---|
| [AP-001](../../agent-tasks/analysis/AP-001-bff-boundary.md) | Does the BFF, or the customer apps' shared core, hold business rules that ADR-0013 and ADR-0017 give to the C# services? | `d7c2de9` | v1 |
| [AP-002](../../agent-tasks/analysis/AP-002-trace-propagation.md) | Does trace and correlation propagation follow ADR-0016 decisions 1 to 3? | `d7c2de9` | v1 |
| [AP-003](../../agent-tasks/analysis/AP-003-service-auth.md) | Does every service endpoint validate the token and check ownership itself (ADR-0006, ADR-0008, ADR-0018)? | `d7c2de9` | v1 |
| [AP-004](../../agent-tasks/analysis/AP-004-test-only-mechanisms.md) | Which mechanisms outside the test folders exist only so that tests can reach something? | `d7c2de9` | v1 |

**Plan**
1. **Done 2026-12-01.** The method page and templates (adapted from the lead's earlier guide); the four packets and keys.
2. The first runs: AP-002 first (the smallest), on the models the lead chooses, then the others; score and record each.
3. After the first run set: change the method or templates if a run showed a gap; add packets as they are agreed (one line each above). A script for the run's tree if doing it by hand proves error-prone.

**Requirements / Acceptance Criteria**
- Each packet passes the check in `delegation-packets.md`, and its key is not reachable from the run's tree.
- Each run set has an evidence record with the key version, the scores per model and a verdict on every new finding.
- Every confirmed new finding that needs action has a register item.

**Dependencies**
- None. Related: `WI-AGENT-002` and `WI-AGENT-001` (the plugin evals, a different harness: they test skills and hooks, not analysis); [AI collaboration](../../method/ai-collaboration.md).

**Verification**
The evidence records.

**Definition of Done**
See `docs/process/definition-of-done.md`.

**AI-agent suitability**
Full for writing packets and keys, running and pre-scoring; the lead confirms every verdict and chooses the models.

**Interfaces consumed**: none. **Events published/consumed**: none. **Data touched**: none.

**Open Points (working)**
- [ ] Which models, and a cost ceiling per run (the lead).
- [ ] Who scores: the lead, or a planning session whose verdicts the lead checks.
- [ ] Whether the raw outputs are kept beyond `artifacts/` (they may quote code at length; the evidence record keeps the findings).
