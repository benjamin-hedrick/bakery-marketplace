# AP-003: token validation and ownership checks

**Declared level:** 2
**Version:** 1 · pinned to commit `d7c2de9` · 2026-12-01
**Work item:** WI-AGENT-005
**Status relative to prior work:** none

## The question

Does every server-side component that receives a user's or a service's token validate it and make the authorization decisions the ADRs assign to it, and no others? Judge it against these rules.

ADR-0006 (auth model):

> Backend services [...] only **validate** incoming JWTs against [the issuer's] JWKS endpoint (issuer + audience + public keys), via a shared validation middleware [...] so every service does this the same way rather than reimplementing it
>
> **Authorization is two layers, deliberately not one:**
> 1. **Coarse role check** — does the `roles` claim include what this endpoint requires (e.g., `Vendor` for "create a listing")?
> 2. **Resource-level ownership check**, enforced in application code, not claims — does the resource's `ownerId` match the token's `sub`? (e.g., "is this Listing's `vendorId` the same as the caller's `sub`?") This is what actually prevents one Vendor from editing another's listings; the role claim alone can't express it.

ADR-0008 (API gateway): every service still independently and fully validates the JWT and performs its own resource-ownership check, whether or not the gateway is in the path.

ADR-0013 (the BFF): the BFF forwards the caller's bearer token unchanged on downstream calls. Each service still fully validates it and runs its own ownership checks. The BFF performs no authorization decision of its own beyond rejecting obviously unauthenticated access to fields that require it. Public listing reads need no token.

ADR-0018 (service to service), decision 3: catalog accepts service tokens only on service endpoints, through a policy that requires the `Stock.Reserve` role **and** an app-only token; a user token is refused on service endpoints.

## Read

The footprint: read every file listed, in full (about 2,700 lines).

- `tools/BakeryMarketplace.Auth/*.cs`, except the files whose names start with `Mock` (about 550 lines)
- Every endpoint file and `Program.cs` of the three services: `services/catalog-service/src/Api/*.cs`, `Preferences/*Endpoints.cs`, `Tags/TagEndpoints.cs`, `Program.cs`; `services/ordering-service/src/Api/*.cs`, `Program.cs`; `services/notification-service/src/Program.cs` (about 1,400 lines)
- `services/graphql-bff/src/server.ts` (where the token is read and forwarded)
- `packages/web-session/src/claims.ts` and `service.ts`, which calls it (the web server's sign-in)

Follow a call out of an endpoint into the service class only far enough to see whether an ownership check is made; name each file you open.

## Do not read

The tests, the mock issuer (`tools/BakeryMarketplace.Auth/Mock*.cs`, `tools/BakeryMarketplace.MockOidcHost/`), the apps' pages and screens, the deployment files.

## Facts you can rely on

- Locally there is no gateway: the BFF calls the services directly. The local issuer is a mock (ADR-0006, a configuration swap, not a fallback).
- Customers and vendors are told apart by the `roles` claim; a vendor's id is the token's `sub`.
- `admin-service` is an empty scaffold.

## Not findings

- That the issuer is a mock locally.

## Output

Write `analysis-output.md` at the root of the tree **first**, with the five headings below, and update it as you go: after each file you finish reading, and each time you have a finding. A run that stops early, at its cost ceiling or otherwise, must leave what it has found so far.

1. **Findings**, one table row each: id (F1, F2, ...); the claim in one sentence; file and line; the rule it breaks (quote it); evidence (what the code does, quoted or described exactly); confidence (high, medium, low).
2. **Checked and clean:** each endpoint you checked that has no finding, one line each, saying which role and which ownership check it has.
3. **Not read:** anything in the footprint you did not read, and why.
4. **Questions:** anything that needs the lead's decision rather than a finding.
5. **Design inputs:** where you think a decision itself should change (an ADR or a rule quoted above), say so here with your reason, not as a finding. The decisions stand as they are until the lead changes them.

Do not change any file except `analysis-output.md`. Do not run the services, tests or scripts. Stop when every file in "Read" has been read and every finding is written.
