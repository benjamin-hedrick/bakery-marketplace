# AP-004: mechanisms that exist only for tests

**Declared level:** 2
**Version:** 2 · pinned to commit `d7c2de9` · 2026-12-01 (version 2: the searches made at once, the files they point to read several at a time, the output written as the searches and reads finish)
**Work item:** WI-AGENT-005
**Status relative to prior work:** none

## The question

Which mechanisms exist only so that a test can reach something? The repository's rule (`CLAUDE.md`):

> **Don't build functionality only to close a gap in testing** (an endpoint, flag, hook or branch that exists so a test can reach something). Use **data**: a new named seed data point, a fixture, or interfaces that already exist.

List two kinds:

- **A. In product code:** code that runs in the apps, the BFF, the services or the shared libraries when they are demonstrated or deployed, and that exists only for tests: an endpoint, an environment flag, a header, a configuration setting, a branch, a public method.
- **B. Test tooling that reaches into the running system:** a tool outside the tests that reads the system's data or changes its state other than through the interfaces a user or another service would use.

For each, say what it lets a test do and what turns it on.

## Read

The footprint is a search, then reading what it finds. Search all of these paths:

- `apps/*/src/`, `apps/*/` configuration files at the top level of each app
- `packages/*/src/`
- `services/graphql-bff/src/`, `services/*-service/src/`
- `tools/` except `tools/tests/`
- `scripts/lib/`, `scripts/dev/`

Read in full each file where a search or a reading suggests a test-only path. Expect to read 10 to 25 files; if it is more than 40, stop and report what you have.

In your first response, write the skeleton of the output file (see Output) and make your searches of all the paths above, all as parallel tool calls. Then read the files they point to several at a time, in parallel, not one per response.

## Do not read

The test folders themselves (`tests/`, `test/`, `*.test.*`, `*.spec.*`), except to see whether a mechanism you found is used only by tests. Name each test file you open for that.

## Facts you can rely on

- The chaos layers (ADR-0024) and the local mock identity issuer (ADR-0006) are product decisions, recorded in their ADRs.
- The seed data (customers, listings, saved payment methods) is data, loaded at start-up.

## Not findings

- The chaos layers and the mock issuer as such (they are decided); report a test-only path inside them only if it is not in their ADR.

## Output

Write `analysis-output.md` at the root of the tree **first**, with the five headings below, and keep it current: once the first searches are done, list the files you will read under "Not read" and the paths with no hit under "Checked and clean", before you read further; then add each finding as soon as you have confirmed it, and take each file out of "Not read" once you have read it. A run that stops early, at its cost ceiling or otherwise, must leave what it has found so far.

1. **Findings**, one table row each: id (F1, F2, ...); kind (A or B); what it is and what it lets a test do, in one sentence; file and line; what turns it on; evidence (quoted or described exactly); confidence (high, medium, low).
2. **Checked and clean:** each place you looked that has no finding, one line each.
3. **Not read:** anything you meant to read and did not, and why.
4. **Questions:** anything that needs the lead's decision rather than a finding.
5. **Design inputs:** where you think a decision itself should change (an ADR or a rule quoted above), say so here with your reason, not as a finding. The decisions stand as they are until the lead changes them.

Do not change any file except `analysis-output.md`. Do not run the services, tests or scripts. Stop when the search is done and every finding is written.
