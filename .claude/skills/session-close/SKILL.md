---
name: session-close
description: Writes and commits the usage record of a Claude Code session in this repository - the evidence file in docs/evidence/ai-usage/, the new row, Total and "By model" figures in docs/method/ai-collaboration.md, in relative cost and naming the model - and leaves it unpushed. Use it whenever the lead pastes figures from the usage screen (cost, API time, lines, tokens, "Usage by model"), says to record usage, wrap up, or close the session, even if they do not say "usage record".
---

# Session close: the usage record

The repository keeps an honest record of what each AI session cost and did: one evidence file per session and one row in a running table. The figures are the lead's, read from the Claude Code usage screen; nothing here measures them. Records are evidence that other generated files read (`TRACEABILITY.md` counts the work items they name), and they are public, so they carry no private details.

## 1. Get the figures

If the lead has not pasted the usage screen, ask for it. Use only what was pasted: relative cost, API time, lines added and removed, and per model the tokens and cost, requests, cache share and misses. Do not estimate a missing figure; write that it was not read. Name the **main model** from the screen's "Usage by model", not from memory: the lead switches models, and the record is how a change of model stays visible.

**Relative cost** is the screen's cost divided by **2.00**, to two decimals (`under 0.01` below 0.005), never dollars. No wall-clock time. No plan limits, reset times or account details: the lead dropped them from the public record.

## 2. Write the evidence file

`docs/evidence/ai-usage/ai-usage-<date>.md`, with `-second`, `-third` for later sessions the same day; take the date from the environment, not a guess. Copy the structure of the latest record in that folder rather than inventing one:

- a `> **Status:** Snapshot · <date>.` line saying the figures were copied by the lead and are approximate, and that cost is relative;
- **What was recorded**: a table with relative cost, API time, lines, the main model's tokens and relative cost, any small model, requests and the cache share, cache misses, subagents;
- **What the session did**: what was built, decided and checked, naming work items and register items; say what was *not* done or not run;
- **Errors the assistant made, and what caught them**: honest and specific, matching the session's entries in register 201 (add them there in the same change if missing);
- **How to read the numbers**: relative cost is a size, not a price; lines include documents; no claim of value per unit of cost.

## 3. Update the table in `docs/method/ai-collaboration.md`

Under "What the sessions cost", add one row: `| <date, with (second) etc.> | <model> | <work, naming work items> | <relative cost> | <API time, rounded to minutes> | <lines added> |`. Then run `scripts/usage-totals.mjs` from this skill's folder (in this repository, `node .claude/skills/session-close/scripts/usage-totals.mjs`; it takes the table's path as an argument if it is elsewhere). It prints the Total row and the "By model" figures from the rows. Copy them in; do not add them up by hand. Keep the paragraph's caveat that the work was not matched, so the model comparison describes and does not prove.

Change nothing else: the README, hub pages and OKRs carry no session counts or totals, so a new record never touches them.

## 4. Commit, do not push

- Stage the files, then regenerate `node scripts/docs/traceability.mjs` (and `node scripts/docs/status.mjs` if a banner or the register changed). These generate; they are not the push gates.
- Read `git diff --cached --stat`, then commit once: `Usage record of the <date> session (relative cost <x>): <what the session did>; table total <y>`. Commit with `-m` or `-F <file>`, not a heredoc.
- **Do not push.** A usage record goes up only inside a push that has had its own checks, when the lead says (the `pre-push` skill). If the session's push already happened, the record stays a local commit until a later checked push; "no more checks" never means "push without checks".

## 5. Leave the next session a way in

Update the resume note in the assistant's memory: the branch, the local commits and head, what is owed before a push, and what is next. Private details (account, subscription, paths) stay in memory, never in the record.
