---
paths:
  - 'docs/**'
  - 'mkdocs.yml'
---

# Documents, specs, ADRs and the register

- **A spec's status banner on line 1 is authoritative.** `STATUS.md` is generated from the banners: `node scripts/docs/status.mjs` (`--check` to verify). `TRACEABILITY.md` also lists each item's status and the evidence files that name it: run `node scripts/docs/traceability.mjs` after a banner change, and after `git add` when evidence files are new (it reads tracked files only). Status words, notes and supersession: `docs/method/status-and-supersession.md`.
- **ADRs:** read the index first (`docs/architecture/adr/README.md`). Amendments are dated notes appended at the bottom, never a rewrite of the decision text; a superseded ADR stays in place with a status line. Rerun `status.mjs` after changing an ADR status line.
- **The register** (`docs/governance/open-items-register.md`): resolved items are marked `Resolved <date>`, never deleted. Reconciliation records go in `docs/product/backlog/reconciliation/`. The activity log is closed (`docs/history/`): what happened goes in commit messages and the PR description.
- **Shared files** (the register, the `STATUS.md` inputs, `epic-catalog.md`, `mkdocs.yml`) are edited on one branch at a time.
- `mkdocs` is not installed here, so the docs navigation is unbuilt.
- **Checking a documented procedure "as written":** run its steps in a plain shell (no `set -u`, no extra exports), and keep any test-harness logic outside the steps.
