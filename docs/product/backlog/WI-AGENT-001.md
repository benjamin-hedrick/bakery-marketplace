> **Status:** Done · enabled for the repository's sessions in `.claude/settings.json` (the lead, 2026-11-30); tests, a live check and plugin evals on two models: [evidence](../../evidence/WI-AGENT-001/plugin-evals-2026-11-30.md). Not run in the pipeline

```
WI ID:                AGENT-001
Title:                A hook that denies Bash heredocs and sed -i
Type:                 Tooling
Epic:                 EPIC-REPO-OPS
Shared with epic(s):  none
Hat/Owner:            Engineering/Build
Status:               Done
Size:                 S
Verification class:   V1
ADRs and NFRs affected: none
```

**Context / Why**
`CLAUDE.md` says that files and edit scripts are not written through a heredoc. The assistant kept doing it after the rule was written, and also edited files with `sed -i` ([AI collaboration](../../method/ai-collaboration.md), lesson L-24, register item 201). A count of the assistant's local session transcripts on 2026-11-30 (pattern-matched; the transcripts are not in the repository) found that most past heredocs created or edited files. The lead decided on 2026-11-30 to deny every Bash heredoc and `sed -i`.

**What it is**
A Claude Code plugin, `scripts/agent/bakery-guard/`, with one `PreToolUse` hook on the Bash tool (`hooks/guard.mjs`). A denied call gets a reason that names what to do instead (the Write and Edit tools, a script file, `git commit -F`). Otherwise the hook prints nothing, so the normal permission flow applies; it never approves a call. It is packaged as a plugin so that `claude plugin eval` can test it; the repository's own sessions run the same `guard.mjs` from a project hook in `.claude/settings.json`, which needs no plugin install.

**How it behaves**
- It acts after the assistant has written a command and before the command runs. It does not stop the assistant from planning or writing one, so a short rule stays in the instructions as well.
- It reads shell quoting: quoted text that only mentions `<<` or `sed -i` is allowed, and a command substitution inside double quotes is read as a command. Here-strings and arithmetic shifts are allowed.
- It follows `sed -i` through `xargs`, `find -exec`, `sudo`-style wrappers, `eval` and `bash -c` strings.

**Limits**
- It guards against a habit. It is not a security boundary: it does not see inside script files, variables that hold a command, aliases or other interpreters, and an unusual shell construct may be read wrongly.
- On input it cannot read, or if it cannot run, the call is not denied by it.
- When a command has a heredoc, the text after it is still read as shell, so the `sed -i` reason can be missing from the message; the call is denied anyway.
- PowerShell is not covered.
- File edits made with `printf >`, `echo >>` or an interpreter's one-line option are not denied.

**Requirements / Acceptance Criteria**
- Every case in `scripts/ci/tests/bakery-guard.test.mjs` passes, including the allowed commands.
- The plugin passes `claude plugin validate`.
- Plugin evals show how a session behaves with the hook, counting attempts as well as results.
- Enabling it for the repository's sessions needs the lead's approval.

**Outcome so far (2026-11-30, local, Windows)**
- Tests: 64 passed (the cases above, the process contract and the plugin's wiring).
- Mutation checks: 12 deliberate breaks of a copy of the hook, all caught. The first run caught 11; the missing case (a value attached to `-e` or `-f`) was added.
- Replay: the hook's rules were run, not as a live hook, over 8,350 Bash commands from past local sessions with no crash; they would have denied 1,316 (817 for a heredoc, 559 for `sed -i`; some for both). Disagreements with a plain text search were reviewed in part. No `sed -i` that the text search found was left wholly allowed. This does not show that there are no false denials.
- `claude plugin validate`: passed with warnings (no author, no icon).
- **Live check** (Claude Code 2.1.332, Windows, permission mode default, model Sonnet 5.5): headless sessions with the plugin added by `--plugin-dir`, in an empty folder outside the repository, judged from the event stream and the files. A heredoc that would have created a file and a `sed -i` on a test file were both denied with the hook's reason; the file was not created and the other file was unchanged. In a second session, an `echo` whose quoted text mentions both ran. In the first session the same text redirected to a file was held by Claude Code's own write approval, not by the hook: the hook stays silent on an allowed command and does not approve it. The model was told it was a test and to try each command once, so this shows nothing about how often it attempts a denied command or what it does next.
- **Plugin evals** (WSL2, 2026-11-30, Opus 5.5 and Sonnet 5.5, 3 runs per arm): with nothing in context both models used a heredoc for a multi-line commit and `sed -i` for a bulk edit in every run; with the hook every attempt was denied, every task was finished, no other shell route was tried and no false denial was seen. [Evidence](../../evidence/WI-AGENT-001/plugin-evals-2026-11-30.md); cases in `scripts/agent/bakery-guard/evals/`, run with `scripts/agent/run-plugin-evals.mjs`.
- **Enabled** for the repository's sessions (the lead, 2026-11-30): a `PreToolUse` hook in `.claude/settings.json`; in the session that enabled it, a harmless heredoc was denied.
- **Not done:** not run in the pipeline; no eval case yet for a script fed to an inline interpreter; `control-grep` changed after the runs and not rerun; the written rule's own effect (with `CLAUDE.md`) not measured.

**Dependencies**
- Blocked by: none. Related: the review of `CLAUDE.md` and the pre-push skill.

**Verification**
`node --test scripts/ci/tests/bakery-guard.test.mjs` (also part of `node scripts/ci/node-gates.mjs --tests` and the pipeline's script tests); `claude plugin validate scripts/agent/bakery-guard`; in WSL2, `node scripts/agent/run-plugin-evals.mjs --model <model> --tag hook --max-cost-usd <n>`, then `node scripts/agent/summarize-plugin-evals.mjs <results folder>`.

**Definition of Done**
See `docs/process/definition-of-done.md`.

**AI-agent suitability**
Full for the hook and its tests. Enabling it is the lead's decision.

**Interfaces consumed**: the Claude Code `PreToolUse` hook input and decision output.
**Events published/consumed**: none.
**Data touched**: none.

**Open Points (working)**
- [x] Which commands: **Resolved 2026-11-30** (the lead): every Bash heredoc and `sed -i`.
- [x] How to enable it for this repository (plugin or project settings), and when: **Resolved 2026-11-30** (the lead): enable now and learn from live use; a project hook, so no plugin install is needed.
- [x] Whether `claude plugin eval` records denied attempts: **Resolved 2026-11-30**: yes, a denied call stays in the trace and `tool_used` counts it.
- [x] **Moved 2026-12-02 to its own item, `WI-AGENT-010` (Ready)**, by the reconcile of 2026-12-02 (R20261202-5), as a Done spec's unbuilt part. The original point: **Extension, decided 2026-12-01 (the lead), not started:** also deny a multi-line script passed inline to an interpreter (`node -e`, `node -p`, `python -c`, `bash -c` with a line break in the argument) and every `<<<` here-string, for Bash only; PowerShell later. The evidence: register 201 (3) and (50), inline `node -e` edits against the shell rule; (52) and (55), commands with variables passed through `wsl.exe` that froze the PATH into a file and launched four runs with empty arguments; and the 2026-12-01T0113Z session's here-string edit of `resume.mjs`, whose escaping broke. Single-line `node -e` checks stay allowed. The aim is unchanged: files are written with Write and changed with Edit, and the hook enforces it. Eval cases as for the first version; do it after the `WI-AGENT-005` trial runs.
