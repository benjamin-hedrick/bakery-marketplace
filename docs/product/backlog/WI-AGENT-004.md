> **Status:** Done · 2026-12-02: step 3 seen (`.claude/rules/front-door.md` and `docs.md` loaded into a session on `feature/security-fixes-and-reorg` when files under their paths were read or edited; accepted by the lead through the reconcile of 2026-12-02, R20261202-1). Step 1 done 2026-12-01 (what lived only in the assistant's memory moved into the repository: three path-scoped rules in `.claude/rules/`, the chaos-spec rules, the Android pitfalls, the front-door rule, the mock-customer line); step 2 done 2026-12-01 (the lead accepted the trim table: `CLAUDE.md` from 8,999 to 5,947 bytes, three more rules for .NET, Node and documents, the eval setup in `scripts/agent/README.md`)
```
WI ID:                AGENT-004
Title:                Streamline the assistant's context: CLAUDE.md, path-scoped rules and memory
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
`CLAUDE.md` is sent with every request, so every line in it is paid for in every session, needed or not. Item 1 of `current-plan.md` is to move what is not needed in every request into skills, path-scoped rules and reference files (an earlier pass is register 174, resolved). The skills (`WI-AGENT-002`) and the guard hook (`WI-AGENT-001`) now hold the push, session-close and shell-edit procedures, so parts of `CLAUDE.md` repeat them. Separately, after the memory refactor of 2026-11-30 some working rules lived only in the assistant's private memory, which a fresh session or another agent does not have (`WI-AGENT-003`: nothing only in memory).

**Destinations**
- `CLAUDE.md`: rules needed in almost any task, and safety rules.
- Path-scoped rules (`.claude/rules/*.md` with `paths` in the front matter): facts needed only when working in one area. They load when a matching file is read or edited, not when a command is only run, so a rule that must hold before any file is opened stays in `CLAUDE.md`.
- Skills: a procedure used at a known moment (`pre-push`, `session-close`).
- The guard hook: a rule a script can decide.
- Repository documents: the reference detail, for people as well as agents; a rule points to them.
- The assistant's memory: the lead's working preferences and private details only.

**Decisions**
- 2026-12-01: path-scoped rules in `.claude/rules/`, not folder `CLAUDE.md` files, because one rule can cover several folders (the assistant's recommendation; the lead said to proceed with it).
- 2026-12-01: the trim table (step 2) accepted in full, and the assistant's memory trimmed to private details and working preferences.

**Plan**
1. **Done 2026-12-01.** Move what lived only in memory into the repository, each piece once, with the rule pointing to the document:
   - `.claude/rules/tests-and-chaos.md` (test folders, `chaos/**`, the Maestro flows); the chaos-spec rules added to `chaos/README.md` ("Writing a test": additive, invariants about the spec's own data, recovery metrics only, a known gap stays visible), and a pointer from `docs/testing.md`.
   - `.claude/rules/mobile.md` (`apps/mobile-customer/**`, the mobile scripts); the pitfalls added to `apps/mobile-customer/README.md` ("Pitfalls").
   - `.claude/rules/front-door.md` (the README, `docs/index.md`, the hub pages); the front-door row of `docs/method/document-lifecycles.md` now says gaps go to the register and no counts that drift.
   - `CLAUDE.md`: mock customers are seed data, not auth-library logic.
2. **Done 2026-12-01; the lead accepted every row.** Trim `CLAUDE.md`:

   | Part of `CLAUDE.md` | Proposal | Moves to |
   |---|---|---|
   | What this repo is | "Nothing is deployed" becomes "nothing stays deployed" (DEV has been created and torn down through the pipelines, `WI-DEP-001`) | stays |
   | Redis and Cosmos test settings; Cosmos parameterized queries; the adapter pattern's detail; `dotnet format` after the last .NET edit | Keep one sentence of the adapter pattern (it applies to new infrastructure code anywhere) | `.claude/rules/dotnet.md` (`services/**`, `tools/**`) |
   | Local infrastructure and whole-stack commands | Keep `demo.mjs` and a pointer | `docs/operations/local-dev.md`, `scripts.md` (already there) |
   | Node packages and apps (the `npm ci` order, Relay) | | `.claude/rules/node.md` (`apps/**`, `packages/**`, `services/graphql-bff/**`) |
   | Before every push; `linux-check`; `terraform-checks` | One line: before a push, the `pre-push` skill, which chooses the gates | the skill (already there) |
   | Pushing and PRs | Keep: push only when asked; the lead opens and merges PRs; a pasted failure is a request to fix locally | the skill (already there) |
   | Specs, banners, `STATUS.md`, supersession; `mkdocs` not installed | Keep: unreconciled items go in the register in the same change; never edit ADR decision text | `.claude/rules/docs.md` (`docs/**`, `mkdocs.yml`) |
   | `_incoming/` and the read denies | Delete: the folder does not exist; the denies are enforced by `.claude/settings.json` | |
   | Shell edits | One line; the hook enforces it ([L-24](../../method/lessons.md)) | |
   | Architecture, `ENABLE_TEST_HOOKS`, secrets, work items, reporting results, test-only functionality, human approval | Keep | |

   As made: `.claude/rules/dotnet.md`, `node.md` and `docs.md` as in the table. Two one-line reminders stayed in `CLAUDE.md` because a command can be run without any file being opened, so a path-scoped rule would not load: the Redis and Cosmos connection strings, and the `npm ci` order. Added from the assistant's notes at the same time: the dates line in `CLAUDE.md`; in the .NET rule, `dotnet format` after the last edit, bounding a wait on a library call, and a mutation that must compile; in the Node rule, pacing load below the BFF's rate limit; in the docs rule, regenerating `TRACEABILITY.md` and checking a documented procedure in a plain shell; and the WSL setup and traps for the plugin evals in `scripts/agent/README.md`.
3. After the trim: check that a session working in each area still gets its rules (open a file there and see the rule loaded), and that `node scripts/docs/resume.mjs` and the skills still read correctly without the removed lines.

**Requirements / Acceptance Criteria**
- Nothing about the repository's rules or how to work in it lives only in the assistant's memory.
- Each fact is written once; a rule points to the document rather than repeating it.
- `CLAUDE.md` keeps every safety rule and every rule needed before a file is opened.

**Dependencies**
- `WI-AGENT-001` (the hook), `WI-AGENT-002` (the skills), `WI-AGENT-003` (nothing only in memory). Related: register 174 (the first pass).

**Verification**
Step 3's check in a fresh session; the Node gates (format, links).

**Definition of Done**
See `docs/process/definition-of-done.md`.

**AI-agent suitability**
Full; the lead approves the trim before it is made.

**Interfaces consumed**: none. **Events published/consumed**: none. **Data touched**: none.

**Open Points (working)**
- [x] Step 2: the lead accepts, changes or rejects each row of the trim table. **Resolved 2026-12-01:** every row accepted.
- [x] Whether a path-scoped rule loads in this setup as documented (step 3). **Resolved 2026-12-02:** yes; in the 2026-12-02 session on `feature/security-fixes-and-reorg`, `.claude/rules/front-door.md` and `.claude/rules/docs.md` were added to the session's context when a file under their paths was read or edited (reconcile record `docs/coordination/2026-12/2026-12-02T2018Z-reconcile-all-8ea8.md`, R20261202-1). Not checked: every rule's `paths` pattern.
