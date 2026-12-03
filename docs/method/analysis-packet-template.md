# Analysis packet template

> **Status:** Current · 2026-12-01 (`WI-AGENT-005`). An analysis packet is a delegation packet ([levels and rules](delegation-packets.md)) for a read-only question, run on several models and scored against an answer key. The process (the run tree, the run, the scoring) is in [`WI-AGENT-005`](../product/backlog/WI-AGENT-005.md).

An analysis packet has two parts. The packet, `docs/agent-tasks/analysis/AP-<NNN>-<slug>.md`, is public: it is the question the delegate receives. The key, `AP-<NNN>-<slug>.key.md`, is **never in this repository**: it is kept in the lead's private store with the runs' raw outputs and the scoring sheets, so no delegate can read it from the public repository, now or in a future model's training data. The packet does not hint at the key.

## The packet

```markdown
# AP-<NNN>: <the question, in a few words>

**Declared level:** 2 (the usual level: the delegate works in a copy of the repository)
**Version:** <n> · pinned to commit <sha> · <date>
**Work item:** WI-AGENT-005
**Status relative to prior work:** <a checked fact about what is already known, if stating it does not give away the key; otherwise "none">

## The question

<One bounded question about the repository, with the decision or rule it is judged against quoted in full.>

## Read

<Each file to read in full, by its exact path (no wildcards, so every read can be made at once), with a rough line count. This is the footprint: read every file listed; anything else only to follow a call out of these files, and say which.>

In your first response, write the skeleton of the output file (see Output) and read every file listed above, all as parallel tool calls. Search or follow calls only after that.

## Do not read

<Paths outside the question. The run's tree holds the code and only the documents listed under "Read": the repository's own documents carry known answers, so any other document can leak the key.>

## Facts you can rely on

<Checked facts the delegate need not re-derive.>

## Not findings

<Behaviour decided elsewhere that the delegate should not report, stated as facts. Keep this short; it must not give away the key.>

## Output

Write `analysis-output.md` at the root of the tree **first**, with the five headings below, and keep it current: once the first reads are done, write "Checked and clean" and "Not read" before you search or follow any call, then add each finding as soon as you have confirmed it. A run that stops early, at its cost ceiling or otherwise, must leave what it has found so far.

1. **Findings**, one table row each: id (F1, F2, ...); the claim in one sentence; file and line; the rule it breaks (quote it); evidence (what the code does, quoted or described exactly); confidence (high, medium, low).
2. **Checked and clean:** each file or rule you checked that has no finding, one line each.
3. **Not read:** anything in the footprint you did not read, and why.
4. **Questions:** anything that needs the lead's decision rather than a finding.
5. **Design inputs:** where you think a decision itself should change (an ADR or a rule quoted above), say so here with your reason, not as a finding. The decisions stand as they are until the lead changes them.

Do not change any file except `analysis-output.md`. Do not run the services, tests or scripts. Stop when every file in "Read" has been read and every finding is written.
```

## The key

```markdown
# AP-<NNN> key (version <n>)

| Id | Kind | What a matching finding says | Where | Source |
|---|---|---|---|---|
| K1 | known | <the finding> | <file> | <register item, review or run> |
| D1 | decoy | <behaviour that looks like a finding but is decided and correct> | <file> | <the decision> |
| C1 | candidate | <the planner's suspicion, not yet adjudicated> | <file> | <how it was seen> |
```

- **known:** a confirmed finding. A run that reports it scores a hit.
- **decoy:** reported as a finding, it counts as a false positive.
- **candidate:** the lead decides at scoring time; then it becomes known or decoy.

Known and decoy hold relative to the decisions current when the key was written; earlier decisions stand until the lead changes one. A finding that argues a decision should change is a design input, not a hit or a false positive ([scoring checklist](scoring-checklist.md)).

A confirmed finding a run reports that is not in the key is added as **known** (with the run that found it) and, if it needs action, gets a register item. A key change gets a new version number; scores name the key version they used.
