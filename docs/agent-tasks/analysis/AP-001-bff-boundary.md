# AP-001: business rules outside the C# services

**Declared level:** 2
**Version:** 2 · pinned to commit `d7c2de9` · 2026-12-01 (version 2: exact paths read at once, the BFF's telemetry files left out, the output written before following calls)
**Work item:** WI-AGENT-005
**Status relative to prior work:** none

## The question

Does code in the GraphQL BFF, or in the shared core of the customer apps, make a decision that the architecture gives to the C# services? Judge it against these rules.

ADR-0013 (the GraphQL BFF):

> **The BFF owns**: the client-facing GraphQL schema, resolver composition, typed downstream REST clients for the C# services, request batching where justified and tested, and stable client-safe error mapping.
>
> **The BFF does not own**: business rules, persistence, pricing, availability, pickup eligibility, order state transitions, or authoritative validation. Those stay in the C# services (ADR-0009/ADR-0010). The GraphQL schema is a composition contract, not a second domain model.

ADR-0017 (stock and availability), decisions 4 and 5:

> **Reserve at `Place`, release on any cancellation.** `ordering-service` asks catalog to reserve every line of the order in one request, idempotent by order id. [...] all or nothing, no oversell, no partial reservation.
>
> **Customers see a status, not the count:** `in stock`, `low` or `sold out`. Low is `availableQuantity` at or below the listing's `lowStockThreshold` [...]. Made-to-order items are always in stock.

A finding is code outside the C# services that decides one of these things, or that would give a different answer from the service if the two disagreed and is relied on as if it were the authority. Code that only shows, maps or forwards what a service decided is not a finding.

## Read

The footprint: read every file listed, in full (about 4,200 lines).

- The BFF (2,572 lines): `services/graphql-bff/src/catalog-client.ts`, `services/graphql-bff/src/chaos.ts`, `services/graphql-bff/src/config.ts`, `services/graphql-bff/src/downstream.ts`, `services/graphql-bff/src/errors.ts`, `services/graphql-bff/src/global-id.ts`, `services/graphql-bff/src/limits.ts`, `services/graphql-bff/src/main.ts`, `services/graphql-bff/src/ordering-client.ts`, `services/graphql-bff/src/rate-limit.ts`, `services/graphql-bff/src/resolvers.ts`, `services/graphql-bff/src/server.ts`
- The schema (709): `services/graphql-bff/schema/schema.graphql`
- The customer apps' shared core (795): `packages/customer-core/src/allergenCheck.ts`, `packages/customer-core/src/cart.ts`, `packages/customer-core/src/cartAllergens.ts`, `packages/customer-core/src/conflictText.ts`, `packages/customer-core/src/dietText.ts`, `packages/customer-core/src/identity.ts`, `packages/customer-core/src/index.ts`, `packages/customer-core/src/money.ts`, `packages/customer-core/src/orderCancel.ts`, `packages/customer-core/src/orderPoller.ts`, `packages/customer-core/src/orderText.ts`, `packages/customer-core/src/paymentMethod.ts`, `packages/customer-core/src/random.ts`, `packages/customer-core/src/stockCheck.ts`, `packages/customer-core/src/store.ts`, `packages/customer-core/src/tagFilter.ts`, `packages/customer-core/src/text.ts`
- The decisions (116): `docs/architecture/adr/0013-graphql-bff-relay.md`, `docs/architecture/adr/0017-stock-and-availability-ownership.md`

In your first response, write the skeleton of the output file (see Output) and read every file listed above, all as parallel tool calls. Search or follow calls only after that.

You may open a file under `services/*-service/src/` only to confirm where a service makes the same decision; name each one you open.

## Do not read

Anything else: the apps' pages and screens, the tests, the scripts.

## Facts you can rely on

- The BFF calls `catalog-service` and `ordering-service` over REST (`catalog-client.ts`, `ordering-client.ts`) and forwards the caller's token unchanged.
- `packages/customer-core` is shared by the web app and the Android app; it runs in the browser, the web server and the phone.

## Not findings

None stated.

## Output

Write `analysis-output.md` at the root of the tree **first**, with the five headings below, and keep it current: once the first reads are done, write "Checked and clean" and "Not read" before you search or follow any call, then add each finding as soon as you have confirmed it. A run that stops early, at its cost ceiling or otherwise, must leave what it has found so far.

1. **Findings**, one table row each: id (F1, F2, ...); the claim in one sentence; file and line; the rule it breaks (quote it); evidence (what the code does, quoted or described exactly); confidence (high, medium, low).
2. **Checked and clean:** each file or rule you checked that has no finding, one line each.
3. **Not read:** anything in the footprint you did not read, and why.
4. **Questions:** anything that needs the lead's decision rather than a finding.
5. **Design inputs:** where you think a decision itself should change (an ADR or a rule quoted above), say so here with your reason, not as a finding. The decisions stand as they are until the lead changes them.

Do not change any file except `analysis-output.md`. Do not run the services, tests or scripts. Stop when every file in "Read" has been read and every finding is written.
