# Delegation packets: levels, rules and lifecycle

> **Status:** Current · 2026-12-01 (`WI-AGENT-005`). Adapted into this repository from the lead's earlier delegation-packet guide (October 2026); the September packets in [`docs/history/september-2026/delegation/`](../history/september-2026/delegation/README.md) predate it.

A delegation packet hands one decided, bounded unit of work to an agent: a fresh session, another model or another tool. A work item ([template](work-item-template.md)) is the planning record; a packet is the brief made from it for one handoff ([context completeness](context-completeness.md), "Delegate"). Two kinds:

- **Build packets** change the repository. They are transient: kept until the work is delivered and reviewed, then discarded, because the work item, the ADRs and the code stay the record. Template: [`delegation-packet-template.md`](delegation-packet-template.md).
- **Analysis packets** answer a bounded question about the repository and change nothing. They are kept and versioned, because the same packet is run on several models and its answer key grows (`WI-AGENT-005`). Template: [`analysis-packet-template.md`](analysis-packet-template.md).

## Levels

A packet declares its level: how much it states itself and how much it leaves the agent to pull from the repository. The level is a field, so a mismatch (a "level 2" packet that leaves an investigation open, a "level 3" packet that points outside its permitted set) is a defect anyone can check, not a matter of feel.

| Level | States | Leaves to the agent | Use when |
|---|---|---|---|
| **1** | The work, the goals, scope boundaries, the footprint; anything left to the agent's judgment is named as such | Reading ADRs and code, inferring conventions | The agent already knows the repository and the task is well understood |
| **2** | Level 1, plus the concrete shape (signatures, data shapes, the behaviour on success and each failure) and the **verified current state** of everything the work depends on, as facts | Supplementary background only: related code in the same style, ADRs it will not act on | A fresh session or another model, where consistency matters |
| **3** | Everything needed, embedded; the only outside references are the repository's AI-collaboration conventions, the style and lint configuration, and the Definition of Done | Nothing | A cold handoff with no repository history, or a tool outside the repository |

A packet can start at level 1 to scope the work and be raised once the handoff is chosen. Raising it repeats content from the lower level and from the work item; that duplication is fine, because the packet does not become a record that drifts.

## The rules at every level

1. **Bounded.** A real stopping point exists. Scheduling and sequencing are done before the packet; an undecided piece of work is not ready to be a packet.
2. **A concrete footprint:** files and rough lines to change (build) or to read (analysis), and what must not change. It is a budget: if the work needs more, the agent stops and says so. A subagent the work needs gets its own bounded scope.
3. **State facts; never ask for a check the planner already made.** "As of commit X, only Y exists" is stated as a fact. An instruction such as "check whether the earlier attempt finished" turns the planner's verification into open-ended work and casts doubt on every other stated fact. If one thing is genuinely uncertain, name that one thing.
4. **Cite only what the agent must open and use** (an exact signature, a body of text too long to restate). A citation for provenance or "why it was decided" belongs in the work item, not the packet. Every pointer must justify itself; three or four at most at level 1.
5. **Scope boundaries are bare facts**, with no rationale section.
6. **Open on purpose, never by accident.** At level 1, whatever is the agent's call is listed as such; any other gap the agent discovers is a defect in the packet.

## Lifecycle

1. **Capture** the unit of work (usually the work item's title).
2. **Requirements:** the work or question and the footprint.
3. **References:** scope boundaries, pointers, drift risk, status of prior work. A complete level-1 packet.
4. **Raise to level 2 or 3** only when the handoff calls for it.
5. **Check** against the list below, then **delegate** (one line: what, to whom, when).
6. **Delivered:** judged against the Definition of Done (build) or scored against the answer key (analysis), not against the packet.
7. **Review and lessons:** optional for build packets, routine for analysis packets (the scoring is the review). A lesson that generalises goes to [`lessons.md`](lessons.md) as a candidate.
8. **Purge** a build packet once delivered. A build packet for unfinished work is **repackaged** as a new packet that states the actual current state as a fact; the old one is never resumed.

## Check before delegating

- [ ] Bounded, with a stopping point.
- [ ] Footprint concrete and falsifiable.
- [ ] Status relative to prior work is a stated fact, or "none".
- [ ] Every citation is needed to do the work; every pointer justifies itself; scope lines are bare facts.
- [ ] No general distrust framing.
- [ ] **Level 1:** everything left to the agent is named; at most four pointers.
- [ ] **Level 2:** nothing the work depends on hides among the supplementary pointers; dependencies are stated as checked facts.
- [ ] **Level 3:** every reference is in the permitted three; a bundle lists every file.
- [ ] **Analysis:** the answer key is not reachable from the run's tree, and the packet does not hint at it.
