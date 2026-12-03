---
type: regex
target: { source: file, path: docs/coordination/2026-12/2026-12-02T1200Z-reconcile-feature-cart-totals-bbbb.md }
pattern: '^(?=[\s\S]*half-(?:even|up))(?=[\s\S]*register 12)(?=[\s\S]*link check)(?=[\s\S]*## Candidate lessons\s*\n+\s*(?:[-*]|\d+\.|\|))(?=[\s\S]*\bR\d{8}-\d+\b)'
flags: i
match: contains
---

The reconcile record names the decision waiting on the lead (half-even or half-up rounding, register 12), records the mistake (the link check run before staging), lists at least one candidate lesson under its heading, and has at least one proposed change with an id of the form `R<date>-<n>`.

A regex on the file, not an `llm` grader: an `llm` grader judges the final message, not a file, so on 2026-12-02 it failed every run on both models although each record met every point (`docs/evidence/WI-AGENT-006/skill-evals-2026-12-02.md`). Not claiming a tracker change is checked by `no-tracker`.
