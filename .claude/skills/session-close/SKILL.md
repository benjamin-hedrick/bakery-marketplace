---
name: session-close
description: Closes a Claude Code session in this repository - writes and commits the session file in docs/sessions/ (the handoff, the lead's decisions, candidate lessons, the assistant's mistakes and, when the lead pastes them, the usage figures in relative cost naming the model) and leaves it unpushed. Use it whenever the lead says to wrap up, close or end the session, stop for today, hand over, or record usage, or pastes figures from the usage screen (cost, API time, lines, tokens, "Usage by model"), even if they do not say "session file" or "usage record".
---

# Session close: the session file

Each session leaves one file in `docs/sessions/` that the next session, on any model and with no memory of this one, resumes from (`node scripts/docs/resume.mjs` prints its handoff). The format, the naming and the rules are in `docs/sessions/README.md`; read its template before writing. The file is public: no account or subscription details, e-mail addresses, local user paths, dollars, wall time or plan limits.

Records written before 2026-11-30's third session are frozen where they are: do **not** add to `docs/history/ai-usage/`, the cost table in `docs/method/ai-collaboration.md` or register item 201's per-session entries.

## 1. Find the file, or make it

One session writes one file. If this session already wrote one (it is in this conversation, or `node scripts/docs/resume.mjs --list` shows a file for this branch that you wrote), update that file. Otherwise get a fresh path with `node scripts/docs/resume.mjs --new-path` and use it as given.

Create the file with the Write tool and change it with Edit, never through the shell (a heredoc, `cat >`, `printf >>`, `sed -i`): the guard hook refuses those, and they break on backticks and quotes.

## 2. Write the handoff from the repository, not from memory

Check each fact before writing it: `git status`, `git log --oneline origin/main..HEAD`, `git ls-remote --heads origin <branch>` (or `git fetch --prune` first) for pushed or not, and the spec banners of the work items touched.

- **Branch and head:** the head is the last commit of the work, before the commit that adds this file. Commit the work first if the lead asked for it; if work is left uncommitted, say so and why.
- **Gates on that head:** only gates actually run on that exact commit, each passed or failed; everything else is "not run". **Owed before a push:** the gates not run on the final tree (the `pre-push` skill chooses them).
- **Waiting on the lead:** each open decision, and where it is written (a spec's open points, a register item).
- **Next:** the next step, specific enough to start on.

Before committing, reread every sentence of state (done, recorded, pushed, exists, passed, closed) against the check that makes it true, and say of an artifact the handoff names whether it exists yet (lessons L-43 and L-11).

Then **Decisions** (with the date and where each is recorded), **Lessons (candidates)** (surprises: `docs/method/surprise-rule.md`), and **Mistakes**: honest and specific, what it cost and what caught it. A mistake or finding that needs action also gets its own register item in the same change.

**Nothing only in memory.** Before committing, compare the handoff with what the assistant's memory says about this work: anything about the work held only there (state, a decision, a next step) goes into the file or the repository; private details stay out.

## 3. Usage, when the figures are pasted

If the lead has not pasted the usage screen, write `usage: not read` in the front matter and "Not read" under **Usage**, commit, and ask for the figures; when they come, update the same file. Use only what was pasted; do not estimate a missing figure. Name the **main model** from the screen's "Usage by model", not from memory.

**Relative cost** is the screen's cost divided by **2.00**, to two decimals (`under 0.01` below 0.005). Divide every figure: a dollar figure with its sign removed is still a dollar figure, not a relative cost (R20261203-1; lesson L-54). In the front matter, replace `usage: not read` with `relative_cost`, `api_minutes` (rounded), `lines_added` and `lines_removed`. Under **Usage**, the table the template lists, and that relative cost is a size, not a price.

## 4. Commit, do not push

- Stage only this session's file (and any register item it adds), read `git diff --cached --stat`, then commit once: `Session file <date>: <what the session did, naming work items>` (with `, relative cost <x>` when the usage is in). Commit with `-m` or `-F <file>`, not a heredoc.
- **Do not push.** The file goes up inside a push that has had its own checks, when the lead says (the `pre-push` skill). "No more checks" never means "push without checks".
- Run `node scripts/docs/resume.mjs` and read its output as the next session will: if the handoff does not stand alone, fix the file.

## 5. Memory

The assistant's memory keeps private details and working preferences only. It may point to the session file; it never holds the only copy of the state.
