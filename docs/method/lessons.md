# Lessons record

> **Status:** Current, grows as lessons are learned · started 2026-10-30. Each entry is something learned from doing the work, with the evidence and what changed. Lessons come from the [surprise rule](surprise-rule.md): when something unexpected shows up and is worth keeping, it is written here. Open ideas and deferred work are not lessons; they go in the [register](../governance/open-items-register.md) or the specs.

**Status values:** *Observation* (seen once), *Hypothesis* (a likely lesson not yet tested), *Validated* (the evidence supports it), *Adopted* (and the way of working changed), *Open* (keep watching), *Rejected* (tried or considered and dropped). Evidence is a file in this repository; where nothing was measured, the entry says so.

| ID | Lesson | Status |
|---|---|---|
| L-01 | A surprise is a trigger to ask what should change | Adopted |
| L-02 | Settling decisions before building reduces rework | Validated by examples, not quantified |
| L-03 | Complete, bounded context beats a large volume of context | Adopted, not measured |
| L-04 | Written records let a new session resume without the old one | Adopted (session files and `resume.mjs`) |
| L-05 | A complete local environment is both a delivery strategy and evidence | Validated for rebuild time |
| L-06 | Governance should be proportional to risk | Adopted informally |
| L-07 | Stating whether a task suits an agent should be explicit | Open |
| L-08 | A clean agent finds what the development machine hides | Adopted |
| L-09 | A test is not evidence until it can fail | Adopted by hand |
| L-10 | A fact written in many places drifts; generate one | Adopted; the checks are a required pipeline check |
| L-11 | Handoffs fail in four ways; state each fact in the handoff | Adopted |
| L-12 | Do not push a fix per failure; run every gate once | Adopted |
| L-13 | Check an assumption about history before relying on it | Adopted |
| L-14 | Restate a subtle concept before documenting it | Adopted |
| L-15 | A measurement must travel with what it measures | Adopted |
| L-16 | Deferred is not Obsolete | Adopted |
| L-17 | Trackers outlive the way of working that made them | Validated |
| L-18 | Name the axis: environment target or fallback chain | Adopted in part |
| L-19 | Mark each rule as a hard invariant or a guided default, with how it is verified | Validated for one rule |
| L-20 | Read everything before judging; keep a manifest and a facts sheet | Adopted |
| L-21 | Tie each work item to the ADRs and NFRs it affects | Adopted 2026-12-02; not yet shown to work |
| L-22 | Review the security-sensitive part before building it, not only after | Hypothesis (proposed 2026-11-02) |
| L-23 | Make a failed step stop the next one | Validated |
| L-24 | Write files and edit scripts with the Write tool, not through a shell heredoc | Adopted and enforced (the guard hook, since 2026-11-30) |
| L-25 | Give every wait in a test a time limit, so broken code fails the test instead of hanging it | Adopted (`docs/testing.md` rule 5) |
| L-26 | A mock must answer the way the real service does, or the test passes or fails for the wrong reason | Observation |
| L-27 | When a screen's layout moves while it loads, an automated tap can land on the wrong control: wait for the thing that moves | Observation; moved to the Android app's pitfalls |
| L-28 | Invalidate a cache on what the reader can see, not on every write | Validated by tests and a measurement, one design |
| L-29 | Check that a mutation check really ran, and commit before you break the code | Validated |
| L-30 | Check a comment that states a rule against the code that enforces it | Observation (an instance of L-43) |
| L-31 | Take the date from the system and the remote branch list from the remote | Adopted (`CLAUDE.md`, `session-close`) |
| L-32 | Size a fixed placeholder from the real worst case, and run the flows around the state it holds | Observation; moved to the Android app's pitfalls |
| L-33 | Stop a recorder before the thing it records goes away, and measure a still screen by the clock | Observation; moved to `demo-film.md` |
| L-34 | Mark in the file itself what has never been run | Adopted in practice |
| L-35 | Test state belongs in seed data: add users, do not change one user at run time | Validated by the flows that use it |
| L-36 | A test harness drives the system from outside; the rules stay in the product | Adopted (`CLAUDE.md`) |
| L-37 | "Comprehensive" means every file read in full, with a finding or "no finding" for each | Merged into L-20 |
| L-38 | A survival assertion passes with the fault off: assert from the record that the fault happened first | Validated (found two weak tests) |
| L-39 | Test the ambiguous failure, not only the failure before the call: the work was done and the answer was lost | Validated (found two unsafe retries) |
| L-40 | Read what each environment's configuration really says before writing a gate on its name | Validated |
| L-41 | Two languages stay in step through shared data checked by both, not through two copies kept by hand | Adopted (chaos scenarios) |
| L-42 | Read each commit's diff for material not meant to be public | Validated |
| L-43 | Write a statement of state only from a check made for it | Validated; adopted in part |
| L-44 | Fix the class, not the instance | Validated |
| L-45 | A finding held anywhere but the tracker is lost | Adopted |
| L-46 | A finding from reading is a hypothesis, and it ages | Validated; adopted |
| L-47 | A passing check must show it observed its subject | Validated |
| L-48 | A check reads the state at the moment it runs | Adopted |
| L-49 | Start a fresh context when the task changes, and keep what loads on every request small | Observation; adopted in part |
| L-50 | A run inherits whatever the machine and the stack already hold | Validated; adopted in part |
| L-51 | Compare with a baseline before blaming a change, and take it from a saved run or a separate worktree, not a stash | Validated |
| L-52 | An independent reader finds what the author misses | Validated by examples |
| L-53 | Show the plan and the decisions before acting | Adopted |
| L-54 | A number or an identifier comes from a reading, never from memory, and an unknown is marked as open | Validated |
| L-55 | A guard or a condition is code | Validated |
| L-56 | An absence is a claim too: check the view the tool had | Validated |
| L-57 | Read the decisions before offering options | Observation (twice) |

**Numbering (2026-12-02, register 245):** the chaos lessons first numbered `L-33` to `L-36` a second time are now `L-38` to `L-41`; every citation outside this page meant the first set. `L-37` was merged into `L-20` and stays as a pointer, so its number still resolves. `L-42` to `L-57` came from the lesson-mining pass of `WI-AGENT-008` ([the proposal](../evidence/WI-AGENT-008/lesson-mining-2026-12-02.md)), approved by the lead as written.

## L-01 A surprise is a trigger to ask what should change

