# Agent tooling: the guard hook and the plugin evals

`bakery-guard/` is the guard hook (`WI-AGENT-001`); `run-plugin-evals.mjs` and `summarize-plugin-evals.mjs` run and summarize the eval suites of a plugin or a skill folder (`WI-AGENT-001`, `WI-AGENT-002`). The commands are in [`docs/operations/scripts.md`](../../docs/operations/scripts.md); this page is the setup they need on a Windows machine.

## Setup

- **WSL2** (Ubuntu 24.04 here): Bash cases need the eval's sandbox, which native Windows lacks. Claude Code installed natively inside WSL and signed in; Node 24 on the `PATH` of a login shell; `bubblewrap` and `socat` installed.
- **A system Node as well** (`/usr/bin/node`, the distribution's `nodejs` package): the eval's Bash sandbox cannot read the WSL home folder, so commands that run inside a case (stand-in gate scripts, scaffold scripts) need a Node outside it.
- Run scripts in WSL with `bash -l`, so the login profile (and Node) applies. Put anything with shell variables in a script file and run that through `wsl.exe`: quoting through `wsl.exe` expands `$VAR` too early.

## Traps

- **Docker Desktop's WSL integration breaks Bash cases:** it links `~/.docker/contexts` and `features.json` to Windows, and the eval refuses to run ("credential store holds a symbolic link"); `DOCKER_CONFIG` does not help. Turn the integration off for the distribution (Docker Desktop, Resources, WSL integration, including the default distribution) and remove the two links.
- **Use Node's install folder, not a version manager's shim, on the `PATH`.** Eval runs use a temporary home folder, and a mise shim then took about 14 seconds to start, so the hook timed out (10 seconds) and the command ran unchecked.
- **`/tmp`:** the eval's sandbox denies writes there, so a workspace under `/tmp` makes every Bash write fail; `run-plugin-evals.mjs` moves `TMPDIR` to `~/.eval-tmp`.
- **An `llm` grader judges the final message, not a file in the workspace.** Check a file's content with a regex or another file-targeted grader; a one-run shakedown can hide this when the final message happens to repeat the file (the `reconcile` `pre-pr` case, 2026-12-02).
- **`--tag` filters cases by their tag;** it is not a label for the run (no case matched, nothing ran).
- **Run the WSL command from PowerShell, not Git Bash:** Git Bash rewrites a `/mnt/c/...` argument to `wsl.exe` into a Windows path (`ERROR_PATH_NOT_FOUND`). Git Bash's `tar` also reads `C:` as a remote host.
- **Every passing check must show it observed its subject** (lesson L-47): a grader that cannot fail, or cannot pass, is found by reading a run's trace, not its score.

## Rerunning a baseline

When a case has not changed, its without-skill arm loads nothing from the skill, so an earlier run of that arm stays valid as the baseline: rerun only the with-skill arm (`--ablation none`), which halves the cost (`docs/evidence/WI-AGENT-006/skill-evals-2026-12-02.md`).

## Reading a trace

- A call the hook denied is in the trace and is counted by `tool_used`; the reason appears as a tool result starting `PreToolUse:Bash hook error:`.
- A hook that timed out appears as a system event `hook_no_verdict`.
- The case's model defaults to Opus; pin it with `--model`.
