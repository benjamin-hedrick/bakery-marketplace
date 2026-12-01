# Chaos scenarios

Seeded, configured fault injection at the interfaces the system already has (ADR-0024, `docs/architecture/chaos-scenarios-proposal.md`). A scenario is a JSON file here; a running process switches it on with configuration; nothing in the service's own code changes.

## The Node package

`packages/chaos` is the TypeScript side (the BFF and the two web servers link it; `packages/web-session` carries the web gate). It has no run-time dependencies; run `npm ci` in it before the BFF and `packages/web-session`, whose type checks read its sources. Then `npm run typecheck`, `npm test` (no Docker needed) and `npm run format:check` in `packages/chaos`. The C# side is `tools/BakeryMarketplace.Chaos` (`dotnet test tools/tests/BakeryMarketplace.Chaos.Tests`).

## Run the whole local stack with a scenario

```
STACK_CHAOS_SCENARIO=checkout-trouble node scripts/ci/skeleton-smoke.mjs
STACK_CHAOS_SCENARIO=web-door node scripts/dev/demo.mjs
```

One environment variable names the scenario for a run (the name of a file here). The stack runner (`scripts/lib/local-stack.mjs`) gives it to every process it starts: the .NET services as `Chaos__Enabled` and `Chaos__Scenario`, the BFF, the customer app and the queue display as `CHAOS_ENABLED`, `CHAOS_SCENARIO` and `DEPLOYMENT_ENVIRONMENT=local`. Each process applies the layers it has and reports the rest as not applicable. A name that is not a plain scenario name or has no file stops the run before anything starts. A test that runs under the runner reads the same variable, so it knows which faults to expect and can look for them in the journal (it does not choose them: no request can name a scenario). Not supported with `--containers` and by `mobile-flows.mjs`, which gives the BFF a scenario of its own.

## Run a service with a scenario

```
Chaos__Enabled=true Chaos__Scenario=flaky-broker dotnet run --project services/ordering-service/src
CHAOS_ENABLED=true CHAOS_SCENARIO=bff-door DEPLOYMENT_ENVIRONMENT=local node services/graphql-bff/src/main.ts
```

The Node processes (the BFF) use `CHAOS_ENABLED`, `CHAOS_SCENARIO` and `DEPLOYMENT_ENVIRONMENT` (`local` or `dev`; `NODE_ENV` of `development` or `test` also counts, because the container image sets `NODE_ENV=production` everywhere and an unset `NODE_ENV` on a real host is not permission). They refuse to start with chaos on anywhere else.

