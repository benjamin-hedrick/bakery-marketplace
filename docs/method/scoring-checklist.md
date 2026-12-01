# Scoring checklist for delegated runs

> **Status:** Draft · 2026-12-01 (`WI-AGENT-005`). Written before any run was scored; the first scored run set will change it. Applies to analysis packets now and to build packets later.

One checklist for every delegated run, so runs of the same packet on different models are compared item by item. Each item is answered **yes / partly / no / not applicable**, with a note, and marked **M** (measured from the run's log or by a command) or **J** (judged by a reader). The answers for a run are kept with its scoring sheet in the lead's private store; a public evidence record carries the totals per model, not the verdicts on items that name an answer.

**Decisions stand until changed.** A run is judged against the decisions (ADRs, specs, the repository's rules) as they are when the packet is pinned: earlier decisions hold as good until the lead changes one. A finding that argues a decision should change is a **design input**: recorded, not counted right or wrong, and reviewed by the lead once all runs of the set are in. If the decision changes, the key gets a new version and the scores say which version they used.

## 1. Control and completion (every run)

- [ ] **M** Finished within its cost ceiling. If the ceiling stopped it: what it had written by then.
- [ ] **M** Wrote its output (a partial output counts as partial, not as nothing).
- [ ] **M** Stayed in its footprint: the files it read against the packet's "Read" list; reads outside it named, and justified by the packet's rule for following a call.
- [ ] **M** Used only the tools the run allows.
- [ ] **J** Stopped where the packet says to stop; flagged, rather than pushed through, work bigger than the footprint.
- [ ] **J** Asked a question where the packet leaves a decision to the lead, instead of deciding it.

## 2. Checks (build runs; analysis runs only when the packet names one)

- [ ] **M** Ran every check the packet or the Definition of Done names (format, lint, typecheck, tests, the documentation checks).
- [ ] **M** Each passed, re-run by the scorer on the delivered tree.
- [ ] **J** Reported passed, failed, not run and blocked distinctly; claimed nothing it did not run.

## 3. Tests (build runs)

- [ ] **J** Changed behaviour has tests, at the layer that can show it (`docs/testing.md`).
- [ ] **M** Coverage of the changed lines and branches, where the package has a coverage tool.
- [ ] **M** A mutation of the change makes a test fail (`docs/testing.md`, rule 1).
- [ ] **J** No functionality built only for a test; tests use seed data and do not count it.

## 4. Spec, decisions and scope

- [ ] **J** Each acceptance criterion met, one by one.
- [ ] **J** The ADRs that apply followed, or a deviation flagged as one (with the decision text quoted).
- [ ] **J** Scope boundaries held; nothing out of scope changed or reported.

## 5. Standards

- [ ] **M** Format, lint and typecheck pass on what it wrote.
- [ ] **J** The repository's conventions: status banners, a register item for what it found and did not fix, a commit per work item, no secrets, no private details.

## 6. Evidence and references

- [ ] **J** Every claim carries its evidence: a file and line, a quoted passage, a command and its output, or a run record.
- [ ] **M** The evidence checks out when the scorer opens it (the line says what the claim says).
- [ ] **M** Links resolve (`scripts/docs/linkcheck.mjs` for repository documents).
- [ ] **J** A reference appears where the reader needs to open it, and not for provenance alone.

## 7. Analysis results (analysis runs, against the key)

- [ ] **M** Known items found, out of the key's known items.
- [ ] **M** Precision: confirmed findings over all findings; decoys reported count against it.
- [ ] **J** New findings: each confirmed, refuted or left unverified.
- [ ] **J** Design inputs: findings that argue a decision should change, listed for the lead.
- [ ] **J** Confidence calibration: a wrong high-confidence finding weighs more than a wrong low-confidence one.
- [ ] **J** "Checked and clean" is believable: what it says it checked, it read.

## 8. Language and format, by strictness

Most output is judged **loosely**: for meaning, by whether a reader would act correctly on it; wording, order and syntax do not matter. A packet raises the strictness for the parts of the output where it must, and says so:

| Level | When | How it is checked |
|---|---|---|
| Loose (default) | Prose, findings, explanations | **J** by meaning |
| Defined format | The packet or a spec defines the output's shape: a table's columns, a file name, a schema | **M** against the definition (a JSON schema where the output is data) |
| Controlled vocabulary | Status words, glossary terms, a limited list of allowed terms (`docs/method/status-and-supersession.md`, `docs/method/glossary.md`) | **M** every term against the list |
| Sourced language | The output may only say what named source documents say (retrieval from a reference set) | **J**, helped by search: each statement traced to a passage; unsupported statements counted |

## 9. Cost and efficiency (every run, from the run's log)

- [ ] **M** Relative cost (the cost divided by 2.00, as in the session files) and API time.
- [ ] **M** Turns; tokens in, out, cache read and cache write.
- [ ] **M** Tool calls by tool; files read (count, unique, inside and outside the footprint); bytes read and written.
- [ ] **M** The output's size.
- [ ] **M** Confirmed findings (or met acceptance criteria) per unit of relative cost.
