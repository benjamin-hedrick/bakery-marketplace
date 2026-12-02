# Session files

> **Status:** Current · 2026-11-30 (`WI-AGENT-003`, step 1). Sessions from 2026-11-30 on are recorded here. Earlier records stay where they were written and are not converted: `docs/evidence/ai-usage/`, the cost table in `docs/method/ai-collaboration.md` and the per-session entries of register item 201.

One file per working session, written by that session and edited only by it. A file holds the session's **handoff** (where the work stands and what is next), the **decisions** the lead made, candidate **lessons**, the assistant's **mistakes** and the **usage** figures. Because every session writes a new file and no session edits another's, recording a session never causes a merge conflict.

## Picking up

```
node scripts/docs/resume.mjs
```

It prints the handoff of the latest session file for the branch you are on (or the latest overall, saying so) and the git state now: the head, the working tree, how far the branch is from `origin/main`, whether it is on the remote, and any commit made after the head the handoff names (the gates it records were not run on those). `--fetch` fetches first; `--list` lists every file. A fresh session needs `CLAUDE.md`, this output and, only when choosing new work, `docs/product/backlog/current-plan.md`.

## The name

`docs/sessions/<YYYY-MM>/<YYYY-MM-DD>T<HHMM>Z-<branch slug>-<4 hex>.md`: the UTC time the file was first written, the branch as a slug and a random suffix, so two agents never pick the same name. Get one with `node scripts/docs/resume.mjs --new-path`. The name orders the files; the branch that `resume.mjs` matches is the one in the front matter.

## The rules

- **Public.** No account, subscription or tenant identifiers, e-mail addresses, local user paths, dollars, wall-clock time or plan limits. Private details stay in the assistant's memory, which is never the only copy of the state.
- **One session, one file.** Write it at the end of the session (the `session-close` skill), and update the same file if the session goes on or the usage figures come later. Never edit another session's file; correct an earlier file's mistake in your own.
- **The handoff stands alone.** A session with only the repository must be able to continue from it: the branch and head, pushed or not, the gates run on that head with their results, what is owed before a push, the decisions waiting for the lead, and the next step.
- **A mistake or a finding that needs action** also becomes its own item in `docs/governance/open-items-register.md`; the session file names it.
- **A reconcile reads them** (the `reconcile` skill, `docs/method/working-cycle.md`): its record in `docs/coordination/` lists the session files it covers, so a session file is never marked as reconciled.
- **Lessons are candidates.** They are promoted to `docs/method/lessons.md`, with an `L-` number, only in an occasional review.
- **Roll-off** (`docs/method/working-cycle.md`, step 3; the lead, 2026-12-02): a file moves to `docs/history/sessions/<YYYY-MM>/` once a reconcile record that covers it is applied (`node scripts/docs/reconcile.mjs --roll-off`, then `--apply`). `resume.mjs` reads both folders. The history folder stays in this repository for now; a later copy to another repository and a purge are a separate step.

## The template

Front matter for the generators, then five sections. `head` is the last commit of the work, before the commit that adds this file; `resume.mjs` ignores commits that touch only `docs/sessions/` when it checks for later work. Write `usage: not read` until the lead gives the figures, then replace it with the four usage keys.

```markdown
---
model: Opus 5.5
branch: feature/example
head: 1a2b3c4
pushed: false
work_items: [WI-EXAMPLE-001]
register: [201]
usage: not read
# when the figures are read, instead of `usage: not read`:
# relative_cost: 1.73
# api_minutes: 18
# lines_added: 845
# lines_removed: 31
---

# Session 2026-11-30T2315Z: <what it was about, in a few words>

## Handoff

- **Branch:** `feature/example` at `1a2b3c4`, N commits ahead of `origin/main`; pushed or not pushed.
- **Gates on that head:** each gate run, with passed, failed or not run. **Owed before a push:** the gates not yet run on the final tree.
- **Waiting on the lead:** each decision, and where it is written down.
- **Next:** the next step, specific enough to start on.

## Decisions

- <date>: what the lead decided, and where it is recorded (a spec, an ADR, the register). "None" if none.

## Lessons (candidates)

- A surprise worth keeping (docs/method/surprise-rule.md), or "none".

## Mistakes

- What went wrong, what it cost, what caught it; the register item if it needs action. "None" if none.

## Usage

Figures copied by the lead from the Claude Code usage screen; approximate. Relative cost is the screen's cost divided by 2.00. Then a table:
relative cost, API time, lines added and removed, the main model's tokens and relative cost, any small model, requests and the cache
share, cache misses, subagents. Or "Not read" with the reason.
```
