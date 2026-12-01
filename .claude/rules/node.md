---
paths:
  - 'apps/**'
  - 'packages/**'
  - 'services/graphql-bff/**'
---

# Node packages, the BFF and the apps

- **Each package:** `npm ci`, `npm run typecheck`, `npm test`, `npm run format:check`, `npm run lint` where the package has them. Run `npm ci` in `packages/web-session`, `packages/chaos` and `packages/customer-core` before the apps and the BFF that link them.
- `services/graphql-bff`: Node >=24, port 4100. Its schema, `schema/schema.graphql`, is also read by the Relay compiler. The BFF is composition and error mapping only (`CLAUDE.md`, Architecture).
- `apps/web-customer`: `npm run test:e2e` is Playwright; `npm run relay` makes the git-ignored `src/__generated__`.
- `apps/web-queue-display`, `apps/mobile-customer` (Android; its own rule), `packages/chaos`, `packages/customer-core`, `packages/web-session`.
- **Pace any load through the BFF below its rate limit** (`BFF_RATE_LIMIT_PER_MINUTE`, default 600 a minute from one source), or the run measures 429s and fills the service logs.
- The web app's `x-fixture` and `x-delay-ms` headers are test-only and on the register for review: do not extend them.
