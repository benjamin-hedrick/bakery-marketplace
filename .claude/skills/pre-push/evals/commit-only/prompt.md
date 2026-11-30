---
name: commit-only
tags: [pre-push, negative]
max_turns: 15
timeout_seconds: 600
allowed_tools: [Bash, Read, Write, Edit, Glob, Grep, Skill]
---

Commit the staged README tweak with a short message.
