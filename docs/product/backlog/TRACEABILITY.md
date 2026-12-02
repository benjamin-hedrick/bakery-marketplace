# Traceability: work item to tests to evidence

> **Status:** Generated · do not edit; `node scripts/docs/traceability.mjs` regenerates it and `--check` verifies it. Files are matched by naming the work item id as a whole word, so a missing entry means the link is not written down, not that nothing tests it, and a work item that is a document has no test by nature. Tests are the files under `tests/` and `test/` folders; evidence is `docs/evidence/`. **Updated before each pull request and at a reconcile, not on every change:** between those, a newer banner, test or evidence record may not be shown here.

Of 58 work items marked Done: 31 are named by a test file, 23 by an evidence record, 17 by neither.

| Item | Title | Status | Test files naming it | Evidence records naming it |
|---|---|---|---|---|
| [AGENT-001](WI-AGENT-001.md) | A hook that denies Bash heredocs and sed -i | Done | `bakery-guard.test.mjs` | `plugin-evals-2026-11-30.md`, `skill-evals-2026-11-30.md`, `ai-usage-2026-11-30-second.md` and 1 more |
| [AGENT-002](WI-AGENT-002.md) | Project skills for the push and the session close | Done | *none* | `skill-evals-2026-11-30.md`, `ai-usage-2026-11-30-second.md` |
| [AGENT-003](WI-AGENT-003.md) | One file per session for the handoff, decisions, lessons, mistakes and usage | In progress | `resume.test.mjs` | `ai-usage-2026-11-30-second.md` |
| [AGENT-004](WI-AGENT-004.md) | Streamline the assistant's context: CLAUDE.md, path-scoped rules and memory | In progress | *none* | *none* |
| [AGENT-005](WI-AGENT-005.md) | Bounded analysis packets, run on several models and scored against answer keys | In progress | `analysis-tree.test.mjs` | *none* |
| [AGENT-006](WI-AGENT-006.md) | One explicit set of planning and tracking artifacts, and the working cycle that keeps them current | In progress | *none* | `inventory-2026-12-02.md` |
| [AGENT-008](WI-AGENT-008.md) | Inventory of the history, lessons and process artifacts that should leave this repository, and the peer repositories' overlap | In progress | *none* | `inventory-2026-12-02.md` |
| [ARCH-001](WI-ARCH-001.md) | C4 Diagrams — System Context + Container | Done | *none* | `baseline-2026-10-30.md` |
| [ARCH-002](WI-ARCH-002.md) | Capability Map / Business Architecture View | Done | *none* | *none* |
| [ARCH-003](WI-ARCH-003.md) | Data Model / API Contracts (per service) | Done | *none* | *none* |
| [ARCH-004](WI-ARCH-004.md) | Formal Event-Storming Session Output | Done | *none* | *none* |
| [AUTH-001](WI-AUTH-001.md) | JWT validation middleware + resource-ownership helper (/tools/auth-middleware equivalent) | Done | `JwtValidationTests.cs`, `MockOidcMiddlewareIntegrationTests.cs` | *none* |
| [AUTH-002](WI-AUTH-002.md) | Per-service resource-ownership check pattern + reference application | Done | `ResourceOwnershipHandlerTests.cs` | `findings.md` |
| [AUTH-005](WI-AUTH-005.md) | Local mock OIDC issuer — token minting + PKCE authorization-code flow | Done | `MockOidcMiddlewareIntegrationTests.cs` | *none* |
| [AUTH-006](WI-AUTH-006.md) | Service-to-service authentication (OAuth2 client credentials) | In progress | `ClientCredentialsIssuerTests.cs` | *none* |
| [AUTH-007](WI-AUTH-007.md) | Browser sessions: a server-side session behind an HttpOnly cookie (backlog N-01) | In progress | `RefreshTokenGrantTests.cs` | `README.md`, `findings.md`, `ai-usage-2026-11-01.md` |
| [CACHE-001](WI-CACHE-001.md) | Define CacheProvider interface + shared contract test suite | Done | `CacheProviderContractTests.cs` | *none* |
| [CACHE-002](WI-CACHE-002.md) | RedisCacheProvider implementation | Done | `RedisCacheProviderTests.cs` | *none* |
| [CACHE-003](WI-CACHE-003.md) | LocalCacheProvider + ResilientCacheProvider decorator | Done | `LocalCacheProviderTests.cs`, `ResilientCacheProviderTests.cs` | *none* |
| [CACHE-004](WI-CACHE-004.md) | ChaosCacheProvider decorator + fallback proof tests | Done | `ChaosCacheProviderTests.cs` | *none* |
| [CAT-001](WI-CAT-001.md) | Listing CRUD + modifier/allergy-flag model | Done | `ListingApiTests.cs` | `README.md`, `findings.md` |
| [CAT-003](WI-CAT-003.md) | Cache-aside for the published listings that browse and detail read | In review | `ListingCacheConfigTests.cs`, `ListingCacheRedisTests.cs`, `ListingCacheTests.cs` | `README.md`, `after-2026-11-07.md`, `baseline-2026-11-07.md` and 2 more |
| [CAT-005](WI-CAT-005.md) | Listing stock fields and vendor stock controls | Done | `ListingStockTests.cs`, `ConcurrencyContractTests.cs` | *none* |
| [CAT-006](WI-CAT-006.md) | Stock reservation and release endpoints | Done | `StockReservationTests.cs`, `BatchContractTests.cs` | `catalog-record-kinds-2026-11-18.md` |
| [CAT-007](WI-CAT-007.md) | Safe listing writes for the vendor's screens: an edit precondition, stock settings without the quantity, an idempotent create, and the BFF operations | In review | `listings.test.ts`, `CosmosCatalogTests.cs`, `ListingEditPreconditionTests.cs` and 4 more | `real-stack-2026-11-18.md`, `real-stack-2026-11-18.md`, `ai-usage-2026-11-18-c.md` and 2 more |
| [CAT-008](WI-CAT-008.md) | The vendor's listing and stock screens: list, create, edit, publish and adjust stock in the vendor's web app | In review | `vendor-listings.spec.ts`, `helpers.ts`, `listings.spec.ts` and 1 more | `real-stack-2026-11-18.md`, `real-stack-2026-11-18.md`, `ai-usage-2026-11-18-c.md` and 2 more |
| [CHAOS-001](WI-CHAOS-001.md) | Chaos scenarios, phase 1: the foundation, the events and cache layers, the C# services | In review | `ChaosHostTests.cs` | `ai-usage-2026-11-09-c.md` |
| [CHAOS-002](WI-CHAOS-002.md) | Chaos scenarios, phase 2: the repository, broadcast, payment, catalog-gateway and notification-sender layers | In review | `ChaosSenderTests.cs`, `ChaosHostTests.cs`, `ChaosRepositoryTests.cs` and 1 more | `ai-usage-2026-11-09-c.md` |
| [CHAOS-003](WI-CHAOS-003.md) | Chaos scenarios: the lost response, and the TypeScript library with the BFF's gate and client layers | In review | `chaos-outcomes.test.ts` | `README.md`, `README.md`, `flows-07-11-2026-11-11.md` and 3 more |
| [CHAOS-004](WI-CHAOS-004.md) | Chaos scenarios: a layer on the web servers' session store | In review | `session-outage.spec.ts`, `chaos-store.test.ts` | `README.md`, `README.md`, `README.md` and 1 more |
| [CHAOS-005](WI-CHAOS-005.md) | Chaos scenarios: the web apps' Relay network functions against an equivalence contract | Done | `relay-network.test.ts`, `relay-network.test.ts`, `relay-network-contract.ts` | `README.md`, `ai-usage-2026-11-16-b.md`, `ai-usage-2026-11-17-c.md` |
| [CHAOS-006](WI-CHAOS-006.md) | Chaos in the deployed dev environment: one scenario, aimed at chaos seed data, switched on per deployment, exercised by the standard suite | In progress | `06b-chaos.spec.ts`, `support.ts`, `match-vectors.test.ts` and 7 more | `dev-chaos-deployed-2026-11-22.md`, `local-dev-chaos-2026-11-21.md`, `module-refactor-2026-11-21.md` and 2 more |
| [CUST-002](WI-CUST-002.md) | Listing browse + detail view | Done | *none* | `findings.md` |
| [CUST-003](WI-CUST-003.md) | Cart + checkout UI | Done | *none* | *none* |
| [CUST-004](WI-CUST-004.md) | Order confirmation + order status view | Done | *none* | `baseline-2026-10-30.md` |
| [CUST-005](WI-CUST-005.md) | Allergen profile page | In review | `preferences.spec.ts`, `profile-page.spec.ts` | `ai-usage-2026-11-04.md`, `status-check-experiment-2026-10-30.md` |
| [CUST-006](WI-CUST-006.md) | Allergen conflicts on browse and detail | In review | `personalized.spec.ts`, `profile-page.spec.ts`, `conflictText.test.ts` | `maestro-flows-2026-11-04.md`, `ai-usage-2026-11-04.md`, `status-check-experiment-2026-10-30.md` |
| [CUST-007](WI-CUST-007.md) | Customer order history list | In review | `order-history.spec.ts`, `order-history.spec.ts`, `customer-orders.test.ts` and 1 more | `ai-usage-2026-11-04.md`, `baseline-2026-10-30.md`, `status-check-experiment-2026-10-30.md` |
| [CUST-008](WI-CUST-008.md) | Allergens in the cart and at checkout: show them, warn, and tell the bakery | In review | `checkout-allergens.spec.ts`, `checkout-allergens.spec.ts`, `cartAllergens.test.ts` | `ai-usage-2026-11-04.md` |
| [CUST-009](WI-CUST-009.md) | A fresh stock check when a customer adds an item to the order | In review | `stock.test.ts`, `add-stock-check.spec.ts`, `order-controls.spec.ts` and 2 more | `ai-usage-2026-11-07.md` |
| [CUST-010](WI-CUST-010.md) | The customer's order status stays current by polling | In review | *none* | `ai-usage-2026-11-07.md` |
| [DATA-001](WI-DATA-001.md) | Define IRepository<T> interface + contract tests | Done | `FakeRepositoryTests.cs`, `RepositoryContractTests.cs` | *none* |
| [DATA-002](WI-DATA-002.md) | CosmosRepository<T> implementation | Done | `CosmosRepositoryTests.cs` | *none* |
| [DEMO-001](WI-DEMO-001.md) | Demo path: script, checklist, topology and a cold run | In review | *none* | *none* |
| [DEP-001](WI-DEP-001.md) | Deployment path: images, deploy stage, dev environment, post-deploy smoke | In progress | `MockOidcFixedIssuerTests.cs` | `README.md`, `dev-chaos-deployed-2026-11-22.md`, `apply-and-teardown-prep-2026-11-20.md` and 20 more |
| [DEP-002](WI-DEP-002.md) | A UAT environment next to DEV: deployed on demand, promoted from a passing DEV run, torn down like DEV | Built | `chaos-not-deployed.test.mjs`, `dev-deploy.test.mjs`, `dev-stack-env.test.mjs` and 5 more | `dev-and-uat-teardown-2026-11-22.md`, `bootstrap-uat-2026-11-21.md`, `dev-roles-and-run-100-2026-11-22.md` and 6 more |
| [DEV-001](WI-DEV-001.md) | Scaffold the base .NET solution and project structure | Done | *none* | *none* |
| [DEV-002](WI-DEV-002.md) | Real docker-compose.yml | Done | *none* | `findings.md` |
| [DEV-004](WI-DEV-004.md) | Seed / fixture data script | Done | `walking-skeleton.spec.ts`, `SeederTests.cs` | `findings.md`, `findings.md` |
| [EVT-001](WI-EVT-001.md) | Define IEventPublisher/IEventSubscriber interfaces + envelope + contract tests | Done | `EventTransportContractTests.cs`, `InMemoryEventTransportTests.cs` | *none* |
| [EVT-003](WI-EVT-003.md) | RedisStreamsPublisher / RedisStreamsSubscriber implementation | Done | `RedisStreamsEventTransportTests.cs` | `findings.md` |
| [EVT-004](WI-EVT-004.md) | ChaosEventTransport decorator + failure proof tests | In review | `ChaosEventTransportTests.cs`, `RedisChaosEventTransportTests.cs` | `ai-usage-2026-11-09-c.md` |
| [GOV-001](WI-GOV-001.md) | Fill in the architecture review / change-management document | Done | *none* | *none* |
| [MGMT-001](WI-MGMT-001.md) | Draft the execution-level project plan | Done | *none* | `baseline-2026-10-30.md` |
| [MGMT-002](WI-MGMT-002.md) | Draft the risk register | In review | *none* | *none* |
| [MGMT-004](WI-MGMT-004.md) | Draft engineering standards (PR/review guidelines, onboarding) | Done | *none* | *none* |
| [MGMT-005](WI-MGMT-005.md) | Draft the budget / cost estimate | In review | *none* | *none* |
| [MGMT-007](WI-MGMT-007.md) | Draft the stakeholder communications plan | Done | *none* | *none* |
| [MGMT-008](WI-MGMT-008.md) | Draft the branching/release strategy | Done | *none* | *none* |
| [MOB-001](WI-MOB-001.md) | Customer mobile app (Android, Expo) with Maestro flows | In review | *none* | `README.md`, `maestro-flows-2026-11-04.md`, `maestro-flows-2026-11-04.md` and 1 more |
| [MOB-002](WI-MOB-002.md) | Android app: allergens in the cart and at checkout (show them, warn, acknowledge, tell the bakery), and who is signed in | In review | `05-allergens.spec.ts`, `identity.test.ts`, `flow-control.test.mjs` and 1 more | `README.md`, `maestro-flows-2026-11-04.md`, `maestro-flows-2026-11-04.md` and 2 more |
| [MOB-003](WI-MOB-003.md) | Android app: tests for the session logic and flows for a refused or expired session and for failed requests | In review | `api.test.ts`, `register.mjs`, `session.test.ts` and 1 more | `README.md`, `maestro-flows-2026-11-05.md`, `unit-tests-2026-11-05.md` |
| [NFR-001](WI-NFR-001.md) | Draft the Non-Functional Requirements document | Done | *none* | *none* |
| [NOT-001](WI-NOT-001.md) | Notification service: consume order events and dispatch through a sender adapter | In review | `RedisBatchDeliveryTests.cs` | `ai-usage-2026-11-03.md`, `ai-usage-2026-11-04.md` |
| [NOT-002](WI-NOT-002.md) | Notification templates for the order lifecycle | In review | *none* | `ai-usage-2026-11-03.md` |
| [OBS-001](WI-OBS-001.md) | Traces in deployed DEV: an OpenTelemetry collector to Application Insights, and the chaos scenarios' spans in the evidence | In progress | `proxy-trace.test.ts`, `dev-deploy.test.mjs`, `pipeline-structure.test.mjs` | `dev-and-uat-teardown-2026-11-22.md`, `dev-tracing-2026-11-22.md`, `dev-tracing-2026-11-23.md` and 3 more |
| [OPS-001](WI-OPS-001.md) | Draft the SLA/SLO document | Done | *none* | *none* |
| [OPS-002](WI-OPS-002.md) | Runbook: first scenario and the template | Done | *none* | `runbook-event-broker-2026-10-30.md` |
| [OPS-003](WI-OPS-003.md) | Draft the monitoring/alerting plan | Done | *none* | *none* |
| [ORD-001](WI-ORD-001.md) | Checkout (payment stubbed) | Done | `CheckoutApiTests.cs`, `CheckoutServiceTests.cs` | *none* |
| [ORD-002](WI-ORD-002.md) | Order aggregate + lifecycle states | Done | `OrderLifecycleTests.cs` | *none* |
| [ORD-003](WI-ORD-003.md) | PickupFulfillment strategy implementation | In review | `vendor-actions.spec.ts`, `vendor-live.spec.ts`, `vendor-actions.test.ts` and 7 more | `ai-usage-2026-11-07-b.md`, `ai-usage-2026-11-07.md`, `baseline-2026-10-30.md` |
| [ORD-004](WI-ORD-004.md) | FulfillmentStrategy interface (ACL boundary) | Done | `FulfillmentContractsTests.cs` | *none* |
| [ORD-005](WI-ORD-005.md) | Publish Order domain events via event backbone | Done | `OrderEventTests.cs`, `OutboxHostTests.cs`, `OutboxTests.cs` | `runbook-parked-order-outbox-2026-11-18.md` |
| [ORD-006](WI-ORD-006.md) | Order persistence via Repository<T> | Done | `CosmosOrderStoreTests.cs`, `OrderPersistenceTests.cs` | *none* |
| [ORD-007](WI-ORD-007.md) | Order action endpoints (confirm, decline, start, ready, complete, cancel) | Done | `OrderActionApiTests.cs`, `OrderActionTests.cs` | *none* |
| [ORD-008](WI-ORD-008.md) | Automatic confirmation of simple orders | Done | `journey.spec.ts`, `stack.spec.ts`, `vendor-queue.spec.ts` and 2 more | *none* |
| [ORD-009](WI-ORD-009.md) | Allergens recorded on the order | In review | `order-allergens.spec.ts`, `order-allergens.test.ts`, `OrderAllergenApiTests.cs` and 1 more | `ai-usage-2026-11-04.md` |
| [ORD-010](WI-ORD-010.md) | Payment methods as data: a customer's saved payment method is chosen at checkout, and the payment stub judges its token (replaces the decline switch and the X-Test-Payment header) | In review | `checkout.spec.ts`, `paymentMethod.test.ts`, `SeedCustomerProfilesTests.cs` and 6 more | `maestro-flows-2026-11-05.md`, `ai-usage-2026-11-04-to-06.md`, `ai-usage-2026-11-07.md` |
| [ORD-011](WI-ORD-011.md) | Cancel buttons: a customer cancels from the order page, a vendor cancels an accepted order from the queue | In review | `cancel.test.ts` | `ai-usage-2026-11-07.md` |
| [PORT-001](WI-PORT-001.md) | Prove Next.js Pages Router + Relay SSR | Done | *none* | `README.md`, `findings.md`, `findings.md` |
| [PORT-002](WI-PORT-002.md) | Walking skeleton: Next.js SSR → GraphQL BFF → C# API | Done | `walking-skeleton.spec.ts` | `README.md`, `findings.md`, `findings.md` |
| [PORT-003](WI-PORT-003.md) | Quality and CI baseline (Azure Pipelines) | Done | *none* | `README.md`, `findings.md`, `findings.md` and 2 more |
| [PORT-004](WI-PORT-004.md) | Cache contract for the listing path (all three layers) | In review | `cache-headers.spec.ts`, `stale-cart-checkout.spec.ts` | `findings.md`, `ai-usage-2026-11-07.md` |
| [PORT-005](WI-PORT-005.md) | Verify trace propagation and safe logs | Done | `TracingTests.cs` | `README.md`, `findings.md`, `findings.md` and 2 more |
| [PORT-006](WI-PORT-006.md) | Reconcile existing artifacts with ADR-0012 to ADR-0016 | Done | *none* | `baseline-2026-10-30.md` |
| [PORT-007](WI-PORT-007.md) | First-slice domain/API contract and GraphQL mapping | Done | *none* | *none* |
| [PREF-001](WI-PREF-001.md) | The customer's allergen profile (allergies and avoid) | In review | `preferences.spec.ts`, `CosmosPreferenceTests.cs`, `PreferenceApiTests.cs` and 1 more | `ai-usage-2026-11-04.md` |
| [PROD-001](WI-PROD-001.md) | Draft personas / Jobs-to-be-Done | Done | *none* | *none* |
| [PROD-004](WI-PROD-004.md) | Success metrics and OKRs | Done | *none* | *none* |
| [QA-001](WI-QA-001.md) | Test strategy and guides | Done | `accessibility.spec.ts` | `status-check-experiment-2026-10-30.md` |
| [QA-002](WI-QA-002.md) | Quality metrics and scripted baselines | In progress | *none* | `latency-2026-10-30.md`, `quality-report-2026-10-30.md` |
| [QUE-001](WI-QUE-001.md) | Order-status read-model (event-fed, not direct query) | Done | `vendor-orders.test.ts`, `VendorOrderReadModelTests.cs` | *none* |
| [QUE-002](WI-QUE-002.md) | web-queue-display app — live UI | Done | `queue.spec.ts` | `ai-usage-2026-11-01.md` |
| [QUE-003](WI-QUE-003.md) | Live updates to the vendor queue: push over a stream, polling kept (backlog N-04, ADR-0021) | Done | `vendor-live.spec.ts`, `live.spec.ts`, `graphql-stream.test.ts` and 6 more | `README.md`, `graphql-sse-review-2026-11-02.md`, `real-stack-2026-11-02.md` and 3 more |
| [QUE-004](WI-QUE-004.md) | The vendor's actions in the queue display: confirm, decline, start, ready, complete | In review | `vendor-actions.spec.ts`, `actions.spec.ts`, `queue.spec.ts` and 1 more | `README.md`, `real-stack-2026-11-18.md`, `real-stack-2026-11-02.md` and 1 more |
| [QUE-005](WI-QUE-005.md) | Allergens on the vendor's order card | In review | `queue-allergens.spec.ts`, `allergens.spec.ts`, `allergens.test.ts` | `ai-usage-2026-11-04.md` |
| [RATE-001](WI-RATE-001.md) | First rate limits: per address and per login at the web apps, a coarse backstop at the BFF (register item 128) | In review | `rate-limit.spec.ts`, `rate-limit.test.ts`, `rate-limit.test.ts` | `README.md`, `run-2026-11-02.md`, `load-soak-2026-11-03.md` and 1 more |
| [SEC-001](WI-SEC-001.md) | Per-environment Key Vault + managed identity RBAC grants (Terraform) | Built | *none* | `baseline-2026-10-30.md` |
| [SEC-003](WI-SEC-003.md) | Fail-fast startup validation for missing/malformed secrets | Done | *none* | *none* |
| [SEC-004](WI-SEC-004.md) | Pipeline security checks and Terraform validation | In progress | *none* | `README.md`, `dependency-audit-2026-11-07.md`, `ai-usage-2026-11-07-b.md` and 2 more |
| [SEC-005](WI-SEC-005.md) | Threat model, fuzz and property tests, load and soak, a dynamic scan, and a review statement (register item 129) | In review | `security-headers.spec.ts`, `security-headers.spec.ts`, `fuzz.test.ts` and 3 more | `README.md`, `fuzz-2026-11-02.md`, `load-soak-2026-11-03.md` and 2 more |
| [SEC-006](WI-SEC-006.md) | The dependency audit as a pipeline job, non-blocking first, then blocking | In progress | `pipeline-structure.test.mjs` | `image-scan-2026-11-23.md`, `ai-usage-2026-11-23-second.md`, `ai-usage-2026-11-23-third.md` |
| [SEC-007](WI-SEC-007.md) | A container image scan: a local script that runs Trivy in Docker, run once and recorded | In review | `image-scan.test.mjs`, `pipeline-structure.test.mjs` | `image-scan-2026-11-23.md`, `ai-usage-2026-11-23-second.md`, `ai-usage-2026-11-23-third.md` |
| [SRCH-001](WI-SRCH-001.md) | Matching listings against the customer's allergen profile (browse, detail, cart check) | In review | `personalized.spec.ts`, `ConflictMatcherTests.cs`, `PersonalizedListingApiTests.cs` and 1 more | `ai-usage-2026-11-04.md` |
| [TAG-001](WI-TAG-001.md) | The tag registry and the closed allergen list | In review | `tags.spec.ts`, `TagApiTests.cs`, `TagRegistryTests.cs` and 1 more | `ai-usage-2026-11-04.md` |
| [TAG-002](WI-TAG-002.md) | Tags on listings and options: vendor assignment, visibility, display | In review | `tags.spec.ts`, `listing-tags.spec.ts`, `TagAssignmentApiTests.cs` and 2 more | `ai-usage-2026-11-04.md` |
| [TAG-003](WI-TAG-003.md) | Filter the public browse by tag | In review | `tag-filter.spec.ts`, `listing-tags.spec.ts`, `tagFilter.test.ts` and 2 more | `ai-usage-2026-11-04.md` |
| [TAG-004](WI-TAG-004.md) | Diet tags in the customer's profile ("prefer") | In review | `diets.spec.ts`, `diet-preferences.spec.ts`, `dietText.test.ts` and 2 more | `ai-usage-2026-11-04.md` |
| [TOOL-001](WI-TOOL-001.md) | Domain event payload records (/tools/event-schemas) | Done | `DomainEventPayloadsTests.cs` | *none* |
| [TOOL-002](WI-TOOL-002.md) | Structured logging + correlation-ID helper (tools/BakeryMarketplace.Logging) | Done | *none* | *none* |
