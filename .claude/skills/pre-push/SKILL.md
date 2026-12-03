---
name: pre-push
description: Readiness checks before a git push in this repository - the branch and remote state, the rebase, the gates chosen from the paths the branch touched, run on the exact commit that will be pushed, and a passed / failed / not-run report. Use it whenever the lead asks to push, to get a branch ready for a pull request, asks "can we push?" or "is this ready?", or pastes a failing pipeline or pull-request check log (that is a request to fix locally, not to push). Do not use it for a plain "commit this" or "save": a commit runs no gates.
---

# Pre-push

A push here starts a cloud pipeline run that the lead reads by hand, and the lead opens and merges every pull request. A push that fails a check, or a fix pushed per error, costs a run and hides whether anything else is wrong. So the work before a push is: know the state, choose the gates from what changed, run them on the exact commit to be pushed, report honestly, and push once, only when the lead says.

A commit is not a push. "Commit this", "save", "end the session" mean commit without gates; say in the commit message which gates have not run on the tree. Everything below is for the push.

## 1. Know the state before touching anything

- `git fetch --prune`, then `git status -sb` and `git log --oneline origin/main..HEAD`: the branch, how far ahead and behind, uncommitted files.
- Whether the branch is already on the remote: `git ls-remote --heads origin <branch>`. An un-pruned `origin/...` ref is not proof; say only what `ls-remote` shows.
- Whether a pull request is open or under review for this branch: `gh` is not signed in here, so **ask the lead** unless they already said. Do not push to a branch with an open or reviewed pull request unless the lead asks for that push.
- If the push ends the session, the session's usage record comes first (the `session-close` skill), so the gates below cover its commit too.
- A reconcile is **expected, not required**, before a pull request (`docs/method/working-cycle.md`): if `node scripts/docs/reconcile.mjs` lists session files on this branch that no reconcile record covers, say so in the report and offer the `reconcile` skill. Never block the push on it.

## 2. Rebase on `origin/main`

Rebase when the branch is behind. A conflict in a shared file (the register, spec banners that feed `STATUS.md`, `epic-catalog.md`, `mkdocs.yml`, `CLAUDE.md`, pipeline YAML) is the lead's call: stop and report it. Then regenerate `STATUS.md` and `TRACEABILITY.md` (`node scripts/docs/status.mjs`, `node scripts/docs/traceability.mjs`) and commit them if they changed: they are updated before each pull request, not on every change, and the pipeline's docs job fails when they are stale.

## 3. Choose the gates from the paths

List the changed paths with `git diff --name-only origin/main...HEAD`, then:

| Changed | Gate |
|---|---|
| anything (always) | `node scripts/ci/node-gates.mjs --tests`: format, lint, typecheck of every Node project, the docs banner, scripts index and link checks, the unit and script tests; then `node scripts/docs/status.mjs --check` and `node scripts/docs/traceability.mjs --check` (the pipeline's table checks) |
| anything (always) | `node scripts/ci/secret-scan.mjs`: gitleaks over the **committed** history in Docker, so commit first |
| `services/**`, `tools/**` (.NET) | `dotnet format whitespace BakeryMarketplace.slnx --verify-no-changes` and `style`, the same for `tools/BakeryMarketplace.slnx`; then `node scripts/ci/linux-check.mjs` (the pipeline's .NET steps on Linux, from the committed tree) |
| Redis or Cosmos adapters | their tests with `REDIS_CONNECTION_STRING=127.0.0.1:6379` and `COSMOS_CONNECTION_STRING` set and the containers up; a green run without them does not prove the real adapters |
| `infra/**` | `node scripts/ci/terraform-checks.mjs` |
| behaviour of the apps, the BFF or the services | offer `node scripts/ci/skeleton-smoke.mjs` (minutes, needs the stack): ask the lead, do not start it unasked |

`docs/operations/scripts.md` section 5 lists every gate; `docs/process/quality-gates.md` says what the pipeline enforces. Run heavy gates one at a time, say before starting anything that takes minutes, and read a long run's log for its result line instead of waiting on the shell. Read each gate's exit code directly, never through a pipe (`| tail`, `| Select-Object` report the pipe's status, not the gate's; lesson L-23).

**The gates must have run on the commit that will be pushed.** A commit made after the gates (a usage record, a fix, a regenerated `TRACEABILITY.md`) means the affected gates run again on the new HEAD. Before every commit, read `git diff --cached --stat`: a staged rename or a stray build folder rides along otherwise. Then read the staged diff's content, not only its file list, for material not meant to be public (review text, answer keys, dollar figures, private paths, clear-text values; lesson L-42), and reread each sentence of state in the commit message and any handoff or evidence record against the check that makes it true (done, pushed, exists, passed; lesson L-43).

## 4. Report, then wait

Give one table: each gate, **passed / failed / not run / blocked**, and the commit it ran on. "Not run" is a result, not a gap to hide: say why (not relevant to the paths, needs Docker, the lead said skip). Fix failures locally and rerun. Then stop and wait for the lead's word to push.

## 5. The push itself, when the lead says

- `git push` (with `-u origin <branch>` the first time) as **its own command**, never chained with `&&` or `;` to anything else. Never force-push unless the lead asks.
- Report the pushed commit and that the branch is on the remote (`git ls-remote`). Do not open a pull request: the lead does that.

## When a pull-request check fails

A pasted failure or log is a request to fix locally and report, not to push. Reproduce each failure. A failed step skips the later steps in its job, so run **every** pipeline gate against the final tree, not only the failing one. Report what passed, and push once when the lead agrees. If the log is partial, ask the lead to paste the rest rather than guessing.
