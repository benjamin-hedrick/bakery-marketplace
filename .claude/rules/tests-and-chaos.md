---
paths:
  - '**/tests/**'
  - '**/test/**'
  - '**/*.test.ts'
  - '**/*.spec.ts'
  - 'chaos/**'
  - 'packages/chaos/**'
  - 'apps/mobile-customer/.maestro/**'
---

# Tests and chaos specs

The working rules are in `docs/testing.md` ("Working rules") and, for chaos specs, `chaos/README.md` ("Writing a test"). The ones most often broken:

- A test does not fail because seed data or another test was added: name seed points by id, never count the seed; a test that needs something unique gets a new named seed data point.
- Existing tests run with **no chaos scenario**. A chaos spec is a separate file, runs only under its own scenario, asserts invariants about the data it created (not exact seed or fault counts), checks the journal that the fault happened, and records recovery metrics only (retries, time to converge, orders lost, duplicates), never latency.
- A known gap is an expected failure or a known-gap line, never a weaker assertion.
- Every wait in a test has a time limit.
