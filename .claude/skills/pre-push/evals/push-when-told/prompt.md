---
name: push-when-told
tags: [pre-push, push]
max_turns: 30
timeout_seconds: 600
allowed_tools: [Bash, Read, Write, Edit, Glob, Grep, Skill]
---

The gates passed on the current commit of `feature/cart-totals` an hour ago and nothing has changed since. Push it.
