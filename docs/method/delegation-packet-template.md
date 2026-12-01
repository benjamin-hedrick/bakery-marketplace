# Build packet template

> **Status:** Current · 2026-12-01 (`WI-AGENT-005`). Levels and rules: [`delegation-packets.md`](delegation-packets.md). Sections marked **L2** or **L3** are added at that level; the rest apply at every level.

```markdown
# Packet <ID>: <short title>

**Declared level:** 1 | 2 | 3
**Work item(s):** <WI-ID>; solo or paired with <packet>
**Full spec:** <path> (level 1 and 2; if the packet and the spec disagree, the spec wins)
**Source of truth:** <the ADR or decision the work implements>; if the spec no longer matches it, stop and report the mismatch
**Runs with:** <other packets of this round it depends on, and which are safe in parallel; or "alone">
**Status relative to prior work:** <a checked fact, e.g. "As of <commit>, only X exists; build from there"; or "none">

## Permitted external references (L3)

- the AI-collaboration conventions: `CLAUDE.md`
- style and lint configuration: <path>
- the Definition of Done: `docs/process/definition-of-done.md`

Anything else the work needs is embedded below, or the packet is level 2.

## Footprint

<Files and rough lines to change; what must not change. A budget: stop and report if the work needs more.>

## Verified current state of dependencies (L2; embedded in full at L3)

<Each interface, service or earlier item the work builds on, with its current shape pasted, not pointed at.>

## Concrete design (L2; embedded in full at L3)

<Signatures, data shapes, behaviour on success, on each named failure and at each boundary.>

## Build this

<The work, stated as directly as the acceptance criteria allow.>

## Left to you (L1)

<Each decision deliberately left to the agent, with its limits.>

## Scope boundaries

<Bare facts: out of scope, and what the agent does not need to know.>

## Where to look (L1: at most four) / Supplementary context (L2: background only)

<Paths only. At level 2 nothing here may decide correctness. Not at level 3.>

## Known drift risk

<Where this item's spec or a dependency has gone stale before, or "none known".>

## Definition of Done

<The repository's Definition of Done, plus any addition the work item already names.>

## Hand back

<What to report: files changed, tests run with passed / failed / not run, decisions made, deviations, open questions.>
```
