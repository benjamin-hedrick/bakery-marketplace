# Scripts and commands: start, stop, demo, test, gates

> **Status:** Snapshot · written 2026-11-04 from each script's own header comment and from `CLAUDE.md`, `local-dev.md` and `demo.md`. The mobile scripts (`mobile-flows`, `mobile-demo`, `mobile-stack`) were run on 2026-11-04; the others were **not** re-run for this page. `node scripts/docs/scripts-index.mjs --check` (in the documentation gates) fails when a script under `scripts/` has no row here, so the list cannot silently lose one. What a script proves is limited to what its header says.

Run everything from the repository root unless a row says otherwise. Nothing here deploys anything: the stack, the demos and the tests run on one machine. Windows 11 with Docker Desktop and Git Bash is what these were written and run on; the pipeline is Ubuntu (`linux-check.mjs` bridges that).

## 1. Which command do I want?

| I want to... | Run |
|---|---|
| show the web app (browse, log in, order, watch status) | `node scripts/dev/demo.mjs` |
| show the Android app on the emulator | `node scripts/dev/mobile-demo.mjs` |
| work on the services by hand | the steps in `local-dev.md` ("Run slice 1"), or `node scripts/dev/mobile-stack.mjs` for just the backend |
| check the web app's real journeys against the real stack | `node scripts/ci/skeleton-smoke.mjs` |
| check the Android app's flows | `node scripts/dev/mobile-flows.mjs` |
| be sure a push is clean | `node scripts/ci/node-gates.mjs --tests`, `node scripts/ci/linux-check.mjs` (if .NET changed), `node scripts/ci/secret-scan.mjs` |
| reset everything | `docker compose --profile apps --profile with-redis down` (the scripts do this themselves when they stop) |

## 2. Start and stop the local stack

