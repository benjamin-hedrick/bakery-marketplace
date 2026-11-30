> **Status:** In progress · the hook and its tests are built and pass locally (2026-11-30); it is not enabled for any session, and its plugin evals are not written or run

```
WI ID:                AGENT-001
Title:                A hook that denies Bash heredocs and sed -i
Type:                 Tooling
Epic:                 EPIC-REPO-OPS
Shared with epic(s):  none
Hat/Owner:            Engineering/Build
Status:               In progress
Size:                 S
Verification class:   V1
ADRs and NFRs affected: none
```

**Context / Why**
`CLAUDE.md` says that files and edit scripts are not written through a heredoc. The assistant kept doing it after the rule was written, and also edited files with `sed -i` ([AI collaboration](../../method/ai-collaboration.md), lesson L-24, register item 201). A count of the assistant's local session transcripts on 2026-11-30 (pattern-matched; the transcripts are not in the repository) found that most past heredocs created or edited files. The lead decided on 2026-11-30 to deny every Bash heredoc and `sed -i`.

**What it is**
A Claude Code plugin, `scripts/agent/bakery-guard/`, with one `PreToolUse` hook on the Bash tool (`hooks/guard.mjs`). A denied call gets a reason that names what to do instead (the Write and Edit tools, a script file, `git commit -F`). Otherwise the hook prints nothing, so the normal permission flow applies; it never approves a call. It is packaged as a plugin so that `claude plugin eval` can test it.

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
- **Not done:** no session has run with the plugin loaded, so the hook's behaviour inside Claude Code, including on Windows, is not yet shown; no plugin eval; not run in the pipeline.

**Dependencies**
- Blocked by: none. Related: the review of `CLAUDE.md` and the pre-push skill.

**Verification**
`node --test scripts/ci/tests/bakery-guard.test.mjs` (also part of `node scripts/ci/node-gates.mjs --tests` and the pipeline's script tests); `claude plugin validate scripts/agent/bakery-guard`.

**Definition of Done**
See `docs/process/definition-of-done.md`.

**AI-agent suitability**
Full for the hook and its tests. Enabling it is the lead's decision.

**Interfaces consumed**: the Claude Code `PreToolUse` hook input and decision output.
**Events published/consumed**: none.
**Data touched**: none.

**Open Points (working)**
- [x] Which commands: **Resolved 2026-11-30** (the lead): every Bash heredoc and `sed -i`.
- [ ] How to enable it for this repository (plugin or project settings), and when (the lead).
- [ ] Whether `claude plugin eval` records denied attempts.
