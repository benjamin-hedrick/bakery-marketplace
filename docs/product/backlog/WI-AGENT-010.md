> **Status:** Ready · written 2026-12-02 from the reconcile of 2026-12-02 (R20261202-5, approved by the lead); the extension the lead decided on 2026-12-01 as an open point of `WI-AGENT-001`, which is Done

```
WI ID:                AGENT-010
Title:                The guard hook also denies multi-line scripts passed inline to an interpreter, and here-strings
Type:                 Tooling
Epic:                 EPIC-REPO-OPS
Shared with epic(s):  none
Hat/Owner:            Engineering
Status:               Ready
Size:                 S
Verification class:   V1
ADRs and NFRs affected: none
```

**Context / Why**
The guard hook (`WI-AGENT-001`, the `bakery-guard` plugin in `scripts/agent/bakery-guard/`) denies Bash heredocs and `sed -i`, so files are written with Write and changed with Edit. The same habit keeps appearing in a form the hook lets through: a multi-line script passed inline to an interpreter, or fed by a `<<<` here-string. The evidence: register 201 (3) and (50), inline `node -e` edits against the shell rule; (52) and (55), commands passed through `wsl.exe` with variables that froze the PATH into a file and launched four runs with empty arguments; the 2026-12-01T0113Z session's here-string edit of `resume.mjs`, whose escaping broke; and the heredoc commit message refused in the 2026-12-02T0340Z session (the hook worked). The lead decided the extension on 2026-12-01 (`WI-AGENT-001`'s open point).

**Requirements**
1. Deny, in Bash only, a multi-line script passed inline to an interpreter: `node -e`, `node -p`, `python -c`, `python3 -c`, `bash -c` and `sh -c` with a line break in the argument.
2. Deny every `<<<` here-string.
3. Keep allowed: single-line `node -e` and `python -c` checks, and everything else the hook allows today.
4. The denial message says what to use instead (Write, Edit, or a script written to a file and run).
5. PowerShell: later, not in this item.

**Verification**
- Unit tests beside the hook's existing ones (`scripts/ci/tests/bakery-guard.test.mjs`): each new denial, each allowed single-line form.
- Eval cases as for the first version (`scripts/agent/bakery-guard/evals/`), run on two models as in `WI-AGENT-001`, with the lead's cost ceiling.

**Dependencies**
- None. `WI-AGENT-001`'s open point points here.

**Definition of Done**
See `docs/process/definition-of-done.md`.

**AI-agent suitability**
Yes: a bounded change to one hook with existing tests and evals.
