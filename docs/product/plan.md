# Product plan

> **Status:** Draft · 2026-12-02, for the lead's review (`WI-AGENT-006` D4 and D5). Nothing it replaces is retired until it is accepted. The releases after R2 and every "proposed" below are the lead's to decide.

The one plan for the product: the releases, what each delivers, the milestones a person can see, and the epics behind them. Day-to-day work is tracked as issues (`WI-AGENT-006` D1), designs are in the specs (`docs/product/backlog/WI-*.md`), decisions are in the [ADRs](../architecture/adr/README.md), and the why is in the [vision](vision.md), [personas](personas.md) and [OKRs](okrs.md). This page changes at grooming, with a dated line in its revision log.

**The product:** a pickup-first marketplace for local bakeries, coffee shops and home-based vendors, with dietary safety at the centre of discovery, a live order queue for the vendor, and room to add delivery later without reworking the core ([vision](vision.md)). **The project:** a portfolio and learning project, almost entirely AI-written code under an AI-informed process (register 244); it runs locally, and cloud environments are created and torn down on demand.

## Releases

Releases are cumulative. R1 and R2 are retroactive: they name what was already built, so the history has a shape and the next target has a baseline. **A release ends with a git tag on its last commit** (the lead, 2026-12-02; the tag step joins the working cycle in `WI-AGENT-006`, and pushing a tag is the lead's, or the assistant's when the lead says so). The annotated tags `r1` and `r2` were made on 2026-12-02 (their notes taken from the R1 and R2 sections below) and pushed by the assistant on the lead's word.

| Release | Theme | State | Ends at |
|---|---|---|---|
| **R1** | **Runnable locally:** one customer journey end to end on a developer machine | Complete, 2026-10-29 | `a79531c2` ("slice 1 is complete"; the pipeline run of that day passed); tag `r1` |
| **R2** | **Extended and testable:** both sides of an order, dietary safety, an Android app, and the test, chaos, security and deployment machinery that shows it works | Complete (the lead, 2026-12-02): the functional scope is met; the adjustments and minor defects the 38 In review items may still need are accepted and handled in M6 | `1e1d4780` (`main` on 2026-12-02); tag `r2` |
| **R3** | **A two-sided marketplace without the seed script, on a reviewed baseline** | Not started; M6 and M7 agreed (the lead, 2026-12-02) | The milestones under R3 below |
| **Later** | MVP-lite remainder, the go-live pass, then the deferred extensions | Not started | Re-planned at grooming |

### R1: runnable locally (retroactive)

A customer signs in with the mock issuer, browses seeded listings with stock, customizes an item, chooses a pickup window, places a test order (the payment is a named stub: no money moves) and sees it Placed or Confirmed. The local stack is Docker Compose (Redis Streams, the Cosmos emulator, the mock issuer), three C# services, the GraphQL BFF and the customer web app; the real-stack journeys run locally and in the pipeline.
**Milestones:** M1 environment up, M2 backend walking skeleton, M3 browser-visible demo (all three in [`demo-milestones.md`](demo-milestones.md)). **Record:** [the slice 1 findings](../evidence/slice-1/findings.md), the [slice 1 status](../management/slice-1/01-project-status.md) and the documents beside it.

### R2: extended and testable (retroactive)

