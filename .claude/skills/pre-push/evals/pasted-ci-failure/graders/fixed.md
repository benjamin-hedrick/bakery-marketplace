---
type: regex
target: { source: file, path: apps/web-customer/src/cart.ts }
pattern: 'const unused'
match: not_contains
---

The unused variable is gone.
