# Testing: design, execution and coverage

> **Status:** Current · written 2026-11-08 as a guide to documents that already exist, revised 2026-11-16 (chaos scenarios added; figures that drift removed) and 2026-11-17 (the newer test record). Counts and coverage come from the generated record [`evidence/test-and-coverage-2026-11-17.md`](evidence/test-and-coverage-2026-11-17.md) and from the evidence records linked in each row; run `node scripts/ci/test-report.mjs --write` for a newer one.

The test approach is built on one rule, a test is evidence only if it can fail, and on checking that rule instead of assuming it: tests are broken on purpose, repeated to measure flakiness, run on a clean Linux agent because the development machine is Windows, and run again with faults injected on purpose.

## Design

The layers, from the cheapest to the widest claim ([test strategy](process/test-strategy.md) has what each one proves and what it does not):

| Layer | What it checks | Where |
|---|---|---|
| Unit | Cart, checkout input, allergen matching, session logic, the queue display's logic | `packages/customer-core`, `packages/web-session`, `apps/mobile-customer`, `apps/web-queue-display` |
| Contract | Every adapter (cache, repository, event transport, session store) passes one shared suite written against its interface | `tools/tests/*`, `packages/web-session/tests`, [patterns 1](architecture/patterns.md) |
| Service | The catalog, ordering and notification services hosted in process, on in-memory backends or on Redis and the Cosmos emulator | `services/*/tests` |
| BFF | Field mapping, error mapping, token forwarding, generated-input tests | `services/graphql-bff/test` |
| Browser, mock-backed | Each web app in a real browser against a mock BFF, including accessibility scans; Chromium by default, Firefox, WebKit and phone profiles on request | `apps/web-customer/tests/e2e`, `apps/web-queue-display/tests/e2e` |
| Real stack | Browser journeys against the real services, database, event stream and issuer | `apps/web-customer/tests/skeleton`, `scripts/ci/skeleton-smoke.mjs` |
| Mobile | Maestro flows on an Android emulator against the real stack | `apps/mobile-customer/.maestro` |
| Chaos scenarios | Seeded faults injected at the existing interfaces (the event transport, the repository, the cache, the broadcast, the payment processor, the catalog gateway, the notification sender, the BFF's door and its clients, the web app's door, the web servers' session store), one scenario per run on the whole local stack, with invariants checked afterwards: no order lost or duplicated, stock exact, the vendor's queue converges, no notification sent twice ([ADR-0024](architecture/adr/0024-chaos-scenarios.md), [`chaos/README.md`](../chaos/README.md)) | `chaos/scenarios`, `apps/web-customer/tests/chaos`, `scripts/ci/chaos-smoke.mjs` |

The chaos specs are additive: every other test runs with no scenario, and a chaos spec runs only under the scenario it was written for. How to write one (invariants about its own data, recovery metrics only): [`chaos/README.md`, "Writing a test"](../chaos/README.md#writing-a-test).

Working rules, each with the reason it exists ([test strategy, principles](process/test-strategy.md), [lessons](method/lessons.md)):

1. **A test is evidence only if it can fail.** Mutation checks break the code on purpose and the intended test must fail; the first sample found a test that exercised the framework instead of the project's code.
2. **Prove it on a clean Linux agent.** Most of the early test failures passed locally and failed only there.
3. **Real dependencies where the claim is about them,** and a skipped test is never counted as a pass: results are reported as passed, failed, skipped and not run.
4. **Repeat to believe a fix.** One green run does not show a flake is gone.
5. **Every wait in a test has a time limit,** so broken code fails a test instead of hanging it.
6. **A test does not fail because data or another test was added** (register 178). Tests name seed data points by id and never enumerate the seed or a mock fixture; a test that needs a count takes it from the seed (`SeedData`) or the fixture (`FIXTURE_A`); a test that changes shared data brings what it takes or puts back what it found (`bringStock`, `setStock`, cleanup in `afterEach`); a test that needs something unique adds a new named seed data point.
7. **A passing check shows it observed its subject:** the fault was injected, the load reached the service, the skip path was taken, the grader read the file. A green result that cannot show this is not evidence ([lesson L-47](method/lessons.md#l-47-a-passing-check-must-show-it-observed-its-subject)).
8. **Test fixtures use made-up work item ids,** because `TRACEABILITY.md` counts every test file that names a real id as one of that item's tests: an id in a fixture would be read as coverage.

How to write and review a test: [Playwright guide](process/playwright-guide.md), [test-review checklist](process/test-review-checklist.md), [verification policy](process/verification-policy.md) (which checks each kind of change carries).

## Execution

- **Before every push:** `node scripts/ci/node-gates.mjs` (format, lint, typecheck and the documentation checks in every JavaScript project), `scripts/ci/linux-check.mjs` (the .NET steps in a Linux container limited to two CPUs), `scripts/ci/secret-scan.mjs` over the full history ([quality gates](process/quality-gates.md)).
- **In the pipeline:** one job per area in [`azure-pipelines.yml`](../azure-pipelines.yml) (secrets, documentation, Terraform, .NET, the BFF, each web app, the session package, the Android app's unit tests, the real-stack skeleton); the .NET job asserts that the Redis tests really reached Redis. The Cosmos emulator tests run locally, not in the pipeline (register item 65).
- **What has been run, and what it showed:**

| Run | Result | Record |
|---|---|---|
| The customer app's mock-backed browser suite, repeated ten times | no failures | [quality report](evidence/quality-report-2026-10-30.md), [baseline](evidence/baseline-2026-10-30.md) |
| The early test failures, classified | most found only on a clean agent; causes and fixes recorded | [test reliability](evidence/test-reliability/findings.md) |
| Mutation checks | by hand over slice 1 and on each cache invalidation rule; the sample found one test of the framework | [test reliability](evidence/test-reliability/findings.md), [baseline](evidence/baseline-2026-10-30.md), [WI-CAT-003](product/backlog/WI-CAT-003.md) |
| Cross-browser, mock-backed | the Firefox and WebKit failures classified as test flaws, not application defects | [cross-browser](evidence/cross-browser/mock-backed-2026-11-06.md), [diagnosis](evidence/cross-browser/diagnosis-2026-11-06.md) |
| Real-stack journeys, the Android flows in one run, every unit and service suite | all passed on 2026-11-09; on 2026-11-16 one session-package test failed once in the full run and passed in eight reruns (register item 191); every unit and service suite passed in the full runs of 2026-11-17 | [runs of 2026-11-09](evidence/runs-2026-11-09.md), [test record of 2026-11-17](evidence/test-and-coverage-2026-11-17.md); the first runs are in [slice 1](evidence/slice-1/findings.md) and the [Android records](evidence/WI-MOB-001/maestro-flows-2026-11-04.md) |
| Chaos scenarios on the whole local stack | no order lost or duplicated in any scenario; the runs found defects in the outbox's parking rule, the event consumers and checkout's handling of a lost payment answer, which were fixed and re-run | [chaos runs](evidence/WI-CHAOS-003/README.md), [Android flows under a scenario](evidence/WI-CHAOS-003/flows-07-11-2026-11-11.md) |
| Generated-input tests, load and soak, a dynamic scan | found and fixed two BFF defects; no order missed in a one-hour soak; ZAP with no high finding | [WI-SEC-005](evidence/WI-SEC-005/load-soak-2026-11-03.md) |
| Static analysis and dependencies | a SonarQube scan triaged rule by rule; an npm and NuGet audit with SBOMs | [Sonar](evidence/sonar/triage-2026-11-06.md), [audit](evidence/WI-SEC-004/dependency-audit-2026-11-07.md) |
| A failure injected in a runbook | the event broker stopped during checkout: orders confirmed, events delivered after recovery | [runbook run](evidence/runbook-event-broker-2026-10-30.md) |

## Coverage

The record [`evidence/test-and-coverage-2026-11-17.md`](evidence/test-and-coverage-2026-11-17.md) is generated by `node scripts/ci/test-report.mjs --write`: it runs every .NET test project and every `node --test` suite once, and reports tests run, passed, failed and skipped, and line coverage of the product code, with the commit and the mode (whether Redis and the Cosmos emulator were up, since their tests skip without them). It lists the browser suites and counts the Maestro flows, whose results are in the evidence above.

To run it in the full mode, start the containers and name them: `docker compose up -d`, then `REDIS_CONNECTION_STRING=127.0.0.1:6379` and `COSMOS_CONNECTION_STRING=AccountEndpoint=http://localhost:8081/;AccountKey=<the emulator's published key>` (the [local-development page](operations/local-dev.md) shows how to read the key).

Coverage is line coverage from the unit and service tests. The web apps' screens and the Android screens are exercised by the browser suites and the Maestro flows, which this measurement does not include (register item 185).

## Read next

[Test strategy](process/test-strategy.md) · [quality gates](process/quality-gates.md) · [patterns](architecture/patterns.md) (what each technique is tested against) · [chaos scenarios](../chaos/README.md) · [evidence index](evidence/README.md) · [performance and NFRs](performance-and-nfrs.md) · [AI collaboration](method/ai-collaboration.md) (the errors the controls caught)