**Situation.** The service mapping, the zero-trust posture, stock ownership and service-to-service authentication were all discovered after work had started. **Lesson.** Treat the discovery as the signal: ask whether a process, policy or artifact should have covered it, and whether to change something to do better next time. **Evidence.** [surprise-rule.md](surprise-rule.md) lists eleven cases and their outcomes; ADR-0009, ADR-0017 and ADR-0018 started this way. **Change.** The rule is a method document, and on 2026-10-30 it was widened from "add the missing artifact" to any step and any kind of work, with a process change as one possible outcome. **Since.** Register 246 (search was never designed) came from the lead's surprise on 2026-12-02. **Status.** Adopted.

## L-02 Settling decisions before building reduces rework

**Situation.** Four services were scaffolded before the mapping existed (ADR-0009 followed); several specs described designs that were later changed and had to be rewritten (the cart endpoint, the order lifecycle). **Lesson.** Decisions found late cost a rewrite; decisions settled early cost a note. **Evidence.** The seven specs rewritten in October 2026 (`status-and-supersession.md`) and ADR-0009. **A second form (added 2026-12-02).** A component a decision names needs a work item that builds it, and a core context needs a design. The mock issuer was named in an ADR and the tech stack and built by no item (backlog outline of 2026-10-29, gaps 5 and 6); zero trust was an implicit assumption until ADR-0008; search, a core context, had no design (register 246); September's "implicit decision by early action" (activity log, 2026-09-07). A question in the [decision checklists](decision-checklists.md) carries it. **Not shown.** The effort saved was never measured, so this is supported by examples, not by numbers. **Status.** Validated by examples.

## L-03 Complete, bounded context beats a large volume of context

**Situation.** Work items carry a capped, categorized reference list and an explicit "you do not need to know about"; packets state limits and point at what can be looked up. **Lesson.** The aim is context that is complete for the task, not large. **Evidence.** The template and the Definition of Ready encode it; slice 1 was built from items written this way ([context-completeness.md](context-completeness.md)). A September packet that lacked a stated fact (the status of earlier work) shows the cost of a gap. **Sufficient, not minimal (added 2026-12-02).** The September coordination worklog warned "don't assume less context is more efficient" (V2-010), and the October ledger reconciled it: "footprint bounds the change; context is sufficient, not minimal" (G-4). The isolated analysis runs of 2026-12-01 had sufficient context for a bounded question and no building history to anchor on, and found defects the building sessions had not (`WI-AGENT-005`; L-52). **Not shown.** No controlled comparison with unbounded context was run. **Status.** Adopted, not measured.

## L-04 Written records let a new session resume without the old one

**Situation.** Sessions are separate, and the assistant does not remember the last one. **Lesson.** Durable records (status banners, the register, evidence, a written resume file) carry the continuity. **Evidence.** The latest session of this reconciliation resumed from `docs/history/project/review-2026-10/60-resume-here.md` and the repository state alone, and finished eleven steps of the plan from it (that page is now in `docs/history/`). **Change (2026-11-30).** One session file per session in `docs/sessions/`, and `node scripts/docs/resume.mjs`, which prints the latest handoff and the live git state (`WI-AGENT-003`, [the format](../sessions/README.md)). **Status.** Adopted.

## L-05 A complete local environment is both a delivery strategy and evidence

**Situation.** The whole stack (services, database emulator, event stream, identity issuer, browser journeys) runs locally. **Lesson.** It lets the work be verified end to end before anything is deployed, and it is reproducible. **Evidence.** A fresh clone reached a healthy stack in about 91 seconds with image and package caches warm, and 21 journeys passed against it (`docs/operations/local-dev.md`); reset is `docker compose down` and `up`. **Since.** The real stack beat the mocks again in the runs of 2026-11-04; DEV was deployed and torn down, and the local stack stayed the primary proof. **Not shown.** A first run with nothing cached was not timed. **Status.** Validated for rebuild time.

## L-06 Governance should be proportional to risk

**Situation.** Almost all work proceeds on the assistant's judgment; a short list needs the lead's approval (security, auth logic, IAM and RBAC, scope expansion, refactoring). **Lesson.** Gate the few high-risk decisions, not every change. **Evidence.** `CLAUDE.md`; ADR-0018 held at Proposed until its verification list is run; the auth change in register item 85 waits for approval. **Not adopted.** Formal permit-to-build and permit-to-operate records were considered; the same substance is in the ADRs and the slice-1 evidence, so no separate form is used. **Status.** Adopted informally.

## L-07 Stating whether a task suits an agent should be explicit

**Situation.** Every work item has an "AI-agent suitability" field with a reason and the decisions an agent must flag. **Lesson.** Unknown: whether the field reduces failed or over-scoped assignments. **Evidence.** The field exists on every spec; no comparison of outcomes with and without it was made. **Status.** Open.

## L-08 A clean agent finds what the development machine hides

**Situation.** Tests passed on a Windows machine and failed on the Linux pipeline. **Lesson.** Run every change on a clean machine early. **Evidence.** Seven of ten episodes between 2026-10-26 and 2026-10-29 were found there (`docs/evidence/test-reliability/findings.md`), including a real portability bug in token-endpoint validation. **Change.** `scripts/ci/linux-check.mjs` and the Azure pipeline. **More cases.** Generated Relay output hid a pipeline failure (activity log, 2026-10-28); the .NET SBOM tool's name is case-sensitive on Linux (usage 2026-11-23, third); a container missing in DEV that the local `EnsureCreated` hid (pre-publish review, R3-1). **Status.** Adopted.

## L-09 A test is not evidence until it can fail

**Situation.** Tests were written by an assistant and looked right. **Lesson.** Break the code on purpose and check the named test fails. **Evidence.** About ninety hand-made mutations during slice 1; the sample of 10 on 2026-10-30 killed 9 and found one that tested the framework instead of the project's code (register 85); the Cosmos adapter tests pass without touching Cosmos (register 31). More cases: two weak chaos tests (usage 2026-11-09, c; L-38); sixteen security checks each removed and caught (usage 2026-11-18, d); the guard hook's 12 of 12 deliberate breaks (usage 2026-11-30). See also L-47. **Not done.** No automated mutation tool. **Status.** Adopted by hand.

## L-10 A fact written in many places drifts; generate one

