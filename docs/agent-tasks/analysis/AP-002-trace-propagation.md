# AP-002: trace and correlation propagation

**Declared level:** 2
**Version:** 2 · pinned to commit `d7c2de9` · 2026-12-01 (version 2: exact paths read at once, `resolvers.ts` added, the output written before following calls)
**Work item:** WI-AGENT-005
**Status relative to prior work:** none

## The question

Does the code follow decisions 1 to 3 of ADR-0016 (OpenTelemetry tracing)? The decision text:

> **Instrument with OpenTelemetry. Make W3C Trace Context (`traceparent`/`tracestate`) the only propagated correlation mechanism. Keep `X-Correlation-Id` as a response-only alias whose value is the trace ID.**
>
> 1. **Propagation**: `traceparent`/`tracestate` across Next.js server → BFF → C# services and instrumented dependencies. On .NET 8, ASP.NET Core and `HttpClient` do this natively once OpenTelemetry is registered; the Node SDK covers Next.js and the BFF. No custom correlation header is forwarded downstream.
> 2. **`CorrelationIdMiddleware`** (follow-up change to `TOOL-002`'s code):
>    - The value becomes `Activity.Current.TraceId`.
>    - An inbound `X-Correlation-Id` is no longer trusted or adopted.
>    - `X-Correlation-Id` is still emitted on responses, as a client-safe reference ID for error messages.
>    - The `CorrelationId` log-scope key is kept as an alias for one transition period, then retired in favour of the `TraceId`/`SpanId` fields OpenTelemetry logging adds.
> 3. **Browser boundary**: the Next.js server starts a new trace for each incoming page or API request and does not adopt a browser-supplied `traceparent` as its parent in v1. Browser-side real-user monitoring is deferred.

Decisions 4 to 6 (events, backends, data safety) are out of scope. Read the ADR's notes at the bottom as well: a dated note can change what a decision requires.

## Read

The footprint: read every file listed, in full (about 3,900 lines).

- `docs/architecture/adr/0016-opentelemetry-tracing.md` (83 lines)
- `tools/BakeryMarketplace.Logging/CorrelationIdMiddleware.cs`, `tools/BakeryMarketplace.Logging/LoggingExtensions.cs`, `tools/BakeryMarketplace.Logging/TelemetryExtensions.cs` (118)
- `packages/web-session/src/trace.ts`, `packages/web-session/src/graphql-proxy.ts`, `packages/web-session/src/handlers.ts`, `packages/web-session/src/runtime.ts` (996)
- `apps/web-customer/src/lib/relay/environment.ts`, `apps/web-customer/src/lib/relay/otlp.ts`, `apps/web-customer/src/lib/relay/useHydratedEnvironment.ts`, `apps/web-customer/src/lib/relay/useNetworkQuery.ts` (284)
- `services/graphql-bff/src/trace.ts`, `services/graphql-bff/src/otlp.ts`, `services/graphql-bff/src/server.ts`, `services/graphql-bff/src/downstream.ts`, `services/graphql-bff/src/catalog-client.ts`, `services/graphql-bff/src/ordering-client.ts`, `services/graphql-bff/src/resolvers.ts` (2,101)
- `services/catalog-service/src/Program.cs`, `services/ordering-service/src/Program.cs`, `services/notification-service/src/Program.cs` (321; in these, only the OpenTelemetry and middleware registration is in question)

In your first response, write the skeleton of the output file (see Output) and read every file listed above, all as parallel tool calls. Search or follow calls only after that.

You may follow a call out of these files to where a header is read or set; name each file you open.

## Do not read

The tests, the scripts, the event publishing and consuming code (decision 4), the deployment files.

## Facts you can rely on

- The browser calls the web app's own server at `/api/graphql`; that server relays the request to the BFF. Pages are rendered by the web app's server, which also calls the BFF.
- The BFF calls `catalog-service` and `ordering-service` over HTTP.
- The services are .NET 10 (the ADR says .NET 8; the version difference is not a finding).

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
