---
name: reconcile
description: The reconcile step of this repository's working cycle - read the session files no reconcile record covers yet and the commits since the last reconcile, then write one reconcile record in docs/coordination/ (done, in progress, blocked, decisions waiting, surprises and mistakes, candidate lessons, and proposed tracker and plan changes, each with an id) for the lead to review. Use it when the lead asks to reconcile, to catch up before a pull request, for a stand-up style summary of what a branch or the week did, or to prepare for grooming or a release. It proposes; it never writes to the tracker, the register, specs or the plan, and never pushes.
---

# Reconcile

The cycle is in `docs/method/working-cycle.md`. This is step 1 only: it **reads and proposes**. Writing to GitHub Issues is step 2 (apply), after the lead approves; changing the plan is step 5; moving files out is step 3. A reconcile is expected before a pull request but not required: the lead may open one, or deploy, first.

## 1. The inputs

Run `node scripts/docs/reconcile.mjs` (this branch) or `--all` (every branch, for a weekly or release reconcile). It lists the session files no reconcile record covers, the last reconcile record, and the commits since then (or since the branch left `origin/main`). If the script is missing, list `docs/sessions/` and `docs/coordination/` and read `git log` yourself.

Read **each listed session file in full**, and the commit messages in full. Read a spec, the register item or `plan.md` only where a session or commit points to it. Say in the record what was read; do not summarize a file you did not read.

## 2. The record

Get the path with `node scripts/docs/reconcile.mjs --new-path reconcile` and create it with the Write tool (never a shell heredoc). Front matter, then the sections:

```markdown
---
kind: reconcile
branch: <branch, or "all">
head: <short id of the last commit read>
covers: [<every session file read, by its repository path>]
status: proposed
---

# Reconcile <date>: <branch or period, in a few words>

## Read
The session files and the commit range, and anything else opened. When a session file's `head` is not on the branch read (a rebase, or a rebase merge, gave the work new ids), give the id it has now beside it: `88992e0` (now `8dab0a12`), matched by subject.

## Done
## In progress
## Blocked
## Decisions waiting on the lead
Each with where it is written (a spec's open points, a register item).

## Surprises and mistakes
## Candidate lessons

## Proposed changes
| Id | Kind | Change | Why (source) |
|---|---|---|---|
| R<date>-1 | new issue / status / close / plan impact | ... | session file or commit |

## Applied
Not yet (step 2).
```

Ids are `R<YYYYMMDD>-<n>`, numbered within the record. A plan impact is only proposed here; grooming decides it.

## 3. Stop and hand over

- Change nothing but the record: no issue, no register item, no spec banner, no `plan.md` edit, and no regeneration of `STATUS.md` or `TRACEABILITY.md` (that is step 2, the apply), even when a change looks obvious. Put it in the proposed changes.
- If the lead's request already decides a change ("close register 12", "open issues for the rest"), record it as a proposed change marked **decided by the lead**, with their words, and say it is applied in step 2. The reconcile still makes no change itself: the record stays one read-only step, and the apply step keeps one trail.
- If the tracker cannot be read (`gh` not signed in, no issues yet), say so in the record and continue.
- Commit the record alone (`Reconcile <date>: <branch>, <n> session files, <n> proposed changes`), with `-m` or `-F <file>`. Do not push.
- Tell the lead: what the record covers, the decisions waiting, and the proposed changes to approve. Approval and step 2 come after.
