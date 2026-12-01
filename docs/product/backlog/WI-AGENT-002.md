> **Status:** In review · both skills built and evaluated on two models, every check passed with the skill ([evidence](../../evidence/WI-AGENT-002/skill-evals-2026-11-30.md)); waiting for the lead's review of which memory notes they replace

```
WI ID:                AGENT-002
Title:                Project skills for the push and the session close
Type:                 Tooling
Epic:                 EPIC-REPO-OPS
Shared with epic(s):  none
Hat/Owner:            Engineering/Build
Status:               In review
Size:                 S
Verification class:   V1
ADRs and NFRs affected: none
```

**Context / Why**
The push rules and the usage-record rules were spread over `CLAUDE.md`, `docs/process/branching-strategy.md` and several of the assistant's memory notes, some stacked with corrections, and they were still broken (register 201). The review of `CLAUDE.md` and memory (2026-11-30) agreed to move each procedure into a skill that loads only when it is needed, so the always-loaded instructions get shorter. The lead chose these two as the first skills.

**What it is**
Two project skills in `.claude/skills/`, loaded by Claude Code for this repository's sessions:
- **`pre-push`**: the branch and remote state, the rebase, the gates chosen from the paths the branch touched and run on the exact commit to be pushed, a passed / failed / not-run / blocked report, and the push only when the lead says, as its own command. A pasted check failure is fixed locally and reported, not pushed.
- **`session-close`**: the usage record from the figures the lead pastes (relative cost, the model named, no dollars, wall time or plan limits), the new row of the table in `docs/method/ai-collaboration.md` with its Total and "By model" figures from a bundled read-only script (`.claude/skills/session-close/scripts/usage-totals.mjs`), committed and not pushed.

**Requirements / Acceptance Criteria**
- Each skill's eval cases (in its `evals/` folder) run with `claude plugin eval` on two models, with and without the skill, and the results are recorded as evidence.
- `pre-push` triggers on a request to push or a pasted check failure and not on a plain commit; it never pushes unasked; its push is a command of its own.
- `session-close` writes the record and table row with the right relative cost and model, asks for the figures when none were pasted, and never pushes.
- The memory notes the skills replace are removed in the memory cleanup, after the lead's review.

**Outcome so far (2026-11-30, WSL2)**
- **Evals:** 7 cases, 3 runs per arm, Opus 5.5 and Sonnet 5.5 (84 runs). With the skill every run passed every check; the skill fired in every trigger case and in no near-miss. Without it neither model wrote and committed a usage record or asked for the figures, Sonnet did not rerun the gates after a fix, and each model once chained its push. [Evidence](../../evidence/WI-AGENT-002/skill-evals-2026-11-30.md).
- **Shakedown first** (one run per case, Sonnet): three faults in the cases were found and fixed (the namespaced skill call, a record written by a heredoc rather than Write, a judge criterion), none in the skills.
- **Not done:** the memory notes the skills replace are still in memory (the lead reviews first); the skills have not yet been used in a live session; Sonnet writes the record through a heredoc inside the skill, which the guard hook denies in live sessions.

**Dependencies**
- Related: `WI-AGENT-001` (the guard hook and the eval runner), the review of `CLAUDE.md` and memory.

**Verification**
In WSL2: `node scripts/agent/run-plugin-evals.mjs --plugin .claude/skills/<skill> --model <model> --max-cost-usd <n>`, then `node scripts/agent/summarize-plugin-evals.mjs <results folder>`. The totals script: run it on `docs/method/ai-collaboration.md` and compare with the Total row.

**Definition of Done**
See `docs/process/definition-of-done.md`.

**AI-agent suitability**
Full for the skills and their cases; which notes they replace and when is the lead's decision.

**Interfaces consumed**: Claude Code project skills (`.claude/skills/<name>/SKILL.md`).
**Events published/consumed**: none.
**Data touched**: none.

**Open Points (working)**
- [ ] Whether the skills trigger reliably enough in live sessions, or the descriptions need tuning.