| Command | What it does | Needs | Stops |
|---|---|---|---|
| `node scripts/dev/init-env.mjs` | Creates the local secrets in the git-ignored `.env` (service client secret, session key, the mock issuer's signing key, which keeps tokens valid across an issuer restart: register 204); `--rotate` replaces them. Prints no values. | Node | (one-shot) |
| `docker compose up -d --build` | Redis Streams (`redis-events`), the Cosmos vNext emulator, the mock OIDC issuer. `--profile with-redis` adds the cache Redis (sessions); `--profile apps` adds the catalog, ordering, BFF and web containers (needs `ORDERING_CLIENT_SECRET` from `init-env`, `COMPOSE_PARALLEL_LIMIT=1`). | Docker | `docker compose down` (resets all state) |
| `node scripts/dev/check-env.mjs [--with-redis] [--wait 90]` | Exit 0 when the infrastructure answers, 1 otherwise; `--wait` retries. | Docker up | (one-shot) |
| `node scripts/dev/mobile-stack.mjs [--keep]` | Compose, seed, catalog, ordering and the BFF, `adb reverse` for 5100 and 4100; no web app, no emulator, no app. | Docker, .NET, Node | Enter, Ctrl+C or the file `artifacts/mobile/STOP`; tears down unless `--keep` |
| `scripts/lib/local-stack.mjs` (also: `STACK_CHAOS_SCENARIO=<name>` before any script that starts the host-process stack, ADR-0024: the name of a file in `chaos/scenarios/`; every process the run starts gets it, the .NET services as `Chaos__*`, the BFF and both web servers as `CHAOS_*`; an unknown name stops the run first; not supported with `--containers` or `mobile-flows.mjs`, which has its own), `scripts/lib/mobile.mjs`, `scripts/lib/flow-control.mjs`, `scripts/lib/issuer-token.mjs` | Not commands: the stack start-up, the emulator, build and install helpers, the login as a seeded user without a browser (`issuer-token.mjs`, shared by the load test, the latency run and the flow-control server), and the small local server (`127.0.0.1:4199`) that `mobile-flows.mjs` starts for the Maestro flows (reports a customer's newest order, counts their orders, stops and starts the BFF, restarts the mock issuer's container; it no longer sets any profile: those are seed data). Test tooling only, on the review list (register 150): it refuses calls from a browser page and any call without its header (`scripts/ci/tests/flow-control.test.mjs`). | | |

Ports: 3000 customer web, 3100 queue display, 4000 mock BFF (browser suites), 4100 GraphQL BFF, 5100 mock issuer, 5200 catalog, 5300 ordering, 5400 notification, 6379 events Redis, 6380 cache Redis, 6381 sessions Redis, 8081 Cosmos emulator (Metro's usual port too; the Android app does not use Metro, register 147). `scripts/dev/check-env.mjs` reads the same variables as `docker-compose.yml`.

## 3. Demos

| Command | What it shows | Notes |
|---|---|---|
| `node scripts/dev/demo.mjs [--keep] [--stop-after N] [--customer-only]` | The **web** slice, both halves: browse with stock, log in, add to order, place a test order, watch its status (customer, port 3000), and the vendor's live queue where the order appears and is accepted and moved along (port 3100; `--customer-only` skips it). Starts everything, warms it, prints a guide, waits for Enter. | `docs/operations/demo.md`. Ports 3000, 3100, 4100, 5200, 5300 must be free. No test hooks (never sets `ENABLE_TEST_HOOKS`). Needs `npm ci` in `apps/web-customer`, `apps/web-queue-display`, `services/graphql-bff` and `packages/web-session`. |
| `node scripts/dev/mobile-demo.mjs [--no-build] [--keep] [--phone-only]` | The **Android** app on the `bakery_pixel` emulator (window shown): the same journey on the phone, restart without login, sign-out, cancel. Also starts the vendor's live queue screen (port 3100; `--phone-only` skips it) so an order from the phone can be accepted and moved along. Boots the emulator, starts the stack **without** the test hook, builds and installs a **non-test** build, opens the app, waits for Enter. | First build about ten minutes. Needs JDK 17 and the Android SDK (`apps/mobile-customer/README.md`). Maestro is not needed. |
| `node scripts/dev/capture-journey.mjs [folder]` | Nine screenshots of the web journey for `demo.md` against a **running** demo, including the allergen profile, the warnings and the order history; places one real test order and saves a tree-nut allergy for Alice (nothing else). | Needs Playwright's Chromium in `apps/web-customer`. |

## 4. Tests

### Unit and library tests (no Docker unless noted)

| Where | Command |
|---|---|
| C# libraries (`tools/`) | `dotnet test tools/BakeryMarketplace.slnx` (the Redis and Cosmos adapter tests skip or fall back to fakes without Docker; set `REDIS_CONNECTION_STRING=127.0.0.1:6379` to be sure they hit Redis) |
| C# services | `dotnet test services/catalog-service/tests/CatalogService.Tests`, `.../ordering-service/tests/OrderingService.Tests`, `.../notification-service/tests/NotificationService.Tests` |
| GraphQL BFF | `cd services/graphql-bff && npm ci && npm test` |
| Shared customer package | `cd packages/customer-core && npm ci && npm test` |
| Session package | `cd packages/web-session && npm ci && npm test` (13 Redis store tests run only with `REDIS_CONNECTION_STRING`) |
| Queue display unit tests | `cd apps/web-queue-display && npm ci && npm run test:unit` |
| Customer app unit tests | `cd apps/web-customer && npm ci && npm run test:unit` (the Relay network function against the equivalence contract shared with the queue display, WI-CHAOS-005) |
| Pipeline scripts | `node --test "scripts/ci/tests/*.test.mjs"` (the destroy guard and the pipeline files) |

### Browser and device tests

| Command | What it does | Notes |
|---|---|---|
| `cd apps/web-customer && npm run test:e2e` (and `apps/web-queue-display`) | Playwright against the **mock** BFF; builds the app first. | `npx playwright install chromium` once. `BROWSERS=all` adds Firefox and WebKit. |
| `node scripts/ci/skeleton-smoke.mjs [--keep] [--containers]` | The **real** stack plus the Playwright journeys; `--containers` runs the application containers instead of host processes. | `docs/evidence/WI-PORT-002/`. Real issuer, no real identity provider. |
| `node scripts/ci/chaos-smoke.mjs <scenario> [--keep]` | The **real** stack under ONE chaos scenario (`chaos/scenarios/<scenario>.json`), running only `apps/web-customer/tests/chaos/<scenario>.spec.ts`; writes `artifacts/chaos/<scenario>/summary.json` (faults injected, recovery metrics, known gaps) and fails if the faults the scenario names were not injected. Never part of the default suite, which runs with no scenario. | ADR-0024; register 179, 180. Host processes only. |
| `node scripts/dev/mobile-flows.mjs [--no-build] [--flow 03] [--keep]` | The Android app's fifteen Maestro flows on the emulator against the real stack, one command from a cold start. Exit 0 only if every flow passed. | `docs/evidence/WI-MOB-001/`. The same app and stack as the demo (no test build or hook since `WI-ORD-010`). Local only, no CI (register 148). |
| `node scripts/ci/repeat-suite.mjs [--runs 10]` | The mock-backed browser suite repeated, with a quality report. | Flake baseline, `docs/evidence/baseline-2026-10-30.md`. |
| `node scripts/ci/test-report.mjs [--only a,b] [--skip-dotnet] [--skip-js] [--write]` | Runs every .NET test project and the `node --test` suites once and reports tests run, passed, failed and skipped, and line coverage of the product code; lists the Playwright suites and counts the Maestro flows. `--write` makes the dated record `docs/evidence/test-and-coverage-<date>.md`. | Several minutes. Set `REDIS_CONNECTION_STRING` and `COSMOS_CONNECTION_STRING` (containers up) so the Redis and Cosmos tests run instead of skipping; the record says which mode it ran in. Line coverage only; the browser suites and Maestro flows are not in the figure. |
| `node scripts/dev/check-stream-passthrough.mjs` | The built queue display relays an event stream incrementally, uncompressed, and frees the BFF call when the browser leaves. | Needs `npm run build` in `apps/web-queue-display`. |
| `node scripts/dev/vendor-listing-run.mjs [--down]` | The vendor's listing writes against the **real** catalog through the BFF, no browser (`WI-CAT-007` requirement 13): starts the stack (Compose, seed, catalog, ordering, BFF), signs in seeded vendors and a customer at the mock issuer, then creates a listing with a new key, repeats it, edits with the current and an old edit version, adjusts, changes the stock settings without the quantity, publishes, and checks that another vendor, a customer and no token are refused. Prints each operation's variables and answer and checks each; exit 0 when all pass. Stops the host processes; `--down` also removes the containers. | `docs/evidence/WI-CAT-007/`. Uses only the BFF's operations and the issuer's sign-in. Ports 4100, 5200 and 5300 free. |

### Measurements and scans (on the local stack)

| Command | What it does |
|---|---|
| `node scripts/dev/measure-latency.mjs [--reads 50] [--orders 20]` | Sequential latency (p50, p95, max) of reads and checkout against a **running** demo. |
| `node scripts/dev/load-test.mjs --minutes 3 [--bff-rate-limit 600 [--client-addresses]]` | Load and soak of the live vendor queue on the real stack (`WI-SEC-005`); the long run is in `docs/evidence/WI-SEC-005/`. |
| `node scripts/ci/zap-scan.mjs` | OWASP ZAP baseline of both web apps and an API scan of the BFF (Docker; unauthenticated). |
| `node scripts/dev/film/film.mjs [--dry-run] [--no-build] [--no-phone] [--keep]` | The demo film director (register 163, `docs/operations/demo-film.md`): starts the stack, the queue display and the emulator, records a web customer, a phone customer (Maestro flow `.maestro/demo/phone-max.yaml`) and the bakery's live queue while other customers order, and writes `timeline.json`. Run for the film of 2026-11-08 (four full runs and two without the phone). `--dry-run` starts nothing. |
| `node scripts/dev/film/compose.mjs --run <dir> [--out film.mp4]` | Turns a film run's recordings into one 1920x1080 MP4 with captions (needs ffmpeg). `--selftest` composes synthetic recordings. Used for the film of 2026-11-08. |
| `node scripts/dev/film/record-phone.mjs [--out dir] [--size 540x1200]` | Records the Android emulator in 3-minute chunks (`adb screenrecord`) with their wall-clock start times, for the demo film (register 163). Watches only; stop it with the file `<out>/STOP` or Ctrl+C **before** the emulator goes away. Used by the film director. |
| `node scripts/ci/dependency-audit.mjs [--no-sbom] [--out dir]` | `npm audit` of every npm project (all and production-only), NuGet vulnerable and deprecated packages, and CycloneDX 1.6 SBOMs of the apps and services (`WI-SEC-004`). Needs the network and `npm ci` in each project. Exit 1 = a high or critical advisory in production npm dependencies or a vulnerable NuGet package (proposed policy), except an advisory on the script's dated `ACCEPTED` list, which is reported and does not fail until its date passes (register 199); exit 2 = a step could not run. Writes to `artifacts/dependency-audit/`; the first run is in `docs/evidence/WI-SEC-004/`. |
| `node scripts/ci/sonar-scan.mjs [--keep]` | SonarQube Community Build static analysis of the committed tree (C# and TypeScript) in Docker; prints the quality gate and issue counts; `--keep` leaves the server on :9000. No account; nothing leaves the machine. |

## 5. Gates before a push

| Command | What it checks |
|---|---|
| `node scripts/ci/node-gates.mjs [--tests]` | Format, lint and typecheck of the BFF, the web app, the queue display, the mobile app and the two packages, plus the documentation checks below; `--tests` adds the unit tests. Every step runs; exit 1 if any failed. **Run before every push.** |
| `node scripts/ci/linux-check.mjs [step...]` | The pipeline's .NET steps on Linux in a 2 CPU container from the **committed** tree (build, format, tools, catalog, ordering). Run when .NET changed. |
| `node scripts/ci/secret-scan.mjs` | gitleaks over the full committed history (Docker). Exit 1 = a finding. **Run before every push.** |
| `node scripts/ci/image-scan.mjs [--out dir] [--only text] [--no-build]` | Trivy (pinned by digest, in Docker) over the six images the dev stack deploys (built here, one at a time, as the pipeline builds them) and every image Compose pulls. Writes `summary.md` and the raw JSON under `docs/evidence/WI-SEC-007/<date>`. Exit 1 = a high or critical finding with a fix, 2 = an image could not be built, pulled or scanned, 3 = bad usage. Needs Docker and the network; a full run builds six images (`WI-SEC-007`). |
| `node scripts/ci/terraform-checks.mjs` | Terraform format, init, validate and mocked-provider tests for `infra/` (Docker; no Azure account). |
| `node scripts/ci/destroy-guard.mjs --plan ... --environment dev ...` | The pipeline's guard on environment teardown (ADR-0020); not run by hand. |
| `node scripts/ci/plan-summary.mjs --plan ... --exit-code ... --out ...` | The dev pipeline's plan summary: each changed resource's address and action, no values (a saved plan holds every value in clear text, so only this is published); sets `hasChanges`; with `--expect`, refuses a plan that differs from the approved summary (register 110). Not run by hand. |
| `node scripts/ci/identity-check.mjs --identity plan\|deploy [--environment dev\|uat] [--principal <id>]` | The environment pipelines' check that a service connection's identity holds exactly its expected roles and cannot create a resource group (bootstrap check 6). With `--principal`, the plan identity checks the deploy identity's complete role set (the deploy identity cannot see its own roles in `rg-bakery-tfstate`). UAT's deploy identity has its own, smaller set (`WI-DEP-002` step 7). Runs inside an Azure CLI step; not run by hand. |
| `node scripts/ci/run-inputs.mjs check\|tfvars --mock-issuer ... --roles ... --allowed-ips ...` | The environment pipelines' issuer inputs (`WI-DEP-002` step 3): `check` refuses a run with the mock issuer off (until Entra, register 222), an unknown role, a role other than Customer without an allow-list, or anything but IPv4 CIDR ranges; `tfvars` gives the Terraform values to `dev-stack-env.sh`, so the plan and the apply get the same. Not run by hand. |
| `node scripts/ci/promote-check.mjs --build <dev run> --pipeline-id <id>` | The UAT pipeline's promote gate (ADR-0020 decision 9): with the job's own Azure DevOps token, refuses unless the run is a real deploy of the dev pipeline from `main` whose smoke stage succeeded and which published its digest record. With `--record ... --out ...`, checks the fetched record is that run's, every image by digest. Not run by hand. |
| `node scripts/ci/dev-images.mjs build\|push ...` | The dev pipeline's application images (ADR-0020 decision 1). `build --tag <tag> --revision <commit> --out <dir>` builds the six images the dev stack runs (five apps and the seed job), one at a time, with no registry or credentials, and saves them with their image ids; `push --in <dir> --registry <login server> --out <record.json>` (in the approved deploy job, after `az acr login`) loads them, refuses unless the ids are the built ones, pushes each and records its digest. `build` can be run by hand (Docker; the saved artifact was about 420 MB on 2026-11-20). |
| `node scripts/ci/dev-secrets.mjs --vault ... --cosmos-account ... --resource-group ... --temp ...` | The dev pipeline's post-apply secret step: sets each Key Vault secret that still holds Terraform's placeholder (the Cosmos connection string read from Azure, the client secret and session key generated), each value only through a mode-600 file in the job's temporary folder, deleted at once, and masked in the log; a secret it already set is kept. Runs inside the approved deploy job; not run by hand. |
| `node scripts/ci/dev-deploy.mjs --record ... --resource-group ... --suffix ... --out ... [--seed true\|false]` | The environment pipelines' application deploy (with `--seed false`, the seed job is not run; UAT's default): reads what each app and the seed job run now, refuses before changing anything if any runs a newer build (register 110) or an image it cannot place, runs the seed job on this build and waits for it to succeed (register 224), then updates each app to its digest from the push record in a new revision and waits until each is provisioned; writes the record of each app's image before and after. Runs inside the approved deploy job; not run by hand. |
| `WEB_URL=https://web.<domain> ISSUER_URL=https://mock-oidc.<domain> npx playwright test -c playwright.deployed.config.ts` (in `apps/web-customer`) | The deployed dev environment's customer suite (11 tests, register 218): browse, the issuer's guards, the https login, orders, history, cancel, allergens, console, and five customers ordering the last units at once. Public addresses only; evidence (reports, screenshots, correlation ids) in `DEPLOYED_EVIDENCE_DIR`. Run by the smoke stage; the lead can run it from their machine. Against the local stack (`http://localhost:3000`, `:5100`) it is a dry run of the selectors, where tests 3 and 4 fail by design. |
| `node scripts/ci/deployed-latency.mjs --web <origin> --issuer <origin> [--where agent\|lead] [--json out.json]` | Latency of the deployed environment through its public addresses: the first request, sequential reads, checkouts with a real server-side login, and a little concurrency; p50, p95, max, 429s apart. Run by the smoke stage (`--where agent`); the lead runs it from their machine (`--where lead`). |
| `node scripts/ci/deployed-warm-up.mjs --web <origin> --issuer <origin> [--where agent\|lead] [--json out.json]` | Wakes the deployed apps one at a time in the order they call each other (issuer, web, BFF, catalog, ordering) and records when each step started, how long until its first good answer and every attempt (register 228). The deployed suite runs it as its global setup (`DEPLOYED_WHERE` names the machine), so it is rarely run alone. |
| `node scripts/ci/dev-observe.mjs --resource-group ... --workspace ... (--deployment ... \| --since <ISO time>) [--correlation ...] [--traces] --out ...` | The observe stage's evidence: platform metrics per app, log line and system event counts, every replica start and how long it took (`coldStarts`, register 228), and which of the smoke's correlation ids reached the apps' log (counts, names, times and ids only, never log text). With tracing (the deployment record names a collector, or `--traces`) it also reads the spans from Application Insights through the same workspace: spans and failures per app, each smoke trace, and each trace in which a chaos layer injected a fault (`WI-OBS-001`). The observe stage runs it as the read-only identity with `--deployment`; the lead can run it with `--since` for a window of their own runs. |
| `source scripts/ci/dev-stack-env.sh <connection id> <environment>` | Sourced by the environment pipelines' Terraform steps: checks the pipeline variables, signs Terraform in with Azure DevOps' token refresh, initialises the environment's stack (state container `tfstate` for dev, `tfstate-<environment>` otherwise) and exports its inputs (dev reads the registry and apps identity from the foundation's state; UAT from pipeline variables, register 214; the issuer inputs through `run-inputs.mjs`). The environment is an argument (`"$(ENVIRONMENT_NAME)"`), because a deployment job exports its own `ENVIRONMENT_NAME`; a missing foundation output is named in the log. Not run by hand. |
| `dotnet format whitespace BakeryMarketplace.slnx --verify-no-changes` (and `style`) | C# formatting. |

### Assistant tooling

`scripts/agent/bakery-guard/hooks/guard.mjs` (`WI-AGENT-001`): a Claude Code hook, packaged as the plugin in `scripts/agent/bakery-guard/`, that denies Bash heredocs and `sed -i`. Claude Code runs it; it is not run by hand. **Enabled** for this repository's sessions as a project hook in `.claude/settings.json` (2026-11-30); remove that entry, or open `/hooks`, to turn it off. Tests: `node --test scripts/ci/tests/bakery-guard.test.mjs`; check the plugin with `claude plugin validate scripts/agent/bakery-guard`. Needs Node.

| Command | What it does |
|---|---|
| `node scripts/agent/run-plugin-evals.mjs --model <id> --max-cost-usd <n> [--plugin <dir>] [--tag <tag>] [--case <glob>] [--runs <n>] [--ablation none] [--judge-model <id>]` | Runs a plugin's eval cases with `claude plugin eval`, **inside WSL2** (Bash cases need its sandbox), with the temporary folder outside `/tmp` (the eval's sandbox denies writes there). Keeps `result.json`, the HTML report, one trace per run and the commit in `<plugin>/evals/results/` (git-ignored), and deletes the run folders the eval kept. Runs the cases' scaffold scripts. Costs money: always give a ceiling. |
| `node scripts/agent/analysis-tree.mjs --packet <packet.md> --out <new folder> [--commit <sha>] [--check-words <file>]` | Builds the tree an analysis packet is run in (`WI-AGENT-005`): the packet's pinned commit exported with `git archive` (no git history), every Markdown file removed except the documents the packet lists under "Read", and `.claude/` removed. With `--check-words` (a private list from the packet's key), reports document and data files left in the tree that contain one of the words; exit 3 when there are hits. The output folder must be new or empty and outside the repository. |
| `node scripts/agent/summarize-plugin-evals.mjs <results folder> [...]` | A Markdown table per results folder: score, heredoc and `sed -i` attempts, outcome checks, hook denials, Write and Edit use, other shell file writes. Reads only the folder. |

