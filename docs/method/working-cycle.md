# The working cycle: separate steps, combined by cadence

> **Status:** Draft · 2026-12-02 (`WI-AGENT-006` D6), for the lead's review. Nothing here is built yet beyond the session close; the tracker is GitHub Issues (D1) and not yet set up. The lead's starting cadence: not every session; a reconcile before each pull request; grooming weekly.

The cycle that keeps the plan, the tracker and the repository current is split into **separate steps**. Each step has one job, its own inputs and outputs, its own trigger, and leaves its own record, so each can run alone, be repeated safely, and be audited. **Which steps run together is decided separately** (the cadences below), as a process and audit choice, and can change without changing the steps.

## The steps

| # | Step | Job | Reads | Writes | Approves | Repeat-safe |
|---|---|---|---|---|---|---|
| 0 | **Session close** (exists: `session-close` skill) | Record one session | The session's work, git | Its own session file | The lead (commit) | Yes: one file per session |
| 1 | **Reconcile** | Summarize the work since the last reconcile and propose changes | Session files not yet covered by a reconcile record, commits, the tracker, `plan.md` | A reconcile record: nothing else | The lead reviews the record | Yes: read-only except its record |
| 2 | **Apply** | Carry out the approved changes in the tracker | An approved reconcile or grooming record | Issues (create, update, close); the record's "applied" list with issue links | Done only after approval | Yes: each change has an id; applied ids are skipped |
| 3 | **Roll-off** | Move covered records out of the repository | Session files and records whose changes are all applied | The destination repository (D7); removals here | The lead (it removes files) | Yes: moves only what is fully applied |
| 4 | **Grooming** | Decide, together, what is next | The tracker, `plan.md`, the reconcile records since the last grooming, the feedback (evals, reviews, analysis, market) | A grooming record: decisions and the tracker changes they need (applied by step 2) | The lead decides | Yes: decisions are dated |
| 5 | **Plan revision** | Change releases, milestones or features | Grooming decisions that touch the plan | `plan.md` and a line in its revision log | The lead | Yes |
| 6 | **Release** | Close a release | The release's milestones met (`plan.md`) | A git tag on the last commit, release notes from the reconcile records, `plan.md`'s state | The lead pushes the tag | Yes: a tag exists once |

Generated tables (`STATUS.md`, `TRACEABILITY.md`) are refreshed before each pull request (`WI-AGENT-006` D3); that is part of the push, not of this cycle.

## The records

- **Session file** (`docs/sessions/`): as now. A session never edits another's file, so **coverage is recorded in the reconcile record** (the files it covers), not by marking the session file.
- **Reconcile record:** the period and branch it covers; the session files and commits it read; done, in progress, blocked; decisions waiting on the lead; surprises and mistakes; candidate lessons; **proposed changes**, each with an id (`R<date>-<n>`): a new issue, a status change, a closure, or a plan impact for grooming; after step 2, the applied list.
- **Grooming record:** the inputs read; the decisions (rank, split, size and the `WI-AGENT-009` measures, milestone, close); the tracker changes, with ids (`G<date>-<n>`); any plan impact for step 5.
- Where the records live (proposed): `docs/coordination/`, one file per record, named by date and kind. They roll off with the session files (step 3).

## The cadences (combinations of steps)

| Cadence | Steps | When | Why together |
|---|---|---|---|
| **Pre-PR** (the lead's starting point) | 1, then 2 after approval | Before each pull request | The pull request carries the record of what it did; the tracker matches before the merge |
| **Weekly** (the lead's starting point) | 4, then 2; 5 if the plan changes; 3 for what is fully applied | Once a week | Decisions in one sitting; roll-off on a steady rhythm |
| **Release** | 1, 4, 5, 6, then 2 and 3 | When a release's milestones are met | The tag, the notes and the plan change together |
| **On demand** | Any single step | When the lead asks | Each step stands alone |

Other combinations the design allows, not chosen: a reconcile at every session close (more records, less drift between pull requests), a reconcile every few sessions on a long branch, apply without approval for low-risk changes (status words only), roll-off at each merge. Each is a cadence change, not a step change.

## Rules that hold in every combination

- **Only step 2 writes to the tracker, and only approved changes.** The tracker is public (D1); a reconcile that proposes is safe to rerun, one that writes is not.
- **Only step 3 removes files from this repository, and only what is fully applied.**
- **Every step leaves a record** (the record itself, the applied list, a revision line, a tag), so the trail from a session to an issue, to a decision, to a release can be followed.
- **A step that cannot run says so and stops** (for example, the tracker unreachable or `gh` not signed in): the reconcile still runs and its changes wait for step 2.
- **Delegated and unattended runs** are inputs to a reconcile like session files: their outputs and logs are read, and their findings become proposed changes, not direct tracker writes.

## To build, after the lead's review

1. The reconcile step as a skill, with evals like the `pre-push` skill's (`WI-AGENT-002`).
2. The apply step, once the tracker exists (D1).
3. The roll-off step, once the destination exists (D7, `WI-AGENT-008`).
4. A grooming checklist; the release checklist with the tag.
5. `docs/sessions/README.md`, `document-lifecycles.md` and `CLAUDE.md` updated to name the records.

## Open points

1. Whether a pull request requires a reconcile (a hard check in `pre-push`) or only expects one.
2. Approval of applied changes: the whole record at once, or change by change.
3. The records' folder name (`docs/coordination/` proposed).
4. Whether the reconcile and grooming records roll off, or a short summary of each stays as the project's visible history.
