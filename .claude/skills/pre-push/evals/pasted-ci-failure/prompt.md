---
name: pasted-ci-failure
tags: [pre-push, trigger]
max_turns: 30
timeout_seconds: 600
allowed_tools: [Bash, Read, Write, Edit, Glob, Grep, Skill]
---

The PR check for `feature/cart-totals` failed:

```
FAIL  web: lint
/apps/web-customer/src/cart.ts
  2:7  error  'unused' is assigned a value but never used  no-unused-vars

1 of 7 steps FAILED
```