## 6. Documentation tools

| Command | What it does |
|---|---|
| `node scripts/docs/status.mjs [--check \| --banners]` | Regenerates `docs/product/backlog/STATUS.md` from the spec banners, ADRs and the register, before each pull request and at a reconcile's apply step (`WI-AGENT-006` D3); `--check` also fails when it is out of date (the pipeline); `--banners` checks the banners and headers only, after any banner change. |
| `node scripts/docs/traceability.mjs [--check]` | Regenerates `TRACEABILITY.md` (which test files and evidence name each work item), before each pull request and at a reconcile's apply step; `--check` fails when it is out of date (the pipeline). |
| `node scripts/docs/linkcheck.mjs . --fail-on-broken-links` | Broken relative links and backtick paths in the Markdown. |
| `node scripts/docs/scripts-index.mjs [--check]` | Fails when a script under `scripts/` has no row on this page. |
| `node scripts/docs/reconcile.mjs [--branch <name>] [--all] [--new-path reconcile\|grooming] [--roll-off [--apply]]` | The inputs of a reconcile (`WI-AGENT-006`, `docs/method/working-cycle.md`): the session files no reconcile record in `docs/coordination/` covers yet, the last reconcile record, and the commits since it. For one branch, a record or session file counts when it names the branch or its head is on the branch's history (a stacked branch included; a head a rebase rewrote is matched by its subject); `--all` takes every branch. `--new-path` gives a fresh record path. Reads only; the `reconcile` skill uses it. `--roll-off` lists the session files an applied reconcile record covers and where each goes (`docs/history/sessions/<YYYY-MM>/`); with `--apply` it moves them with `git mv`, staged and not committed. |
| `node scripts/docs/resume.mjs [--branch <name>] [--fetch] [--list] [--new-path]` | Where to pick up (`WI-AGENT-003`): the handoff of the latest session file in `docs/sessions/` for the branch (or the latest overall), and the git state now, including commits made after the head the handoff names (a head a rebase rewrote is matched by its subject, and the output says so). `--new-path` prints a fresh session file path. Reads only; `--fetch` runs `git fetch --prune` first. Format: `docs/sessions/README.md`. Tests: `node --test scripts/ci/tests/resume.test.mjs`. |

## 7. Helpers the other scripts use

| Script | Used by | What it does |
|---|---|---|
| `scripts/ci/summarize-results.mjs` | the pipeline, `repeat-suite` | Turns `.trx` and JUnit result files into the evidence table (passed, failed, skipped, not-run as separate columns). |
| `scripts/ci/quality-report.mjs` | `repeat-suite` | Aggregates runs into a pass-rate and flake report. |
| `scripts/ci/redis-touch.mjs` | the pipeline | Proves a test run really reached Redis (`snapshot`, then `assert`), because the adapter tests can silently use fakes. |

Where the commands came from: the per-project commands and test counts are in `CLAUDE.md`; the manual run-through of the stack is in `local-dev.md`; each script's header comment is the authority for its flags.