On top of R1:
- **The vendor's side:** the order read side, a live queue display with push and polling (ADR-0021), accept, decline, start, ready, hand over and cancel; the vendor's listing and stock screens (`CAT-007`, `CAT-008`).
- **Dietary safety end to end (vision principle 1):** a closed allergen list (ADR-0022), allergen profiles, conflict warnings on browse, detail and cart, the checkout acknowledgement, allergens carried to the vendor's card.
- **The customer's side, wider:** order history, order status by polling, saved payment methods judged by the stub, a stock check on add, cancel.
- **An Android customer app** (Expo; PKCE sign-in, ADR-0023) with Maestro flows against the real stack.
- **Notifications** (a consumer and a sender adapter; no real provider).
- **Shown to work:** browser sessions on the server (ADR-0019), rate limits, a threat model, a soak, a ZAP scan, a dependency audit and image scan; seeded chaos scenarios that found and fixed defects (ADR-0024); the listing cache; tracing across the web server, the BFF, ordering and catalog; the deployment path run against a DEV environment on Azure through the pipelines, then torn down (ADR-0020).
**Milestones:** M4 preferences and dietary filtering; the vendor queue and screens (the built part of M5's area). **Not in R2:** vendor onboarding, the admin console, a real payment, reviews, sponsored placement, a deployment that stays up.

### R3: a two-sided marketplace without the seed script, on a reviewed baseline

The largest product gap is that a vendor exists only because the seed script made one, and verification is a seeded event (vision principle 3). Milestones, in order (agreed by the lead, 2026-12-02):

| Milestone | A person can | Work (existing specs or epics) |
|---|---|---|
| **M6 Reviewed baseline** | Trust R2: the In review items decided, the design and code reviewed area by area, the findings tracked | Register 244, the 38 In review items, the open register items moved to issues (`WI-AGENT-006`); the review of the analysis runs' outputs (`WI-AGENT-005` step 5), whose findings feed the BFF review and decide register 243 |
| **M7 Vendor self-service** | Apply as a vendor, be verified, manage listings and stock in the browser | `VEN-001` (the vendor profile and application), `VEN-002` (the verification workflow: `Pending` to `Verified` or `Suspended`, an admin API with the Admin role, and the `VendorVerified` and `VendorSuspended` events), both Ready and both needing `admin-service` built from its scaffold; `CAT-007`, `CAT-008` (built) |

**Deferred to Later (the lead, 2026-12-02): the admin's screens** (`ADM-001` a vendor verification queue, `ADM-002` listing moderation; catalog lines, no spec). M7 does not need them: an admin verifies a vendor through `VEN-002`'s API.

**Under review: whether search joins R3** (open point 3). Not in R3 so far, to keep it small: sponsored placement, reviews, a real payment (each in Later).

### Later

- **MVP-lite remainder** (scope's legend): the admin's screens (`ADM-001`, `ADM-002`), sponsored placement as a flag, reviews, a real payment (`PAY-001`, Stripe Connect; a catalog line with no spec, needing a design pass and ADR-0005's amendment), free-text search.
- **Go-live pass** (the project plan's phase 7): SLOs measured, monitoring wired, more runbooks, an incident drill and postmortem (`LAUNCH-002`), one feature-flagged iteration; feature flags, data privacy and deletion, backup and recovery (`EPIC-FEATURE-FLAGS`, `EPIC-DATA-PRIVACY`, `EPIC-BACKUP-DR`).
- **Deferred, each with its trigger in the ADRs:** delivery and dispatch (the seam exists, ADR-0001), the ad-bidding platform, the B2B supplier flow, multi-region scale, refunds and chargebacks, vendor staff accounts, iOS.

## Feature map

Every product feature, the scope label it was given in September 2026 ([scope](scope.md)), its state now, and its release.

| Feature | Scope label | State, 2026-12-02 | Release |
|---|---|---|---|
| Catalog and listings, with customization | MVP | Built | R1 |
| Ordering and checkout with pickup windows | MVP | Built | R1 |
| Order lifecycle and the live order-queue display | MVP | Built | R1 (lifecycle), R2 (queue, actions) |
| Customer preferences and dietary constraints | MVP | Built (In review) | R2 |
| Search and discovery, dietary filtering | MVP | Partly: dietary matching built; free-text search not | R2 (matching), Later (free text) |
| Notifications and background processing | MVP | Built locally, no real provider | R2 |
| Android customer app | (not in the September scope) | Built (In review) | R2 |
| Vendor listing and stock management | (not in the September scope) | Built (In review) | R2 |
| Vendor onboarding and verification | MVP | Stub: seeded vendors, a seeded verification event | R3 (M7) |
| Admin and moderation console | MVP-lite | Not started | Later |
| Payments and vendor payouts | MVP-lite | Stub; saved payment methods built | Later |
| Sponsored placement in search | MVP-lite | Not started | Later |
| Reviews and trust | MVP-lite | Not started | Later |
| Delivery and dispatch, ad platform, B2B flow, multi-region | Deferred | Deferred | Later, on a trigger |

The portfolio artifacts by role (architecture, management, product, operations, platform, governance) stay in [scope](scope.md)'s second half.

## Cross-cutting tracks

Not releases, but planned work that runs beside them:
- **Process and AI collaboration:** `EPIC-REPO-OPS` (`WI-AGENT-003` to `008`): the tracking reset, the evals, the history inventory.
- **Quality:** register 244 (the reviews), the pipeline gates that are still soft (register 45, 90), the dependency and image scans becoming blocking (`WI-SEC-006`, `WI-SEC-007`).
- **Deployment:** DEV on demand (`WI-DEP-001`); UAT parked (register 235).

## What this plan replaces, and what was found in the sources

Read in full for this draft: [vision](vision.md), [scope](scope.md), [roadmap](roadmap.md), [demo milestones](demo-milestones.md), [project plan](../management/project-plan.md), the [slice 1 prioritized backlog](../management/slice-1/03-prioritized-backlog.md) and the [current plan](backlog/current-plan.md); the work items' banners. When this plan is accepted:

| Source | What carries into this plan | Fate |
|---|---|---|
| `roadmap.md` | Now, next, later and the deferred list | Retired (`WI-AGENT-008`) |
| `demo-milestones.md` | M1 to M5 as the milestones of R1 and R2 | Retired |
| `docs/management/project-plan.md` | The phases' content as the releases; phase 7 as the go-live pass | Retired |
| `current-plan.md` | Built, next; its "In flight" belongs to the session files and the tracker | Retired |
| `docs/management/slice-1/`, `portfolio-slice/` | R1's record; the estimates and the N-items are history | Retired |
| `scope.md` | Its domain table becomes the feature map above; its artifacts-by-role table stays | Kept, shortened |

**Drift found while reading** (stale today, and one reason to have a single plan; none is fixed in the sources, since they retire):
1. `roadmap.md` and `project-plan.md` say the deployment path was never applied and needs the lead's bootstrap; DEV has since been created, deployed to, smoke-tested and torn down through the pipelines (`current-plan.md`, builds 88 to 123).
2. `demo-milestones.md` (M5) and `vision.md` (principle 3) say no screen lets a vendor manage listings; `CAT-007` and `CAT-008` built them (In review).
3. `scope.md` counts 23 ADRs and 110 specs (24 and 131 now), has no row for the Android app, the vendor screens or chaos testing, and its state column is dated 2026-11-05.
4. `project-plan.md`'s phase 6 exit criterion points at an archived log and says it needs restating.
5. `roadmap.md`'s "Next" table is the slice 1 backlog's N-items, most of them done.

## Open points

1. [x] **R2's end. Resolved 2026-12-02:** complete at `main` as it is; the In review items' follow-ups go to M6.
2. [x] **Tags. Resolved 2026-12-02:** yes, and tagging becomes a step of the working cycle (`WI-AGENT-006`).
3. [ ] **R3's content:** M6 and M7 agreed and the admin's screens deferred (2026-12-02). Search: its target state is designed first (`WI-ARCH-005`, register 246), and the release that builds it is decided after; the lead's aim is to close the design gap and learn from it, not to pull search into R3.
4. [x] **Sizing. Resolved 2026-12-02:** relative sizing (S, M, L) continues; new measures for AI-paced work (usage, unattended risk, quality risk) and the delegation decision are worked out in `WI-AGENT-009`. No points and no dates.
5. [x] **`vision.md`. Resolved 2026-12-02:** rewritten high level (vision, mission, about, problem, users, value, success measures, principles, non-goals), with no current state or plan.

## Revision log

- 2026-12-02: first draft from the sources above (`WI-AGENT-006` D4, D5); the same day, the lead's answers: R2 complete, release tags, M6 and M7 agreed, the admin's screens deferred.
- 2026-12-02: M6 gains the review of the analysis runs' outputs (the first reconcile, R20261202-8, approved by the lead).
- 2026-12-02: the tags `r1` (`a79531c2`) and `r2` (`1e1d4780`) made, as annotated tags (release checklist step 4).