`Chaos__Scenario` is a name (this folder's `scenarios/<name>.json`, found by walking up from the app) or a path. The service logs one warning naming the scenario and the seed, every response carries `X-Chaos-Scenario`, and `X-Chaos-Injected` lists the faults injected while that response was produced. Chaos is refused at startup unless the host is `Development` or `Deployment__Environment=dev`.

## Scenario format

```json
{ "name": "flaky-broker", "seed": 20261109, "layers": { "events": { "publishFailureRate": 0.3, "duplicateRate": 0.2 } } }
```

Settings ending in `Rate` are probabilities from 0 to 1; the others are non-negative numbers (the unit is in the name). A mistake in a name or a value stops the host at startup.

| Layer | Wraps | Settings |
|---|---|---|
| `events` | `IEventPublisher`, `IEventSubscriber` | `publishFailureRate`, `publishLostResponseRate`, `dropRate`, `duplicateRate`, `reorderRate`, `handlerFailureRate`, `latencyMs`, `outageFromSeconds`, `outageWindowSeconds` |
| `cache` | the primary cache store, under `ResilientCacheProvider` | `failureRate`, `deleteFailureRate` (deletes only: the entry stays, as a failed invalidation leaves it), `latencyMs`, `outageFromSeconds`, `outageWindowSeconds` |
| `repository` | every `IRepository<T>` and the `IBatchFactory` | `failureRate` (a Cosmos 503), `lostResponseRate` (the write is made, then a 408), `conflictRate` (a conditional save or batch loses its concurrency check), `latencyMs`, `outageFromSeconds`, `outageWindowSeconds` |
| `broadcast` | `IBroadcastPublisher`, `IBroadcastSubscriber` (the live vendor screens' nudge) | `failureRate`, `dropRate`, `deliveryDropRate`, `latencyMs`, `outageFromSeconds`, `outageWindowSeconds` |
| `payment` | ordering's `IPaymentProcessor` | `failureRate` (the processor throws), `lostResponseRate` (authorized, then a timeout), `declineRate`, `latencyMs`, `outageFromSeconds`, `outageWindowSeconds` |
| `catalog` | ordering's `ICatalogGateway` | `unavailableRate` (the `DownstreamUnavailableException` a dead catalog gives), `lostResponseRate`, `rejectRate` (a refused reservation), `latencyMs`, `outageFromSeconds`, `outageWindowSeconds` |
| `contacts` | the notification service's contact store (`IContactStore`, under the cache: a warm cache hides a failing store, a cold one passes it on and the batch is retried) | `failureRate`, `latencyMs`, `outageFromSeconds`, `outageWindowSeconds` (no lost-response fault: a read can be repeated) |
| `notification` | the notification service's `INotificationSender` | `failureRate`, `lostResponseRate`, `latencyMs`, `outageFromSeconds`, `outageWindowSeconds` |
| `bff` | the GraphQL BFF's door (a gate before the body is read; `/healthz` is never touched) | `rejectRate` and `rejectStatus` (400 to 599, default 503), `malformedRate` (a 200 that is not JSON), `resetRate` (the connection is closed), `hangRate` (no answer), `latencyMs`, `outageFromSeconds`, `outageWindowSeconds` |
| `web` | the web servers' GraphQL routes (`/api/graphql` and `/api/graphql-stream` of the customer app and the queue display; a gate before the rate limits, the CSRF checks and the session) | the same settings as `bff`; the error is `{ "error": ... }` as the proxy's own answers are; the response names the scenario and the injected fault (`X-Chaos-Scenario`, `X-Chaos-Injected`). Switched on by `CHAOS_ENABLED=true CHAOS_SCENARIO=web-door DEPLOYMENT_ENVIRONMENT=local` on the Next.js server, where `chaos/scenarios` is found upward from the working directory |
| `session` | the web servers' session store (`packages/web-session`, `chaosSessionStore`, WI-CHAOS-004) | `failureRate` (the store cannot be reached: the error a real outage gives, so the login routes send the browser to "Login is not available just now" and the other session routes answer 503), `latencyMs`, `outageFromSeconds`, `outageWindowSeconds` (no lost-response fault: a session write whose answer is lost leaves an orphan that expires by itself). A rule can match `operation` (the store method), `customer` (the session's subject, where the method has one) and, for `putPending`, `payload.returnTo`; never a session or pending-login id, which are secrets (the key is a hash) |
| `bffCatalog`, `bffOrdering` | the BFF's two service clients | `failFirstAttempts` (a whole number: the first N attempts of each operation and key fail, then the retry goes through), `unavailableRate` (fails as an unreachable service does), `serverErrorRate` (a 5xx), `malformedRate` (a body that is not JSON), `lostResponseRate`, `latencyMs`, `outageFromSeconds`, `outageWindowSeconds` |

`lostResponseRate` is the ambiguous failure: the operation **succeeds** and the caller is then told it timed out (a payment authorized, an order stored, a message sent, a stock reservation made). Whatever retries must be idempotent. The events layer's equivalent is `publishLostResponseRate`: the event is delivered and the publisher is told it failed, so the outbox publishes it again.

One scenario file serves a whole stack. A process applies the layers it has an interface for and logs, once it is up, which layers it applied and which the scenario names but it does not have (the admin service has no event transport; notification has no payment processor). A layer name that no process knows fails when the scenario is loaded. Outage windows are measured from the process's chaos start. Scenarios: `flaky-broker`, `broker-outage`, `slow-cache`, `stale-cache`, `checkout-trouble`, `lost-confirmation`, `bff-door`, `web-door`. `layers.json` is the shared list of layers and settings; the C# and TypeScript libraries each test their copy against it. Not built yet: a scenario run on the whole real stack with evidence, and the web apps' server-side proxies (register 169).

## Aiming a fault, and signals (ADR-0024 amendment, 2026-11-10; applied by the Node processes and, since 2026-11-21, the C# library)

Three optional sections next to `layers`:

```json
{
  "name": "mobile-flows", "seed": 20261110,
  "layers": { "bffOrdering": { "failFirstAttempts": 1 } },
  "where": { "bffOrdering": [ { "operation": "placeOrder", "payload": { "paymentMethodId": "pm-alice-ok", "lineItems": [ { "listingId": "listing-latte-001", "quantity": 2 } ] } } ] },
  "off": [],
  "signals": [ { "when": { "client": "bffCatalog", "operation": "get", "key": "listing-x" }, "do": "enable", "layer": "bffOrdering" } ]
}
```

- `where`: per layer, a list of matches; the layer disturbs only calls that match one of them (a layer with no `where` disturbs every call). A match has `operation` (the client method), `customer` (the `sub` of the bearer token, read and not verified), `key` (the call's first non-credential string: an id, an idempotency key), `payload` (a pattern the call's first object or array argument must contain: scalars equal, objects with at least those properties, arrays of the same length element by element) and, in signals, `client` (`bffCatalog` or `bffOrdering`).
- `off`: layers that start switched off.
- `signals`: a normal request that matches `when` runs `do`: `enable` or `disable` a `layer`, `switch` to the scenario file called `scenario` (a plain name, never a path), or `reset` (counters and clock again, layers as the scenario starts them). A request carries no setting and names no scenario; the matched request goes on as normal, judged after the signal; each signal is in the journal as `signal:<what>`.

Both libraries apply the same rules; `match-vectors.json` holds the cases both test suites reproduce. What a call looks like to a rule depends on the layer (its `client` is the layer's name):

| Layer | Operations | Key | Payload |
|---|---|---|---|
| `bffCatalog`, `bffOrdering` (BFF) | the client method | the call's first plain string (an id, an idempotency key) | the first object or array argument |
| `bff`, `web` (the doors) | the request's path | the request's own trace id when the caller sends a `traceparent`, otherwise its number | none (the BFF matches the bearer token's customer; the web door cannot, the session is not read yet) |
| `repository` | `get`, `save`, `saveIfUnchanged`, `delete`, `query`, `batch` | the partition (the vendor of catalog documents, the customer of orders) | the entity saved, or `{ id }` |
| `catalog` (ordering's gateway) | `getListing`, `reserve`, `release`, `getAllergenIds`, `listActiveReservations` | the listing id or the order id | `reserve`: `{ orderId, vendorId, lines: [{ listingId, quantity }] }`; `release`: `{ orderId, vendorId }` |
| `payment` | `authorize`, `void` | the order id | `authorize`: the request (`paymentMethodId`, amount, ...) |
| `events` | `publish`, `handle` | the event id | the envelope (`eventType`, `payload`, ...) |
| `broadcast` | `publish`, `deliver` | the channel | none |
| `cache` | the store method | the cache key | none |
| `contacts`, `notification` | `read`, `send` | the customer ids, the event id | none (they hold addresses) |

The BFF copies a service's `X-Chaos-Injected` into its own answer, each name prefixed with the service (`ordering/payment:lostResponse`), so a browser sees every fault its request met (ADR-0024 note of 2026-11-21).

In the services a rule's `customer` is the signed-in user of the request being served, so a background call (an event handler, a sweeper) has none. A signal acts in the process that sees the matching call: a rule meant to switch a catalog fault on must match a call that reaches ordering's catalog gateway.

`dev-chaos` is the dev environment's one scenario (WI-CHAOS-006): every layer in it is aimed at the chaos seed data (the "(chaos test)" listings, the chaos customers' cards), so the regular tests are never disturbed, and the deployed suite's chaos-aware tests (`apps/web-customer/tests/deployed/06b-chaos.spec.ts`) meet its faults. A seed test keeps the two in step.

`mobile-flows` is the scenario the Android flows' runner gives the BFF (`node scripts/dev/mobile-flows.mjs`): it fails the first attempt of the one order flow 11 places.

## The decision function

Whether a fault applies to an operation does not depend on call order or threads. It is the first 8 bytes of SHA-256 over `"{seed}|{layer}|{fault}|{key}"` (UTF-8), read big-endian as an unsigned integer, with the low 11 bits dropped and the rest divided by 2^53, a value in [0, 1) compared with the rate. The key is the operation's own identity (the event id, an order id, plus the attempt number for failures, so a retry is judged afresh). At the BFF's door the key is the trace id of the request when the caller sets its own `traceparent` (so a test chooses which requests are hit), otherwise the request's number. `test-vectors.json` holds expected numbers computed independently of the C# code; every implementation's tests must reproduce them.

## Writing a test

Name the scenario, assert from the journal that the fault happened, then assert the system coped. A survival assertion alone passes with chaos off.

```csharp
var runtime = ChaosRuntime.ForTests(ChaosScenario.Of("outage", 1, "events", ("outageWindowSeconds", 1.5)));
// ... exercise the system ...
Assert.True(runtime.Journal.Count("events", "outage") >= 1);
```

Host tests set `Chaos:Enabled` and `Chaos:Scenario` as configuration (see `ChaosHostTests` in the ordering tests).

The rules for a chaos spec (`docs/testing.md`):

- **Additive.** Every other test runs with no scenario; a scenario is never set for a suite written for the happy path, where its faults would only show up as failures. A chaos spec is its own file, runs only under the scenario it was written for (the browser specs are in `apps/web-customer/tests/chaos/`), and adding one never breaks an earlier test.
- **Invariants about its own data.** Assert what must hold for the orders and items the spec created (no order lost or duplicated, stock exact, the queue converges), never an exact seed count or an exact number of faults.
- **Recovery metrics only.** Record retries needed, time to converge, orders lost and duplicates; not ordinary latency, which a fault scenario distorts.
- **A known gap stays visible:** an expected failure or a known-gap line, never a weaker assertion.
