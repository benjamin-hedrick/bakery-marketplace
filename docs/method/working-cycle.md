# The working cycle: separate steps, combined by cadence

> **Status:** Draft · 2026-12-02 (`WI-AGENT-006` D6); the lead's answers on the open points the same day. Built: the session close, and the reconcile (the `reconcile` skill and `scripts/docs/reconcile.mjs`; its evals run 2026-12-02, `docs/evidence/WI-AGENT-006/skill-evals-2026-12-02.md`). The tag rule amended 2026-12-02 (the lead): the assistant may push a tag when the lead says so. Roll-off built 2026-12-02 to a history folder in this repository (the lead: the organization first; a copy to another repository and a purge later). Apply by hand until the tracker (GitHub Issues, D1) is set up: the lead approves, the accepted changes are made where the lead says (a spec, its open points, the register), `STATUS.md` and `TRACEABILITY.md` are regenerated, and the record gets its applied list and `status: applied`. The first reconcile record: `docs/coordination/2026-12/2026-12-02T2018Z-reconcile-all-8ea8.md`. The lead's starting cadence: not every session; a reconcile expected before each pull request; grooming weekly.

The cycle that keeps the plan, the tracker and the repository current is split into **separate steps**. Each step has one job, its own inputs and outputs, its own trigger, and leaves its own record, so each can run alone, be repeated safely, and be audited. **Which steps run together is decided separately** (the cadences below), as a process and audit choice, and can change without changing the steps.

## The steps

| # | Step | Job | Reads | Writes | Approves | Repeat-safe |
|---|---|---|---|---|---|---|
| 0 | **Session close** (exists: `session-close` skill) | Record one session | The session's work, git | Its own session file | The lead (commit) | Yes: one file per session |
| 1 | **Reconcile** | Summarize the work since the last reconcile and propose changes | Session files not yet covered by a reconcile record, commits, the tracker, `plan.md` | A reconcile record: nothing else | The lead reviews the record | Yes: read-only except its record |
| 2 | **Apply** | Carry out the approved changes in the tracker | An approved reconcile or grooming record | Issues (create, update, close); the record's "applied" list with issue links; `STATUS.md` and `TRACEABILITY.md` regenerated | Done only after approval | Yes: each change has an id; applied ids are skipped |
| 3 | **Roll-off** | Move covered session files to history | Session files an applied reconcile record covers | `docs/history/sessions/<YYYY-MM>/` (`reconcile.mjs --roll-off --apply`, staged by `git mv`) | The lead (it removes files) | Yes: moves only what is fully applied |
| 4 | **Grooming** | Decide, together, what is next | The tracker, `plan.md`, the reconcile records since the last grooming, the feedback (evals, reviews, analysis, market) | A grooming record: decisions and the tracker changes they need (applied by step 2) | The lead decides | Yes: decisions are dated |
| 5 | **Plan revision** | Change releases, milestones or features | Grooming decisions that touch the plan | `plan.md` and a line in its revision log | The lead | Yes |
| 6 | **Release** | Close a release | The release's milestones met (`plan.md`) | A git tag on the last commit, release notes from the reconcile records, `plan.md`'s state | The lead pushes the tag, or says the assistant may | Yes: a tag exists once |

Generated tables (`STATUS.md`, `TRACEABILITY.md`) are refreshed before each pull request (`WI-AGENT-006` D3, part of the push) and at step 2, the apply, which regenerates both after the approved changes are made. Step 1 writes only its record (R20261203-3, the lead, 2026-12-02).

## The records