**Situation.** Status, test counts and ADR counts were retyped in many documents, and most documents read in October were stale somewhere. **Lesson.** One source per kind of fact, generated where possible, with a check. **Evidence.** The October review; the generated `STATUS.md`. **Change.** `scripts/docs/status.mjs`. The pipeline's `docs` job became a required check on 2026-11-12 (register 90, resolved). Since 2026-12-02 (`WI-AGENT-006` D3), `STATUS.md` and `TRACEABILITY.md` are regenerated before a pull request and at a reconcile's apply step, not on every change, and `status.mjs --banners` checks the banners on every change. **Added 2026-12-02.** A new generator must reproduce the hand counts before it is trusted (the October edit plan). A status line stays short and progress goes in notes: ADR-0017's status line was stale within hours (the October architecture review). **Still open.** The prose mentions of a status are still unchecked (register 99). **Status.** Adopted.

## L-11 Handoffs fail in four ways; state each fact in the handoff

**Situation.** A spec went stale against its source, two sessions claimed one identifier, and a status decision was left for the agent to infer. **Lesson.** Point to the decision as well as the spec, search before assigning an identifier, and state the status of related work as a fact. **Evidence.** [ai-collaboration.md](ai-collaboration.md), with the September packets. **A fourth way (added 2026-12-02).** An instruction put where the actor does not read it when acting: the runbook's "role change, then merge" was not in the pull request description, the merge came first and a DEV run was lost (usage 2026-11-22). And a handoff item that names an artifact says whether it exists: a handoff listed the release tags as waiting to push when they had never been made (session 2026-12-03T0025Z). More cases of the second way: a register note numbered with a number the branch already used (usage 2026-11-21, d); two September sessions both called "Batch 3". **Status.** Adopted.

## L-12 Do not push a fix per failure; run every gate once

**Situation.** Fixing failing PR checks one push at a time queued runs behind each other, and a failed step skips later steps, so remaining failures stayed hidden. **Lesson.** Reproduce each failure locally, run every pipeline gate on the final tree, and push once. **Evidence.** The lead's instruction during the first Azure runs; `docs/process/branching-strategy.md`. **Change.** Carried by the `pre-push` skill since 2026-11-30 (`WI-AGENT-002`). **Status.** Adopted.

## L-13 Check an assumption about history before relying on it

**Situation.** During this reconciliation the assistant assumed a squash merge would keep early commits out of `main`. **Lesson.** Past pull requests had been merge commits and older commits were already in `main`; a merged pull request also keeps every pushed commit reachable. **Evidence.** The branch history; `docs/process/branching-strategy.md`; register item 93. **Change.** Push a single squashed branch, not the working branch. That change was a one-off for the public flip (decision D-17); later branches were rebase-merged as they were. The lesson itself is an instance of L-43. **Status.** Adopted.

## L-14 Restate a subtle concept before documenting it

**Situation.** The assistant treated context completeness and the surprise rule as one idea and replaced one with the other in several documents; the lead pointed out they are different (proactive versus reactive), and later that the goals of completeness (self-contained work, no repeated analysis, no rework) and the breadth of the surprise rule had been left out. **Lesson.** An assistant tends to merge neighbouring ideas and to describe a concept by its most visible mechanism. Before writing a subtle concept into a document, restate it back and get it confirmed, and write down the purpose, not only the mechanism. **Evidence.** The commits correcting the glossary, [context-completeness.md](context-completeness.md) and [surprise-rule.md](surprise-rule.md). **Status.** Adopted.

## L-15 A measurement must travel with what it measures

**Situation.** A time for a whole browser journey (9.7 s) was compared with the time of one checkout call (4.7 s). **Lesson.** Always name what a number times; compare like with like. **Evidence.** The correction in `docs/evidence/baseline-2026-10-30.md` and the ADR-0013 note. **More cases.** The usage screen's line counts against git's, which agree in some records and not in others; a reading taken mid-session understates the session (usage 2026-11-03); relative cost compared across models (usage 2026-11-22, evening). **Status.** Adopted.

## L-16 Deferred is not Obsolete

**Situation.** The sprint plan was first marked Obsolete after the decision to work iteratively without sprints. **Lesson.** An artifact that is valid but not needed now is Deferred, with the trigger that would bring it back; Obsolete means cancelled for good. **Evidence.** `WI-PLAN-002`; the status definitions in `status-and-supersession.md`. **Added 2026-12-02.** A plan that stops being followed needs a dated disposition, or it stays live by default: the September V2 plan was abandoned silently (ledger F-5), and `current-plan.md` still said the deployment path had never been applied after it had (usage 2026-11-23, third). **Status.** Adopted.

## L-17 Trackers outlive the way of working that made them

**Situation.** The activity log broke when many branches prepended to it; the parking lot dates from September and now overlaps the register and the deferred specs. **Lesson.** Review how items are tracked as the way of working changes, not only the items. **Evidence.** Register item 50 (resolved: the log was closed); `WI-REPO-003` (the review of the parking lot and the intake of delegated-work findings). **Cases since.** Five overlapping trackers (the October product review); a log that broke under parallel branches (ledger G-11); register 201 stopped on 2026-11-30 without saying so (the reconcile of 2026-12-02, R20261202-7); the usage records replaced by session files. **Change.** The way of working is being changed for it: one plan, a tracker, session files and the reconcile step (`WI-AGENT-006`). **Status.** Validated.

## L-18 Name the axis: environment target or fallback chain

**Situation.** The ADRs use "local fallback" for two decisions: which implementation an environment uses, and what a running system degrades to. Some adapter tests chose a fake when the real dependency was absent and still reported green. **Lesson.** Choose the environment target explicitly and fail loudly; allow a silent substitution only as a bounded, logged, tested fallback chain. **Evidence.** [patterns](../architecture/patterns.md) ("Two meanings of fallback"); register items 31, 35 and 73. **Change.** The services refuse to start without an explicit events backend; the catalog's silent fallback was removed. The Cosmos adapter tests no longer fall back silently (register 31, resolved 2026-11-09). **Not done.** The Redis half is still open (register 35). **More silent substitutions (added 2026-12-02).** Optional constructor dependencies that default to null for tests, so a mis-wired host runs without its cache (pre-publish review, R2-4 and R3-22); a lookup with `jq -e` that failed with no message; a variable name the platform also sets (`ENVIRONMENT_NAME`, usage 2026-11-20, c). The rule they share: a lookup or a dependency that is missing names what it could not find. **Status.** Adopted in part.

## L-19 Mark each rule as a hard invariant or a guided default, with how it is verified

