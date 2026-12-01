# CLAUDE.md

Guidance for Claude Code in this repository. Keep it short: it is sent with every request. Rules for one area are in `.claude/rules/` (they load when a file there is read or edited); dated status belongs in the generated and planning documents named below, not here.

## What this repo is

A portfolio project: a pickup-based bakery and coffee marketplace, built to show architecture, product and engineering ownership. C# services (`catalog`, `ordering`, `notification`; `admin` is an empty scaffold), a Node/TypeScript GraphQL BFF, a customer web app, a vendor queue display, an Android customer app, shared libraries in `tools/` and `packages/`, and a large body of documentation. **It runs locally; nothing stays deployed** (DEV has been created and torn down through the pipelines). Don't describe anything as working unless you've run it.

Where the current state lives (read these, don't restate them here): `docs/product/backlog/STATUS.md` (generated from the spec banners), `docs/product/backlog/current-plan.md`, `docs/governance/open-items-register.md`, `docs/operations/local-dev.md`, `docs/operations/scripts.md` (every script and command).

**To resume, run `node scripts/docs/resume.mjs`:** the latest session's handoff and the git state now. Read `current-plan.md` only when choosing new work. Each session ends with its own file in `docs/sessions/` (the `session-close` skill; format in `docs/sessions/README.md`).

## Commands

.NET 10 (`.slnx` needs SDK 9+): `dotnet build BakeryMarketplace.slnx`; the two solutions, the test commands and `dotnet format` are in `.claude/rules/dotnet.md`. Redis and Cosmos tests need `REDIS_CONNECTION_STRING=127.0.0.1:6379` (not `localhost`) and `COSMOS_CONNECTION_STRING`.

- Local infrastructure (Docker): `docker compose up -d --build`; `node scripts/dev/init-env.mjs` creates the git-ignored `.env`; `docker compose down` resets all state. The whole stack on the host: `node scripts/dev/demo.mjs`. Everything else: `local-dev.md` and `scripts.md`.
- Node packages and apps: each has `npm ci`, `typecheck`, `test`, `format:check`, `lint`; run `npm ci` in `packages/web-session`, `packages/chaos` and `packages/customer-core` first (`.claude/rules/node.md`).
- **Before a push:** the `pre-push` skill, which chooses and runs the gates. CI is Azure Pipelines only (ADR-0015).
- `ENABLE_TEST_HOOKS` must never be set outside tests.

## Architecture (needs several files to see)

**Decisions live in `docs/architecture/adr/`.** Read the ADR index first. Amendments are appended as dated notes, never by rewriting an ADR's decision text.

- **Shape (ADR-0012/0013):** Next.js Pages Router apps → Node/TypeScript GraphQL BFF (Relay client) → C# REST services. In the cloud the BFF calls services through API Management; locally it calls them directly. **C# services own all business rules, pricing, availability and order state; the BFF is composition and error mapping only.** Don't put domain logic in the BFF or let the GraphQL schema become a second domain model.
- **Services (ADR-0009):** 13 bounded contexts grouped onto 4 services under a modular-monolith rule: co-located contexts still talk through the interfaces and events they would use if separate.
- **New infrastructure code follows adapter + fallback + contract test** (an interface, a real and a fake implementation, a shared contract-test base; detail in `.claude/rules/dotnet.md`).
- **Caching (ADR-0014):** authenticated or personalized responses default to `private, no-store`; order and cart data is never cached.
- **Correlation (ADR-0016):** W3C `traceparent` is the only propagated mechanism; `X-Correlation-Id` is a response-only alias of the trace id.
- **Auth:** every service validates tokens and ownership itself, even behind the gateway (zero trust, ADR-0006/0008); the middleware and the local mock issuer are in `tools/BakeryMarketplace.Auth`.

## Working conventions

- No secrets in files.
- **Work items are the unit of work.** Specs are `docs/product/backlog/WI-*.md`; a commit maps to one work item (say which in the message); a branch may group related items and is named for the theme. Trunk-based (`docs/process/branching-strategy.md`). Check `git status` before `git add -A`.
- **Pushing and PRs.** Push only when the lead asks; the lead opens and merges PRs. A pasted check failure or log is a request to fix locally and report, not to push (the `pre-push` skill).
- **Keep specs accurate.** The status banner on line 1 of a spec is authoritative; `STATUS.md` is generated from it (`.claude/rules/docs.md`). Never edit ADR decision text.
- **Unreconciled items go in `docs/governance/open-items-register.md`** in the same change that finds them.
- **Don't build functionality only to close a gap in testing** (an endpoint, flag, hook or branch that exists so a test can reach something). Use **data**: a new named seed data point, a fixture, or interfaces that already exist. Mock customers are seed data too, not auth-library logic, and adding one changes no code. If a test truly needs something new, ask first and say plainly that it is test-only. Existing test-only mechanisms (the Android flows' control server, the web app's `x-fixture` and `x-delay-ms` headers) are on the register for review, not to be extended.
- Report passed, failed, not-run and blocked results distinctly. Don't claim an endpoint, pipeline or deployment is operational without evidence.
- **Dates:** use the date the environment gives; when something happened (a merge), use the commit's date; never state a PR number that was not read from somewhere.
- **Shell edits:** write files with Write, change them with Edit; no heredocs or `sed -i` (the guard hook refuses them, lesson L-24). An edit script is written to a file and run, asserting each target occurs exactly once.

## Human approval required

Security, auth logic, IAM/RBAC changes. Before expanding the scope of a work item or refactoring code.
