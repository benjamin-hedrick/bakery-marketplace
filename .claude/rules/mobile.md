---
paths:
  - 'apps/mobile-customer/**'
  - 'scripts/dev/mobile-*.mjs'
  - 'scripts/lib/flow-control.mjs'
---

# Android app and Maestro flows

Before changing a flow, the runner or the build, read `apps/mobile-customer/README.md`: "The Maestro flows", the stock budget, and "Pitfalls (each one cost a run)". Run the flows with `node scripts/dev/mobile-flows.mjs` (one run at a time), watch the run's log for its result line, and `gradlew --stop` in `apps/mobile-customer/android` afterwards.

The flow-control server (`scripts/lib/flow-control.mjs`) is test-only and on the register for review (item 150): do not extend it. Test state is seed data.
