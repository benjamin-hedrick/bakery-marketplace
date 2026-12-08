> **Status:** In progress · written 2026-12-02 from the lead's direction the same day; the lead's first answers to D1 to D7 recorded the same day ("Decisions recorded"); D3 done; step 2 drafted the same day ([`plan.md`](../plan.md), Draft, for the lead's review); the D6 design drafted the same day ([`working-cycle.md`](../../method/working-cycle.md), Draft), the lead's answers on it, and the reconcile step built (the `reconcile` skill, `scripts/docs/reconcile.mjs`, two eval cases, [run 2026-12-02](../../evidence/WI-AGENT-006/skill-evals-2026-12-02.md) on two models) with the grooming and release checklists. D7 decided the same day and `docs/history/` organized by kind (`WI-AGENT-008`); the roll-off built (`reconcile.mjs --roll-off`); the release tags `r1` and `r2` pushed. From the reconcile of 2026-12-02, applied the same day: `reconcile.mjs` finds records and session files by their heads on the branch's history, the tables are regenerated at a reconcile's apply step (D3 note), and the `pre-pr` eval case rerun with its fixed grader (every check passed on both models). Register 246's rule written as architecture principle 6 on 2026-12-03. Three reconcile records so far, all over real session files (2026-12-02, twice, and 2026-12-08). Next: the lead's review of `plan.md` (D4), then the tracker (D1) and step 3's trial of ten register items; the lead schedules this repository's next work after the planning for the next iteration (2026-12-05)

```
WI ID:                AGENT-006
Title:                One explicit set of planning and tracking artifacts, and the working cycle that keeps them current
Type:                 Process
Epic:                 EPIC-REPO-OPS
Shared with epic(s):  none
Hat/Owner:            Manager/Lead
Status:               In progress
Size:                 L
Verification class:   V0
ADRs and NFRs affected: none
```

**Context / Why**
The lead, 2026-12-02: the plan, the backlog and the day-to-day tracking are spread over several mixed documents that change often. Day-to-day tracking should work like issues or Jira items, apart from the documents that describe the product. Process and history artifacts should stay in this repository while they are made, reviewed and reconciled, then roll off. Coordination in AI sessions differs from a team's agile practice, so the design combines the two rather than copying either.

**What exists, 2026-12-02** (sizes from the files, commits from `git log --since=2026-11-01`)

| Artifact | Holds | Size | Commits since 2026-11-01 |
|---|---|---|---|
| `docs/governance/open-items-register.md` | 243 items: 76 Open, 14 Tracking, 15 Deferred, 8 Accepted, 130 Resolved; more than 40 different `Type:` labels | 428 KB; Resolved items 248 KB; 13 items over 4 KB hold 86 KB (item 201 alone 23 KB) | 260 |
| `STATUS.md` (generated) | every spec's and ADR's banner, register counts | 43 KB | 228 |
| `TRACEABILITY.md` (generated) | each item's status and the evidence files that name it | 20 KB | 144 |
| `epic-catalog.md` | the epics and their items | 45 KB | 55 |
| `current-plan.md` | built, in flight, next | 9 KB | 51 |
| Specs `WI-*.md` | 141 specs; the banner on line 1 is the status | | |
| Also | `PARKING-LOT.md`, the gap catalog (3 files, 43 KB), session files (`docs/sessions/`) | | |

The product and project plan exists in pieces: `vision.md` (problem, principles, out of scope for v1), `scope.md` (the feature list with an MVP and MVP-lite legend and a state per feature, refreshed 2026-11-08), `roadmap.md` (now, next, later, refreshed 2026-11-08), `demo-milestones.md` (M1 to M3 done, M4 built, M5 named and not scoped), `okrs.md`, `personas.md`, `docs/management/project-plan.md` (phases 0 to 7), the slice-1 snapshots (2026-10-29, not maintained) and the portfolio-slice plans (10 files, checked 2026-10-30). **Missing:** releases (MVP is a label on features, not a release with a content list and a date or milestone), and one high-level plan: roadmap, milestones and phases are three separately kept views of the same work.

**Proposed: the set of artifacts.** Each has one job and one rate of change.

| Layer | Artifact | Job | Changes |
|---|---|---|---|
| Plan | `docs/product/plan.md` (new) | Releases (MVP, then later versions), the features in each, the milestones, the epics behind them | At grooming, by the lead, with a dated revision line |
| Plan | `vision.md`, `personas.md`, `okrs.md` | Why and for whom | Rarely |
| Decisions | ADRs | Unchanged | Dated notes |
| Design | Specs `WI-*.md` | The design contract for work that needs one: written before Ready, rewritten to as-built | When designed and when built; the banner keeps the design state only (D3) |
| Tracking | The tracker (D1) | Every unit of day-to-day work: tasks, defects, gaps, open decisions, the open register items; a kind label and a milestone on each | Daily, outside the files |
| Sessions | Session files | One session's handoff, decisions, lessons, mistakes, usage (exists) | Each session; rolled off once reconciled (D6, D7) |
| Reconcile | Reconcile record (new) | The coordinator's summary across sessions (below) | Each reconcile; rolled off with the sessions |
| Method | `docs/method/` | This repository's implementation of the process; stays (the lead, 2026-12-02) | When a practice changes |

Retired once `plan.md` is accepted (to history, D7): `roadmap.md`, `demo-milestones.md`, `docs/management/project-plan.md`, `current-plan.md`, the slice-1 and portfolio-slice plans, the gap catalog and the parking lot (their open rows become tracker items), the register as a working file (D2), and `STATUS.md` and `TRACEABILITY.md` as committed files (D3).

**Proposed: the working cycle**

```mermaid
flowchart LR
  P[Plan: releases, milestones] --> B[Backlog: tracker items per milestone]
  B --> S[Session: execute, or delegate a bounded packet]
  S --> R[Reconcile: the coordinator's summary]
  R --> G[Grooming, with the lead]
  G --> B
  G --> P
  F[Feedback: lessons and mistakes, analysis and eval runs, code reviews, plan or market changes] --> G
```

1. **Plan:** the lead sets releases and milestones.
2. **Backlog:** tracker items under a milestone; an item that needs a design gets a spec before it is Ready.
3. **Session:** works one item or one branch theme, or delegates a bounded packet; ends with its session file.
4. **Reconcile, the coordinator step** (a new skill, the role of a stand-up): reads the session files since the last reconcile, the commits and the tracker, and writes a short record: done, in progress, blocked, decisions waiting, surprises, and the tracker updates it proposes (new items, status changes, closures). The lead approves; the assistant applies them; the reconciled session files are marked and later roll off.
5. **Grooming, together:** at a milestone or when the reconciles have gathered enough: re-rank, split and close items; revise the plan when the feedback says so.

What differs from a team's agile practice: the stand-up is a written reconcile prepared by the assistant and approved by the lead, not a meeting; the unit is a session, not a day; one branch is in progress at a time; a Ready item carries the context a fresh session needs, because sessions have no memory of each other; delegation is a packet with a bounded footprint (`WI-AGENT-005`).

**Decisions for the lead**
- **D1, the tracker.** (a) GitHub Issues with a Projects board, recommended: what the register's header always meant it for, visible with the public repository, linked to commits and pull requests, read and written with `gh`; it needs `gh auth login` on this machine, and every item is public. (b) Azure Boards: beside the pipelines and can be private, but not visible to a reader of the repository. (c) One file per item in the repository with a generated index: no outside tool, but the churn stays in the repository.
- **D2, the register.** Freeze it. Open, Tracking, Deferred and Accepted items (113) are rewritten to their current state, without the dated narrative, as tracker items that cite their register number; Accepted risks could go to `docs/management/risk-register.md` instead. Resolved items (130) roll off with the history. The file keeps a pointer. This changes the rule that register items are never deleted (`.claude/rules/docs.md`, `register-item-template.md`).
- **D3, status.** Spec banners keep the design state only (Proposed, Ready, Built, Superseded, Obsolete); the state of the work is in the tracker. `STATUS.md` and `TRACEABILITY.md` stop being committed: generated on demand, and the checks that use them change.
- **D4, the plan.** `plan.md` replaces the documents listed above; it is drafted and reviewed before anything retires.
- **D5, the releases.** What MVP (v1) contains and what follows is a product decision; the draft proposes one from `scope.md`'s legend and the state of each feature.
- **D6, the cadence.** A reconcile at each pull request, at each session close, or every few sessions; grooming at each milestone or on request.
- **D7, where rolled-off files go:** decided with `WI-AGENT-008`. 2026-12-02: `docs/history/` in this repository for now (the lead: the organization first, then a copy and purge); the options for the later destination are compared in [the D7 options](../../evidence/WI-AGENT-008/d7-options-2026-12-02.md). **Decided 2026-12-02 (the lead):** the recommendation (history organized by kind here now, a private archive repository later, distilled lessons into the practice repositories separately); `docs/history/` reorganized the same day.

**Decisions recorded** (the lead, 2026-12-02)
- **D1:** GitHub Issues. Set up after the other decisions are worked through, unless something is blocked by it.
- **D2:** agreed. The register's items leave this repository for a second one: out of here, not gone, because lessons can still be mined from them. Found the same day: live files cite register items by number 1,259 times (411 in code, script, infrastructure and pipeline comments), so the numbers must stay resolvable after the move: either this repository keeps a small index (number to tracker issue or archive), or the citations are rewritten as items move. To choose with the plan.
- **D3:** agreed in direction, with a second part to decide: regenerate `STATUS.md` and `TRACEABILITY.md` only occasionally, or remove them; the lead is not yet sure what removing them loses. The facts: the scripts are documented in their own headers, in `docs/operations/scripts.md` (the docs table) and in `.claude/rules/docs.md`; both run with `--check` in the pipeline's docs job and in `node scripts/ci/node-gates.mjs`. `status.mjs --check` also validates every spec banner against its header and each epic's banner against its items; that check is worth keeping either way, and only the committed table is in question. `STATUS.md` is linked from 72 live files, `TRACEABILITY.md` from 18. Removing them would lose a status table readable on GitHub without running anything, the register counts, and the list of Done items that no test or evidence record names (17 of 58 today); it would end their churn (228 and 144 commits since 2026-11-01). A middle option: keep the banner check on every change, and write the tables only at a reconcile or a release. **Decided (the lead, 2026-12-02): the middle option**, because the tables are already calculated and the work reconciles at each pull request through these changes; each table's header says when it is updated. **Done the same day:** `status.mjs --banners` (the banner and header checks without the table), run by `node-gates` instead of the two table checks; the tables regenerated before each pull request (the `pre-push` skill) and still checked by the pipeline's `docs` job; the notes in both tables' headers and in `.claude/rules/docs.md`, `scripts.md`, `quality-gates.md`, `definition-of-done.md`, `rule-authoring.md` and `document-lifecycles.md`. **Note 2026-12-02 (R20261203-3, approved by the lead):** "at a reconcile" means the reconcile's apply step (step 2 of `working-cycle.md`), which regenerates both tables after the approved changes; the reconcile itself (step 1) writes only its record. The texts that said "at a reconcile" now say so.
- **D4:** draft, analyze and prepare the plan before anything retires.
- **D5:** the first releases are retroactive: the locally runnable product, then the extended, testable features. The next release target comes from mapping the planned features. Drafted in `plan.md`. Later the same day: R2 is complete (functional scope met; adjustments and minor defects accepted and handled in M6), R3 is M6 and M7, the admin's screens are deferred, and **each release ends with a git tag**, a step to add to the working cycle. The lead's reflection: starting 100% in one repository and 100% AI-generated, with no outside tool such as Jira, was good for a rapid prototype, and looking back it holds lessons to take away (register 244, the practices list).
- **D6:** design the steps as separate concerns, each able to run on its own: summarizing the sessions (reconcile), applying approved tracker updates, rolling off reconciled session files, grooming, and revising the plan. Which of them run together is a business, process and audit decision made afterwards, accounting for the reasonable combinations. The lead's starting point: not every session; a reconcile before each pull request; grooming weekly.
- **D7:** a separate repository. Whether it is a new one or the material breaks out into the process and AI-collaboration repositories is reviewed first: a separate repository removes every dependency and gives freedom, but the options are compared before taking the easy route (`WI-AGENT-008`).

**Steps, after the decisions**
1. The decisions recorded here.
2. `plan.md` drafted from the existing pieces, for review.
3. A trial: ten open register items moved to the tracker, and one reconcile run over real session files.
4. The rest moved and the register frozen; `CLAUDE.md`, `.claude/rules/docs.md`, `register-item-template.md`, `document-lifecycles.md` and `docs/sessions/README.md` updated.
5. The reconcile skill, with evals like the `pre-push` skill's; the session archive (`WI-AGENT-003` step 4) folds into it. **Evals run 2026-12-02** (the lead: a baseline on Sonnet and Opus, each within a ceiling of relative 2.50): with the skill every check passed on both models; without it both models closed register 12 when asked in two of three runs. One grader fault found and fixed (an `llm` grader cannot read a file; now a regex). The `pre-push` cases rerun after its edits, unchanged in result. [Evidence](../../evidence/WI-AGENT-006/skill-evals-2026-12-02.md).
6. The replaced documents retired.

**Out of scope**
- Moving files to another repository: `WI-AGENT-008`.
- The eval of `CLAUDE.md`: `WI-AGENT-007`.
- The design and code review: register 244.

**Dependencies**
- Blocks: `WI-AGENT-003` steps 3 and 4 (the plan's "In flight" section and the archive fold into this item).
- Blocked by: the lead's decisions D1 to D7.
- Overlaps, to be folded in or closed when D1 and D2 are made: `REPO-002` in the epic catalog and register 12 (a GitHub Projects board, planned in September 2026, never created; D1 option (a)); `WI-REPO-003` (Deferred: review how deferred items, notes, ideas and delegated findings are captured; this item is that review).

**Definition of Done**
See `docs/process/definition-of-done.md`. Done when the tracker holds the open items, the plan is accepted, one reconcile and one grooming have run on it, and the rules name the new artifacts.

**AI-agent suitability**
Partial: drafting, moving and the skill are agent work; D1 to D7, the plan's content and every grooming decision are the lead's.

**Open Points (working)**
- [ ] D1 to D7 (the lead).