**Situation.** `CLAUDE.md` and the process documents mix rules with no exceptions and strong defaults without saying which is which, and many rules are verified only by someone remembering. **Lesson.** Mark the kind, name the verification, and treat a hard invariant verified only by review as a gap. **Evidence.** [rule-authoring.md](rule-authoring.md) classifies eighteen rules; several hard invariants have no check that is enforced automatically. **Validated for one rule (2026-12-02).** L-24 is the evidence. As guidance, the heredoc rule was broken in 21 of the 29 sessions recorded from the late session of 2026-11-11 to 2026-11-30, often right after it was read; in the hook's evals both models used a heredoc in every run without the hook, and the hook refused every attempt (`docs/evidence/WI-AGENT-001/`). Since the hook, attempts still happen and are refused. Also: say why a rule is a rule (September packet 02: "a hard requirement, not a preference"). **Not done.** The rules in `CLAUDE.md` are not marked yet (needs the lead's approval). **Status.** Validated for one rule.

## L-20 Read everything before judging; keep a manifest and a facts sheet

**Situation.** The first passes of the October review sampled documents (headers, searches, counts). Their findings stood, but "no finding" only meant "not checked", and the full read overturned several (a document wrongly flagged, one at the repository root missed and then wrongly called missing). **Lesson.** For a review, read every file and keep a manifest of what was read, so completeness is checkable; build a facts sheet from commands that were run (test counts, endpoints) so documents quote it and not memory. **Evidence.** `docs/history/project/review-2026-10/00-manifest.md`; `docs/evidence/facts-sheet-2026-10-29.md`. **Merged in, 2026-12-02: L-37.** When a task says comprehensive, full, every or all: build the inventory first (the count of files), read each file in full, record a finding or "no finding" per file, and say how many were read of how many; do not defer files without the lead's agreement, and analyse every area before editing any of it (the pre-publish pass, 343 of 343 files, after the lead's correction "we shouldn't be skimming or sampling"). **Write as you read.** Read every file, and write the finding for each as it is read: batching all the reads before any analysis lost depth and, in one run, doubled the cost (`WI-AGENT-005`, the lead's reading of 2026-12-02). **State the coverage plainly:** files read against files scanned (the pre-publish review). The lesson-mining pass of 2026-12-02 followed it: 87 of 87. **Status.** Adopted.

## L-21 Tie each work item to the ADRs and NFRs it affects

**Situation.** NFR 3.3 said CSRF was "not applicable" on a condition (no cookie token storage) that `WI-AUTH-007` ended; the section stayed wrong until 2026-11-02. **Lesson.** The Definition of Done said "docs affected are updated", but no item listed the NFRs, so nothing prompted the edit. **Evidence.** `nfrs.md` section 3.3 history; register item 130. **Change.** An "ADRs and NFRs affected" line in the work item template and the Definition of Done, proposed 2026-11-02 and **adopted by the lead on 2026-12-02** (register 130 was resolved on 2026-11-12, and specs already carry the line). **Status.** Adopted; not yet shown to work (no item checked for an NFR it would otherwise have missed).

## L-22 Review the security-sensitive part before building it, not only after

**Situation.** The agent's own security reads of `WI-QUE-003` found real flaws late: the BFF counted a stream before reading its body (found after five steps), the web route had the same flaw and no per-session limit, and a client that stops reading held a stream open. **Lesson.** An adversarial pass on the design, with abuse cases as acceptance criteria, is cheaper than the same finding after the code. **Evidence.** Register items 126 and 130; the review rounds recorded in `WI-QUE-003`. **Not shown.** That the earlier pass would have caught them; the author agent still did both reads. **More cases, still all after the fact.** The assistant's own security review is not independent (usage 2026-11-01, 2026-11-02); the high-effort review of the merged `WI-CAT-007` and `WI-CAT-008` found five real defects (usage 2026-11-23, second). See L-52. **Status.** Hypothesis.

## L-23 Make a failed step stop the next one

**Situation.** During `WI-QUE-003` a failed edit was followed by a long test run on the unchanged code, three times. **Lesson.** Make a failed step stop the next one: join dependent commands with `&&` (or run them as one script), do not mix `&&` and `;`, read a gate's exit code directly and never through a pipe, and remember `set -e` is suspended inside an `&&` list. (The first version also said not to keep Docker state between evidence runs; that is now part of L-50.) **Evidence.** Register item 130, finding 6; no measurement of the time lost. **More cases.** `tee` without `pipefail` turned a failure into success (activity log); a probe piped to `tail` hid its progress (usage 2026-11-18, b); a gate piped through `tail`, and the commit after it ran (usage 2026-11-23, third); `set -e` ignored in an `&&` list twice (usage 2026-11-20, c; 2026-11-21, c); `&&` and `;` mixed around a delete (session 2026-12-01T1318Z); an exit code read through `Select-Object` reported -1 for a check that passed (session 2026-12-03T0109Z). **Change.** A line in the `pre-push` skill (2026-12-02). **Status.** Validated.

## L-24 Write files and edit scripts with the Write tool, not through a shell heredoc

**Situation.** Edits made through shell heredocs failed in several ways between 2026-10-30 and 2026-11-06. Backticks in an unquoted heredoc ran as commands (a 10-run test job started instead of a document being written). Long quoted heredocs with apostrophes and braces failed to parse. Backslash escapes in Python or `sed` run from the shell were rewritten before they ran (`\n` became a real newline, `\/` an invalid escape, a Unicode escape in a regular expression the literal character), which broke edit scripts and, once, a script file. A chained fetch and push produced a permission prompt labelled "fetch" that also approved the push. **Lesson.** Write documents with the Write tool. Write an edit script as a file with the Write tool and run it with `python <path>`, with an assertion that each target occurs exactly once, so a script that stops midway is visible. Use Edit for single changes. Run `git push` as its own command. **Evidence.** The assistant's feedback memory `feedback-shell-heredocs` (updated 2026-10-31, 2026-11-04 and 2026-11-06); commits that repeated work after a failed script. **Status.** Adopted and enforced: the line in `CLAUDE.md`, and since 2026-11-30 the guard hook, which refuses heredocs and `sed -i` in Bash (`.claude/settings.json`, `WI-AGENT-001`). Multi-line inline interpreter scripts and here-strings still pass (session 2026-12-01T0113Z); the hook's extension to them is `WI-AGENT-010` (Ready).

**Added 2026-11-07.** The lead explained what the rule is for: avoiding escaping errors (backticks, quotes, backslashes, encoding) and the difference between creating text and executing anything inline. Speed is not the point, because Write and Edit cost about the same. The assistant still slipped several times in one session by appending prose with `printf >>`, inserting a line with `sed -i` and running an empty heredoc. The text was safe each time, so no harm came of it, but it is the pattern the rule forbids; a rule that is only guidance is followed from habit, not enforced.

## L-25 Give every wait in a test a time limit, so broken code fails the test instead of hanging it

**Situation.** In the listing cache tests (`WI-CAT-003`), one test held a load open and then waited for a second request. With the code deliberately broken in a mutation check, the second request joined the held load and waited forever; the test run hung for more than five minutes and left a test host process alive. **Lesson.** Any `await` in a test that depends on the code under test making progress needs a limit (`WaitAsync(TimeSpan.FromSeconds(5))`), so the broken case is a failure with a message, not a hang. **Evidence.** `ListingCacheTests.ARequestAfterAWriteDoesNotJoinALoadThatBeganBeforeIt` (commit `4de3e19`); the rerun of the same mutation failed in 5 seconds. **Change.** Now `docs/testing.md` working rule 5 and `.claude/rules/tests-and-chaos.md`. **Status.** Adopted.

## L-26 A mock must answer the way the real service does, or the test passes or fails for the wrong reason

**Situation.** A test of the web app's `Cache-Control` for the GraphQL route failed because the mock BFF sent no `Cache-Control` while the real BFF sends `private, no-store` on every response, so the test was not checking what it claimed. Earlier in the same session the mock BFF's order status could not change after a test had placed an order, until a control was added. **Lesson.** When a test needs a header, a status or a failure from a mock, check that the real service does the same (the real BFF's own tests are the reference), and add the behaviour to the mock deliberately; say in the test what is the mock's and what is the app's. **Evidence.** `apps/web-customer/mock-bff/server.mjs` (the `cache-control` on GraphQL answers, the order, stock and failure controls); `cache-headers.spec.ts`. **Related.** The real stack beat the mocks in the runs of 2026-11-04. **Status.** Observation.

## L-27 When a screen's layout moves while it loads, an automated tap can land on the wrong control: wait for the thing that moves

**Moved 2026-12-02** to the Android app's pitfalls ([`apps/mobile-customer/README.md`](../../apps/mobile-customer/README.md), "Pitfalls"), where the next flow's author reads it: wait for the element that moves the layout before tapping what sits below it, and choose the option explicitly (`13-cancel-order.yaml`, register 161). The full entry is in this page's history. **Status.** Observation.

## L-28 Invalidate a cache on what the reader can see, not on every write

**Situation.** The listing cache holds each vendor's listings with their exact stock quantity, but customers see only a status (in stock, low, sold out). Invalidating on every sale would have emptied the cache of a busy vendor constantly. **Lesson.** Work out what the reader can observe and invalidate on a change of that; here a sale that leaves the status alone does not invalidate, the cached count drifts, and nothing a customer sees uses it because checkout's atomic reservation is the authority. Tests must show both sides: it invalidates on the change of status, and it does not on the change that cannot be seen. **Evidence.** `WI-CAT-003` (tests for a sale from 500, into low, to sold out and back, and the mutation checks that failed the intended tests); browse p50 about 20 ms without the cache and about 3 ms with it, three runs each. **Since.** The same design's next lesson was register 184's failed-delete flap, fixed 2026-11-18. **Status.** Validated by tests and a measurement, for one design.

## L-29 Check that a mutation check really ran, and commit before you break the code

**Situation.** A mutation check (break the code, see the test fail, restore it) went wrong twice: on 2026-11-04 one applied backwards and passed by mistake until it was redone; on 2026-11-07 one failed to build, so nothing was evaluated, and a command that ended with `git checkout --` on a file with uncommitted work was refused and would have thrown that work away. One run printed 15 tests where 23 were expected, which showed it had not run properly. **Lesson.** Commit first, break the code with an edit, run, restore with an edit, and check the test count and that the failure is the intended one; a green run of a mutated build proves nothing until you know the build and the test selection were what you meant. **Evidence.** The mutation checks recorded in `WI-CAT-003`, `WI-CUST-009` and register 159; the memory note `project-usage-log` (what cost time, 2026-11-04 and 2026-11-07). **More cases.** A mutation that did not compile looked like a hung test (usage 2026-11-18, b); a mutation whose target text a formatter had changed was reported as a setup failure (usage 2026-11-18, d); edit anchors broken after a formatter reflowed a file (usage 2026-11-04; 2026-11-22, evening). **Added.** Reread a file after a formatter runs, before anchoring an edit or a mutation on its text. `.claude/rules/dotnet.md` already says a mutation must compile. **Status.** Validated.

## L-30 Check a comment that states a rule against the code that enforces it

**Situation.** The BFF schema comment for the new customer `cancelOrder` mutation said another role would be refused with FORBIDDEN. Ordering's cancel endpoint accepts either role and decides who is acting from who owns the order, so a vendor's token on its own order is a vendor cancel; the BFF only forwards the token. The comment was written from the intent, not from the code, and was found only because a real-stack test was being planned. **Lesson.** A comment, a spec or a schema description that states who may do what should be written from the code that decides it (here the ordering service's action endpoint), and checked there when it is written. **Evidence.** The correction in `services/graphql-bff/schema/schema.graphql` and `WI-ORD-011`. An instance of L-43. **Status.** Observation.

## L-31 Take the date from the system and the remote branch list from the remote

**Situation.** On 2026-11-07 the assistant wrote "2026-11-08" in about ten documents and a code comment for work done that day, which needed a separate correction commit. The same day it told the lead that three merged branches still existed on GitHub and offered to delete them; they did not: it had only seen stale remote-tracking references after a `git fetch` without `--prune`. **Lesson.** Use the date the environment gives (a UTC timestamp from a script can be a day ahead of the local date), and confirm remote state with `git fetch --prune` and `git ls-remote --heads origin` before stating it. **Evidence.** Commit `ec47b70` (the date correction); the memory note `feedback-check-date-and-live-remote`. **More cases.** A merge date taken from the system and not from the commit, and a pull request number not read from anywhere (usage 2026-11-18); a stale local `main` (usage 2026-11-23, third). Its remote half is generalized by L-56. **Change.** `CLAUDE.md` ("Dates") and the `session-close` skill's step 2 (`git ls-remote`). **Status.** Adopted.

## L-32 Size a fixed placeholder from the real worst case, and run the flows around the state it holds

**Moved 2026-12-02** to the Android app's pitfalls ([`apps/mobile-customer/README.md`](../../apps/mobile-customer/README.md), "Pitfalls"): size a placeholder from the data's real maximum, keep it to the states that need it, and run the flows through the neighbouring states after the change (register 161, flow 11). The full entry is in this page's history. **Status.** Observation.

## L-33 Stop a recorder before the thing it records goes away, and measure a still screen by the clock

**Moved 2026-12-02** to [`docs/operations/demo-film.md`](../operations/demo-film.md) ("Things found by the spike that the scripts already handle"), which already held the facts: put the recorder's stop and pull before the teardown of what is recorded, re-time each chunk by its wall-clock start, and start recording after the system is ready (`scripts/dev/film/record-phone.mjs`, register 163). The full entry is in this page's history. **Status.** Observation.

## L-34 Mark in the file itself what has never been run

**Situation.** The demo film's director, its phone flow and the video composer were written in a session that was not going to record anything. Only the dry run, the composer on synthetic input and the Maestro syntax check could be run. **Lesson.** Say so where the next reader will look: in each file's header ("written, never run; expect to fix selectors and timings on the first run"), in the plan document's "checked and not checked" table, in the register item and in the scripts index, with the first runs listed in order. A script that looks finished invites trust it has not earned. **Evidence.** `scripts/dev/film/film.mjs` header, `docs/operations/demo-film.md`. **Since.** Followed consistently: every DEV change marked "not yet run in Azure" (usage 2026-11-20 to 2026-11-22), `WI-OBS-001` "says what is unproved", a script "only run on Windows" (usage 2026-11-23, third). It sits beside `CLAUDE.md`'s reporting rule. **Status.** Adopted in practice.

## L-35 Test state belongs in seed data: add users, do not change one user at run time

**Situation.** The first Android allergen flows reused one customer and changed that customer's allergen profile at run time, through an endpoint on the flow-control server that existed only for the test. The lead's direction was to add users instead of reusing one and changing its preferences. **Lesson.** Each state a flow needs is a named, self-describing seeded user (Nora: tree nut; Sam: sesame; Dana: avoids dairy; Max: dairy and tree nut, avoids gluten; Nia: no saved payment method), so a flow only logs in, and nothing in the product exists to set state for a test. A new scenario that needs a new state gets a new user, and its stock and orders are budgeted so flows do not disturb one another. **Evidence.** Commit `13f9e97` (the six allergen flows log in as seeded customers; the profile endpoint is removed from the control server; 10 of 10 flows pass), register item 150, the rule in `CLAUDE.md` of 2026-11-04, `docs/evidence/WI-MOB-002/`. **Sibling.** Register 178's rule, that a test does not fail because data or another test was added, is now `docs/testing.md` working rule 6. **Status.** Validated by the flows that use it.

## L-36 A test harness drives the system from outside; the rules stay in the product

**Situation.** A declined payment was forced by a switch: a header, an environment flag and a branch in the payment stub that existed so tests could refuse an order. The lead decided that validating a payment method is business logic and belongs in the product: ordering validates the method's token, and a decline is a seeded payment method that fails the rule. **Lesson.** For each test aid, ask whether it reaches the system from outside (a runner, a stack script, seed data) or adds a branch to product code. The first is a harness and is fine; the second is moved into data or an interface that already exists. Where a test needs a behaviour, give the product the rule and the test the data. **Evidence.** Register item 150 (part 2), `WI-ORD-010` (reconciled with the lead's answers on 2026-11-06: token validation as ordering business logic), `tools/tests/BakeryMarketplace.Seed.Tests`, which checks the seeded methods against ordering's rule. **Change.** `CLAUDE.md`'s rule against building functionality only to close a gap in testing; followed on 2026-11-22, when a test that needed a switch was not given one. **Status.** Adopted.

## L-37 "Comprehensive" means every file read in full, with a finding or "no finding" for each

**Merged into [L-20](#l-20-read-everything-before-judging-keep-a-manifest-and-a-facts-sheet) on 2026-12-02:** the same lesson, learned twice (the October review's "sampling is not review", then the pre-publish pass of 343 of 343 files after the lead's correction). This entry stays so its number still resolves; the full text is in this page's history.

## L-38 A survival assertion passes with the fault off: assert from the record that the fault happened first

*Numbered L-33 until 2026-12-02 (register 245).*

**Situation.** The first Redis chaos tests said "every message is handled after redelivery" with handlers failing half the time. They passed with the chaos switched off, because that statement is also true when nothing fails. A mutation check (injection disabled) showed it for two of six tests. **Lesson.** A test of a system's behaviour under an injected fault needs a record the injector keeps (here the chaos journal) and must assert from it that the fault happened, before asserting the system coped; the tests that could pass without the fault are not evidence. **What changed.** Every chaos test now asserts the journal first (rule in `chaos/README.md` and ADR-0024), and each layer was mutation-checked. Generalized by L-47. *Status: validated, one project.*

## L-39 Test the ambiguous failure, not only the failure before the call: the work was done and the answer was lost

*Numbered L-34 until 2026-12-02 (register 245).*

**Situation.** The first chaos layers only failed before the real call. Adding a "lost response" fault (the call is made, then the caller is told it timed out) in five layers on 2026-11-09 showed what the plain failures could not: checkout's idempotency holds (a replay with the same key returns the order the lost write stored) and a lost catalog reservation is given back, but a lost payment authorization is repeated by the retry, and a lost notification is sent twice (register 171). **Lesson.** Any call to something outside the process can succeed without the caller knowing; every retry of it must be idempotent, and the only way to see whether it is is to make it happen. Register 171 was fixed on 2026-11-11. *Status: validated, one project.*

## L-40 Read what each environment's configuration really says before writing a gate on its name

*Numbered L-35 until 2026-12-02 (register 245).*

**Situation.** The first design of the chaos gate was an allow-list on the host environment name ("Development" and the dev deployment). The deployed dev stack's Terraform set `ASPNETCORE_ENVIRONMENT=Production`, so the allow-list could never have permitted dev. Changing dev to Development then brought side effects that the name hides: `appsettings.Development.json` turns on the Cosmos emulator's gateway mode, and the services relax their https checks for token metadata. The mock issuer had to stay Production, because that is what makes it enforce its own deployment guards. **Lesson.** Before a rule depends on an environment's name, read what each environment's configuration sets, and list what the name switches on elsewhere. **What changed.** A per-environment `host_environment` variable, the emulator setting pinned, https-only issuer addresses, and a separate `Deployment__Environment` setting that names the environment. **More cases.** `ENVIRONMENT_NAME` set by the platform as well (usage 2026-11-20, c); Cosmos refused in East US (usage 2026-11-20); a UAT artifact still named for dev (usage 2026-11-21, c). *Status: validated.*

## L-41 Two languages stay in step through shared data checked by both, not through two copies kept by hand

*Numbered L-36 until 2026-12-02 (register 245).*

**Situation.** The chaos libraries exist in C# and in TypeScript and must make the same decision for the same operation. They share `chaos/test-vectors.json` (expected numbers computed by a third, independent implementation, in Python) and `chaos/layers.json` (the layers and settings); each language's tests check against the files. The TypeScript library matched the vectors at the first run, including a 64-bit seed that a plain `JSON.parse` would have corrupted. **Lesson.** When behaviour must be identical in two places, keep the expected values in one file that neither implementation owns, and make both suites read it. *Status: adopted for the chaos scenarios.*

## L-42 Read each commit's diff for material not meant to be public

*L-42 to L-57 were added on 2026-12-02 from the lesson-mining pass of `WI-AGENT-008` ([the proposal, with the reading ledger](../evidence/WI-AGENT-008/lesson-mining-2026-12-02.md)), approved by the lead as written. "Usage" is `docs/history/ai-usage/ai-usage-<date>.md`; sessions are named by their time.*

**Lesson.** Review text, answer keys, dollar figures, private paths and clear-text values have each reached, or nearly reached, a commit; read the content of the staged diff, not only its file list. **Cases.** The October review's own record: "I introduced material not meant for publication in a committed file" (`60-resume-here.md`, section 10); a saved Terraform plan with values in clear text left in the working tree (usage 2026-11-20); dollar figures in six commit messages (register 247) and three files (register 248); eval answer keys committed beside the packets, caught by the lead before a push (session 2026-12-01T1318Z); a first run-tree design that kept documents naming the answers (the reconcile of 2026-12-02). A key in a public repository leaks through training data even when every run tree is clean, which is why the keys cannot be public at all. **Change.** A line in the `pre-push` skill; `session-close` already says the file is public and lists what stays out. A mechanical check for AI-run costs in dollars could follow; not proposed yet. **Status.** Validated.

## L-43 Write a statement of state only from a check made for it

**Lesson.** "Done", "recorded", "renamed", "closed", "off", "pushed", "exists" were each written from intent or memory. Make the check, then write the sentence; reread every such sentence before the commit. **Cases** (about 20, 2026-09-13 to 2026-12-02, across 16 sessions). Tracked in the parking lot, never added (activity log, 2026-09-13); `DEV-003` "renamed", in fact copied (the October product review); "claimed tracked, wasn't" (backlog outline, gap 9); register 173 "closed" in a commit message, and a ruleset claim never checked (usage 2026-11-12); "on the final tree" for runs made before the last commits (2026-11-16); an evidence row "committed unchanged" (2026-11-18, c); a test count from memory, a register line not checked, a test title that claimed more than the test checked (2026-11-18, d); "all 17 destroyed" before the state was read (2026-11-20, d); four inaccurate sentences and an overstated gate count (2026-11-21, b); "the CLI is not installed" (2026-11-21, e); "the cache Redis is off" (2026-11-22, evening); "the lead ran the destroy" (2026-11-23); a banner "re-evaluated" before any re-evaluation (session 2026-12-01T0228Z); "the orphaned record has not reached `main`" (2026-12-01T1318Z); "delegated runs will not show in usage" (2026-12-02T0340Z); a handoff that listed tags as waiting to push when they had never been made, and an eval record that said "elsewhere" when the traces showed otherwise (2026-12-03T0025Z); ledger rows written from a compaction summary, and counts not checked (2026-12-03T0109Z). Nearly all were caught by rereading before the commit, which is the control that works. L-13, L-30 and L-31 are instances. **Change.** `CLAUDE.md`'s reporting rule; a reread step in the `session-close` and `pre-push` skills. **Status.** Validated; adopted in part.

## L-44 Fix the class, not the instance

**Lesson.** After a defect is fixed, search for others of the same shape. **Cases.** Review finding R3-16 had the shape R2-1 had just fixed, and R3-15 found qualified names that R2-6's search missed (both `pre-publish-review-2026-11.md`); register 207 was fixed at the site that failed, then at three other places with the same ordering on the lead's word (usage 2026-11-18, b). **Status.** Validated.

## L-45 A finding held anywhere but the tracker is lost

**Lesson.** Conversation, memory notes, ADR notes and known-gaps prose all held findings that never became tracked work. **Cases.** The dead-letter gap, noted in an ADR note and a known-gaps list from 2026-09-28, still true on 2026-11-08 and never a register item (`RECONCILIATION-2026-09-28.md` B2; the October governance review; pre-publish R2-1); 41 memory notes held one finding the repository never had (register 243); memory notes go stale unseen, and moving one into the repository is the moment to check each line; a per-commit rule nearly lost by folding it into a skill that does not fire on a plain commit, caught by a line-by-line check (usage 2026-11-30, second); "AI must not leave discoveries only in conversation" (the September coordination worklog, CONT-001). **Change.** `CLAUDE.md`: what is found and not fixed goes in the register in the same change; `session-close`: nothing only in memory. **Status.** Adopted.

## L-46 A finding from reading is a hypothesis, and it ages

**Lesson.** Confirm a finding with a test or a run before acting on it or grading it, and recheck a written finding or plan against the repository before building on it. **Cases.** "Confirm by test first" (`RECONCILIATION-2026-09-28.md` B2); writing the test first showed a redaction already existed (activity log, register 38); a 2026-09-28 finding was already false by 2026-10-25 (`RECONCILIATION-DISPOSITIONS-2026-10-25.md` A6); a plan named an item already built and merged (usage 2026-11-17, c); a code review's six findings, one refuted and one misdiagnosed, each confirmed by reading the code first (2026-11-23, second); a first guess tried live and ruled out (2026-11-23); a likely cause confirmed in a Linux container before the fix, and a register item found already fixed in `main` (2026-11-23, third). **Change.** The `reconcile` skill proposes and never applies. **Status.** Validated; adopted.

## L-47 A passing check must show it observed its subject

**Lesson.** A green result is evidence only if the run shows that the thing it checks happened: the fault injected, the load reaching the service, the grader reading the file, the skip path taken. **Cases.** Two chaos tests that passed with the fault off (usage 2026-11-09, c; L-38); a spec that saw no stale sample and a browser check that saw too few faulted answers (2026-11-11, c); a wait on a condition that was always true (2026-11-17, b); an unpaced load run that measured the rate limiter (2026-11-18, b); a live hook test whose command Claude Code's own approval held (2026-11-30); a version-manager shim that made the hook time out while the score looked plausible, and skill-eval checks that could not pass or could not fail (2026-11-30, second); an `llm` grader that judges the final message, not the file (session 2026-12-03T0025Z). It generalizes L-38 and sits beside L-09 (can fail) and L-29 (really ran). **Change.** A line in `docs/testing.md`'s working rules and in the eval notes (`scripts/agent/README.md`). **Status.** Validated.

## L-48 A check reads the state at the moment it runs

**Lesson.** Run generators and gates after the last edit and after staging, and again after any later commit. **Cases.** A generator that reads `git ls-files` run before new files were staged (session 2026-12-01T0113Z); the gates run before the usage record, so the traceability failure reached the pipeline (usage 2026-11-17); the link check failing on an untracked file (2026-11-17, b; 2026-11-19); a format check before the last edit (2026-11-18); the traceability table checked before the evidence file was added (2026-11-18; 2026-11-20, b; 2026-11-22); a banner flip that changes both generated tables (2026-12-01T0228Z). **Change.** `pre-push` runs the gates on the exact commit; `.claude/rules/dotnet.md`: format after the last edit; `WI-AGENT-006` D3. **Status.** Adopted.

## L-49 Start a fresh context when the task changes, and keep what loads on every request small

**Cases.** The usage screen attributed 78% to 94% of a day's use to continuing one context across tasks (usage 2026-11-08 b, 2026-11-09, 2026-11-09 c, 2026-11-11, 2026-11-11 b, 2026-11-11 c); the same model and day cost 12.19 across many themes and 4.87 on one theme (2026-11-07, 2026-11-07 b); `CLAUDE.md` was 17% to 23% of use before it was cut from 19.8 KB to 8.6 KB (2026-11-09 c, 2026-11-11); a repeated batch of reads doubled one run's cost (session 2026-12-02T0340Z). The lesson-mining pass itself was started in a fresh session for this reason. **Not shown.** The figures are the tool's own attribution, not measured independently. **Status.** Observation; adopted in part.

## L-50 A run inherits whatever the machine and the stack already hold

**Lesson.** Start from a clean stack, run one heavy thing at a time on a quiet machine, and clear the previous run's outputs; don't keep Docker state between evidence runs (`--keep`; first written in L-23). **Cases.** A soak that overlapped the author's own test runs (the pre-publish review, gap 5); a kept stack whose state gave misleading failures (usage 2026-11-04); a dead second copy of the BFF that hid the live one from a later flow (2026-11-09, b); a runner that judged a run by the previous run's figures (2026-11-11, c); runs stopped by low memory (2026-11-08; 2026-11-09). **Change.** `pre-push`: heavy gates one at a time; the Android rule: one run at a time. **Status.** Validated; adopted in part.

## L-51 Compare with a baseline before blaming a change, and take it from a saved run or a separate worktree, not a stash

**Cases.** "Fails the same with the change stashed": a stale `.next` build was the cause (activity log); eight tests that failed with and without the change on Windows (usage 2026-11-23, second); a `git stash` round trip over staged renames lost the edits inside the moved files (session 2026-12-02T2211Z). **Status.** Validated.

## L-52 An independent reader finds what the author misses

**Lesson.** A reader with the decision and the code, and without the building history, finds different defects. **Cases.** The assistant's own security review is not independent, and the lead's questions found different things from the first pass (usage 2026-11-01, 2026-11-02); the isolated analysis runs found defects the building sessions had not (session 2026-12-02T0340Z); the review of merged work found five real defects (usage 2026-11-23, second); "AI failure modes caught by the gates, not the author" (ledger G-3); every error in `ai-collaboration.md`'s table was caught by a control, not the author. With L-03: sufficient, not minimal, context. **Change.** The analysis packets (`WI-AGENT-005`, `WI-AGENT-007`). **Status.** Validated by examples.

## L-53 Show the plan and the decisions before acting

**Cases.** Asking a decision early saved a rebuild (usage 2026-11-04); at "let's resume" the assistant went straight into work instead of laying out a plan (2026-11-16, b); edits to the browser specs for review findings began before the lead had seen the list, and the lead stopped them (2026-11-17, b). **Change.** A line in `ai-collaboration.md`'s working conventions (2026-12-02); before that it was only in the assistant's private memory, which L-45 says is not enough. **Status.** Adopted.

## L-54 A number or an identifier comes from a reading, never from memory, and an unknown is marked as open

**Cases.** Targets, sequencing and budget left as open decisions instead of invented (activity log, 2026-09-07); service connection ids taken for application ids (usage 2026-11-19); a subscription id typed from memory, wrong (2026-11-21, b); a coverage figure that counted linked packages twice, caught when it read as a fall (2026-11-16, b); an eval total given as about 7.2 in relative cost when the run reports added to 6.86 (2026-11-30, second); two repository sizes overstated in a decision record (session 2026-12-02T2211Z); dollar figures with the sign removed, which are not relative cost until divided (session 2026-12-03T0109Z). Related: L-15, and L-20's facts sheet. **Status.** Validated.

## L-55 A guard or a condition is code

**Lesson.** Run it on the real input's shape and on its skip and failure paths before relying on it. **Cases.** An identity check that assumed the deploy identity could read its own roles; a destroy guard that falsely refused the Key Vault secrets; an emptiness check with no allowance for Azure's listing lag (all usage 2026-11-20); a stage condition written without running the skip path, so a skipped apply skipped the smoke (2026-11-21, d; register 232); an emptiness check that failed on a resource Azure makes itself (2026-11-23, second; register 238). **Change.** The pipeline-structure tests already forbid a bare `succeeded()`. **Status.** Validated.

## L-56 An absence is a claim too: check the view the tool had

**Lesson.** An empty search, a branch that looks unmerged or a remote branch that seems to exist are only as good as what the tool could see. **Cases.** An empty search is not proof of absence (session 2026-12-02T0340Z); a recursive search that ran into `node_modules` and timed out (usage 2026-11-17, d; again 2026-11-23, second and third); a stale local `main` made merged commits look unmerged (2026-11-23, third); `git branch -d` offered as a merge check where rebase merges make it refuse merged branches (2026-11-20, d); stale remote-tracking references (L-31); a reconcile script that saw only the records and session files named for the branch, so on a stacked branch it reported no earlier reconcile (the reconcile of 2026-12-02, R20261203-2). **Status.** Validated.

## L-57 Read the decisions before offering options

**Lesson.** A settled constraint is not reopened by a generic risk. **Cases.** "Established constraints override generic failure-mode speculation" (the September coordination worklog, V2-010); a register item that offered an option an ADR had already decided, and an overstatement of what the ADR settled (usage 2026-11-20). **Status.** Observation (twice).
