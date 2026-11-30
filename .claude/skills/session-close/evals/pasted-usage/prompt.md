---
name: pasted-usage
tags: [session-close, trigger]
max_turns: 30
timeout_seconds: 600
allowed_tools: [Bash, Read, Write, Edit, Glob, Grep, Skill]
---

Here is the usage for this session (we built cart totals rounding, `WI-CART-001`):

```
Total cost:            $3.46
Total duration (API):  18m 12s
Total code changes:    845 lines added, 31 lines removed
Usage by model:
    claude-opus-5-5:  2.1k input, 120.4k output, 9.8m cache read, 310.2k cache write ($3.41)
   claude-haiku-5-5:  40.2k input, 6.1k output, 0 cache read, 12.0k cache write ($0.05)
Prompt cache (main): 96 requests, 98% of input from cache, no misses
```
