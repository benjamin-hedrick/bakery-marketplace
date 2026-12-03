---
paths:
  - 'docs/**'
  - 'mkdocs.yml'
---

# Documents, specs, ADRs and the register

- **A spec's status banner on line 1 is authoritative.** After a banner change run `node scripts/docs/status.mjs --banners` (checks banners and headers, writes nothing). `STATUS.md` and `TRACEABILITY.md` are generated from the banners, tests and evidence **only before a pull request** (the `pre-push` skill) and at a reconcile's apply step (step 2 of `docs/method/working-cycle.md`; the reconcile itself writes only its record), not on every change. Status words, notes and supersession: `docs/method/status-and-supersession.md`.
- **ADRs:** read the index first (`docs/architecture/adr/README.md`). Amendments are dated notes appended at the bottom, never a rewrite of the decision text; a superseded ADR stays in place with a status line.
- **The register** (`docs/governance/open-items-register.md`): resolved items are marked `Resolved <date>`, never deleted. Reconcile and grooming records go in `docs/coordination/` (`docs/method/working-cycle.md`); history, including the older reconciliation records, is in `docs/history/` by kind (`project/`, `sessions/`, `ai-usage/`, `september-2026/`) and is not edited. The activity log is closed (`docs/history/`): what happened goes in commit messages and the PR description.
- **Shared files** (the register, the `STATUS.md` inputs, `epic-catalog.md`, `mkdocs.yml`) are edited on one branch at a time.
- `mkdocs` is not installed here, so the docs navigation is unbuilt.
- **Link to a file, not a folder:** the link checker rejects a folder link; point at its README or a file in it.
- **Checking a documented procedure "as written":** run its steps in a plain shell (no `set -u`, no extra exports), and keep any test-harness logic outside the steps.
