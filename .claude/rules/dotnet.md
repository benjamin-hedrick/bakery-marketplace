---
paths:
  - 'services/*-service/**'
  - 'tools/**'
  - 'BakeryMarketplace.slnx'
---

# .NET services and libraries

**Two solutions.** `BakeryMarketplace.slnx` holds the services, `tools/` and the three service test projects; `tools/BakeryMarketplace.slnx` holds the library test projects under `tools/tests/`, not the service tests.

```
dotnet build BakeryMarketplace.slnx
dotnet test tools/BakeryMarketplace.slnx
dotnet test services/<catalog|ordering|notification>-service/tests/<Name>Service.Tests
dotnet format whitespace|style BakeryMarketplace.slnx   # also tools/BakeryMarketplace.slnx
```

- **Run `dotnet format ... --verify-no-changes` after the last .NET edit**, not before it.
- **Redis and Cosmos tests:** `REDIS_CONNECTION_STRING=127.0.0.1:6379` (with `localhost` they can silently use fakes) and `COSMOS_CONNECTION_STRING` (the Cosmos tests are skipped without it and fail if it is set and the emulator is unreachable). A green run without Docker does not prove the real adapters work. The emulator needs Cosmos SDK 3.63.x or later.
- **CI is Ubuntu, development is Windows:** `node scripts/ci/linux-check.mjs` runs the .NET tests on Linux in a limited container. Tests must not block on tasks.
- **Adapter + fallback + contract test** for infrastructure code: an interface (`ICacheProvider`, `IRepository<T>`, `IEventPublisher`), a real and a local/fake implementation, a shared abstract contract-test base every implementation inherits, and where resilience matters a chaos layer (`chaos/README.md`, ADR-0024; local Development and dev only). Auth, secrets and payments sit outside this pattern (ADR-0005/0006/0007).
- **Cosmos access** uses parameterized queries through the SDK only (`nfrs.md` §3.4).
- **Bound a wait on a library call yourself** (`Task.WaitAsync`): do not trust the library to honour cancellation (the Cosmos SDK ignores it while initializing).
- **A mutation check** must still compile before its test result means anything.
- **A new test project joins the pipeline and `linux-check.mjs` in the same change** (the notification tests once ran in neither; pre-publish review R3-4).