- **Session file** (`docs/sessions/`): as now. A session never edits another's file, so **coverage is recorded in the reconcile record** (the files it covers), not by marking the session file.
- **Reconcile record:** the period and branch it covers; the session files and commits it read; done, in progress, blocked; decisions waiting on the lead; surprises and mistakes; candidate lessons; **proposed changes**, each with an id (`R<date>-<n>`): a new issue, a status change, a closure, or a plan impact for grooming; after step 2, the applied list.
- **Grooming record:** the inputs read; the decisions (rank, split, size and the `WI-AGENT-009` measures, milestone, close); the tracker changes, with ids (`G<date>-<n>`); any plan impact for step 5.
- Where the records live: `docs/coordination/<YYYY-MM>/<YYYY-MM-DD>T<HHMM>Z-<kind>-<branch slug>-<4 hex>.md` (`node scripts/docs/reconcile.mjs --new-path reconcile|grooming`). They stay in the repository to start (the lead, 2026-12-02), unless a GitHub feature (Projects, items) replaces them when the tracker is set up; session files roll off (step 3).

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
- **Only step 3 moves session files, and only those an applied record covers.** For now it moves them within this repository (`docs/history/sessions/`); leaving the repository is a later, separate copy and purge.
- **Every step leaves a record** (the record itself, the applied list, a revision line, a tag), so the trail from a session to an issue, to a decision, to a release can be followed.
- **A step that cannot run says so and stops** (for example, the tracker unreachable or `gh` not signed in): the reconcile still runs and its changes wait for step 2.
- **Delegated and unattended runs** are inputs to a reconcile like session files: their outputs and logs are read, and their findings become proposed changes, not direct tracker writes.

## Grooming checklist (step 4)

Together, with the lead deciding. Write the record at `node scripts/docs/reconcile.mjs --new-path grooming`.

1. **Inputs:** the reconcile records since the last grooming (their proposed changes and plan impacts), the open issues (once the tracker exists; until then the specs' banners and the register's Open items), `plan.md`'s current milestone, and any feedback since: eval results, reviews (register 244), analysis, market or scope changes.
2. **Decide each proposed change:** accept, change or drop. Accepted tracker changes get a `G<date>-<n>` id for step 2.
3. **Rank** the next milestone's items; **split** any too large to finish and check in one branch.
4. **Size** each item about to start: the relative size (S, M, L) and, once `WI-AGENT-009` defines them, its usage, unattended-risk and quality-risk measures and the delegation decision.
5. **Ready:** an item starts only when its spec meets the definition of ready (`docs/process/definition-of-ready.md`).
6. **Plan impact:** if a milestone or release changes, note it for step 5; grooming does not edit `plan.md` itself.
7. **Close:** the record lists the decisions and the tracker changes; the lead commits it.

## Release checklist (step 6)

1. Every milestone of the release is met in `plan.md` (or the lead accepts the release with named follow-ups, as for R2).
2. A reconcile covers every session on the release's branches.
3. Release notes: written from the reconcile records since the last release (what was built, with links to the evidence; the follow-ups), in the tag's annotation or a release page.
4. The tag: `git tag -a r<n> <commit> -F <notes file>` on the release's last commit. **The lead pushes it** (`git push origin r<n>`), or says the assistant may; the assistant never pushes a tag unasked, and pushes it as a command of its own (the lead, 2026-12-02, after `r1` and `r2` were pushed that way).
5. `plan.md`: the release's state, the commit and the tag; a revision-log line.
6. Then apply (step 2) and roll-off (step 3) for what the release covered.

## Still to build

1. The apply step, once the tracker exists (D1); it is also where approvals are worked out (open point 2).
2. The copy of `docs/history/` to its own repository and the purge here, once D7 decides (`WI-AGENT-008`).
3. A run of the reconcile skill's evals (`.claude/skills/reconcile/evals/`, run as in `WI-AGENT-002`).
4. `CLAUDE.md`'s resume line to name the reconcile, after its baseline eval (`WI-AGENT-007`).

## Open points

1. [x] **A reconcile before a pull request is expected, not required** (the lead, 2026-12-02): depending on the work, a pull request, or even a deploy, may go ahead first. `pre-push` reminds; it does not block.
2. [ ] **Approval of applied changes:** worked out at approval time, when the apply step exists (the lead, 2026-12-02: not pictured well enough to lock in).
3. [x] **The folder:** `docs/coordination/` for now (the lead, 2026-12-02); adjusted as the process is reconciled with the tools, coordination and evidence.
4. [x] **The records stay to start** (the lead, 2026-12-02), unless GitHub Projects or items replace them; revisit when the tracker is set up.
