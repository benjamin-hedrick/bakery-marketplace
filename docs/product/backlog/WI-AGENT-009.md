> **Status:** Ready · written 2026-12-02 from the lead's direction the same day: keep relative sizing, and work out new measures and a process for AI-paced work (whether and how to delegate, what context is passed, what access is allowed), re-examining the line between a work item and a delegation packet against the evidence collected. Approved by the lead the same day, who expects it may need exploring together before it settles

```
WI ID:                AGENT-009
Title:                Sizing and delegating AI-paced work: new measures, the delegation decision, and the line between a work item and a delegation packet
Type:                 Process
Epic:                 EPIC-REPO-OPS
Shared with epic(s):  none
Hat/Owner:            Manager/Lead
Status:               Ready
Size:                 M
Verification class:   V0
ADRs and NFRs affected: none
```

**Context / Why**
The lead, 2026-12-02: estimates are still needed, but for AI-paced work they are a different thing, and not yet well understood. Time is no longer the scarce resource: the work is fast. The new risks are usage against quotas and cost, mistakes that compound when a run is left unattended, and the trade-off seen in the runs where efficiency costs quality, even within one model (`WI-AGENT-005`: the batched reads of packet v2). Delegating across models has its own trade-offs. The line used to be clear: a work item says what must be done; a delegation packet is optional context for a handoff. The evidence collected since may move that line. Relative sizing (S, M, L) continues meanwhile (`plan.md`, open point 4).

**Evidence to start from**
- The analysis runs and their costs per model (`WI-AGENT-005`), and the packet v1 and v2 comparison.
- The plugin and skill evals on two models (`WI-AGENT-001`, `WI-AGENT-002`).
- The usage records and the cost table (`docs/history/ai-usage/`, `docs/method/ai-collaboration.md`), the session files' usage sections, and register item 201.
- The delegation method (`docs/method/delegation-packets.md`, the two packet templates) and the September 2026 delegation packets (`docs/history/september-2026/delegation/`).
- The mistakes recorded in the session files and the AI-collaboration error table.

**Requirements**
1. **Measures** for a work item beside its relative size: the expected usage (relative cost, by model), the risk if a run goes unattended (how far a mistake could compound before a check catches it), and the quality risk (where a cheaper or faster approach loses depth). Each measure says how it is estimated before the work and measured after.
2. **The delegation decision:** when work stays in the lead's session, when it is delegated, to which model, and with what ceiling and checkpoints.
3. **Context and access:** what a delegated run is given (files, footprint, instructions; the batch-read finding says simpler did better) and what it may do (tools, settings, network, writes), as a small set of levels rather than a choice each time.
4. **The work item and the packet:** whether the packet stays optional, becomes a required part of a delegated item, or merges into the work item template; decided from the evidence above.
5. The result written into `docs/method/` (the delegation method, the work item template, the definition of ready) and used at the next grooming (`WI-AGENT-006`).

**Out of scope**
- Running new evals for this item: `WI-AGENT-007` (its results feed requirement 1).

**Dependencies**
- Can be worked in parallel with: `WI-AGENT-006`, `WI-AGENT-007`.
- Feeds: grooming in `WI-AGENT-006`; register 244's practices list.

**Definition of Done**
See `docs/process/definition-of-done.md`. Done when the measures and the delegation levels are in `docs/method/`, the templates use them, and one grooming has sized items with them.

**AI-agent suitability**
Partial: gathering and summarizing the evidence; the measures, the levels and the line between item and packet are the lead's decisions.

**Open Points (working)**
- [ ] Which measures can be estimated before the work at all (the lead, with the evidence).
