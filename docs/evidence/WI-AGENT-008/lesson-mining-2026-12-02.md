# Lesson-mining proposal, 2026-12-02

**Current result:** a proposal for the lead; nothing in `docs/method/lessons.md`, the rules or the skills was changed. Sources read in full:

- `docs/history/`: 87 of 87 files.
- `docs/method/lessons.md`.
- The twelve candidate lessons of the 2026-12-02 reconcile.
- The two session files no reconcile covers yet: nine more candidates.

Of the 41 existing entries:

- all 41 are still true;
- 38 stand as general lessons;
- 3 are true but narrow, and could move to the page of their area;
- none is proposed for rejection;
- 15 need a status or a text change, because what they say has moved on.

Sixteen new lessons are proposed, `L-42` to `L-57`, each with at least two cases and most with several. The 21 candidates are each placed: in a new lesson, in an existing one, in a rule or a tool's notes, or in history only.

One finding outside the lessons went into the register in the same change: register 248, dollar figures in three files.

**How:**

- The history was read folder by folder, with a finding or "no finding" written per file before any analysis.
- The candidates were then matched against the existing lessons and against the rules and skills that already carry some of them (`CLAUDE.md`, `.claude/rules/`, the `pre-push` and `session-close` skills, `docs/testing.md`).
- Every register item an existing lesson cites was looked up for its current status.

**Not done:**

- No lesson was promoted, moved or renumbered.
- No rule or skill was edited.
- No count of recurrences was checked against the commits, only against the records.

## What the lead decides

1. Accept the sixteen new lessons (section 3), all or some. Each one's place is given.
2. Apply the amendments to the existing lessons (section 2): status words, stale text, and folded-in cases.
3. Renumber the second set of `L-33` to `L-36` (the chaos lessons) to `L-38` to `L-41` (register 245).
   - Checked: every citation outside `lessons.md` means the first set: `ai-collaboration.md` and `WI-QA-003` (L-35, L-36: seed data, harness), `pre-publish-review-2026-11.md` (L-35, L-36, L-37), and `okrs.md` (the range L-24 to L-34, written 2026-11-08, before the chaos set).
   - So the renumbering breaks no citation.
4. Merge `L-37` into `L-20`. They are the same lesson, learned twice, and L-37 says so. L-37 stays as a pointer, so its number still resolves.
5. Move `L-27`, `L-32` and `L-33` (recorder) to the pages of their area, each leaving a one-line pointer: the Android app's pitfalls in `apps/mobile-customer/README.md` and `docs/operations/demo-film.md`.
6. The rule and skill lines in section 4. Each is a separate small change, and some need the lead's approval under `CLAUDE.md`.
7. Register 248: correct the dollar figures in the two evidence files, and leave the history file, which leaves with the history folder. Or accept all three as they are, as register 247 did for commit messages.
8. `L-21`: whether the "ADRs and NFRs affected" field is adopted.
   - The work-item template's banner still says "proposed until the lead adopts".
   - Register 130, which proposed it, was resolved on 2026-11-12, and specs carry the field.
9. R20261202-9 (the twelve candidates) and this file's nine candidates close when the lead has decided items 1 to 6.

## 1. Patterns across the history

The same few mistakes recur across three months and three ways of working (September delegation, the October review, the November sessions). That is the strongest signal in the history: the lessons that matter most are about the assistant's own working habits, not the product.

| Pattern | How often it appears in the records read | Where it is handled now |
|---|---|---|
| A statement of state written without the check that would make it true (done, recorded, exists, renamed, closed, off, pushed) | About 20 cases, 2026-09-13 to 2026-12-02, across 16 sessions; nearly all caught by rereading before a commit | `CLAUDE.md` ("Don't describe anything as working unless you've run it"); `session-close` step 2. No general lesson: proposed `L-43` |
| Shell heredocs and inline scripts against the rule | 21 of the 29 usage records from the late session of 2026-11-11 to 2026-11-30, often right after the rule was read; after the guard hook was enabled (2026-11-30), attempts continued and were refused | `L-24`; the guard hook (`WI-AGENT-001`), enforced since 2026-11-30; its extension to inline interpreter scripts is decided, not built (R20261202-5) |
| A check run before the state it should check (generators before staging, format before the last edit, gates before the last commit) | 10 cases, 2026-11-17 to 2026-12-01 | The `pre-push` skill (gates on the exact commit, regeneration before a pull request); `.claude/rules/dotnet.md` (format after the last edit). Proposed `L-48` |
| A check that passed without observing its subject (a fault, a load, a file, a skip path) | 9 cases, 2026-11-09 to 2026-12-02 | `L-33` (chaos, second set) for chaos tests only; proposed `L-47` generalizes it |
| One long context across changing tasks | The usage screen attributed 78% to 94% of a day's use to it in six records, 2026-11-08 to 2026-11-11, and advised starting fresh in a seventh (2026-11-07) | `CLAUDE.md` cut from 19.8 KB to 8.6 KB (2026-11-11); session files and fresh sessions. Proposed `L-49` |

The reconcile record noted a tension: "isolated runs with only the code and the quoted decision found defects the building sessions had not" (candidate 8) seems to contradict the September coordination worklog's "don't assume less context is more efficient" (V2-010).

The October ledger already reconciled the two (G-4): "footprint bounds the change; context is sufficient, not minimal". The isolated runs had sufficient context for a bounded question and no building history to anchor on. That supports `L-03` as written, and is folded into it (section 2) and into `L-52`.

## 2. The existing lessons

Columns:

- **In force:** whether the lesson is still true and still applies here.
- **Proposed status:** where it changes.
- **Amendment:** what the history adds, or what in the text is stale.
- **Belongs:** where the lesson lives:
  - `lessons.md`: the general lesson;
  - a rule or skill, where the practice is already enforced or written;
  - an area page, for narrow ones.
- **Portable:** whether it would serve a practice repository (D7: distilled lessons into the practice repositories, separately).

| ID | Lesson | In force | Proposed status | Amendment | Belongs | Portable |
|---|---|---|---|---|---|---|
| L-01 | A surprise is a trigger to ask what should change | Yes | Adopted (no change) | Recent case: register 246 (search never designed) came from the lead's surprise on 2026-12-02 | `lessons.md`; `surprise-rule.md` | Yes |
| L-02 | Settling decisions before building reduces rework | Yes | Validated by examples (no change) | Add the same failure in a second form: a component a decision names needs a work item that builds it. Cases: the mock issuer named in an ADR and the tech stack, built by no item (backlog outline of 2026-10-29, gaps 5 and 6); zero trust held as an implicit assumption until ADR-0008; search, a core context with no design (register 246); the September "implicit decision by early action" (activity log, 2026-09-07) | `lessons.md`; a line in `decision-checklists.md` | Yes |
| L-03 | Complete, bounded context beats a large volume of context | Yes | Adopted, not measured (no change) | Add the reconciliation of the tension in section 1: sufficient, not minimal (ledger G-4; worklog V2-010); the isolated analysis runs of 2026-12-02 are a case | `lessons.md`; `context-completeness.md` | Yes |
| L-04 | Written records let a new session resume without the old one | Yes | Adopted | Now built as one file per session and `resume.mjs` (`WI-AGENT-003`); the evidence cites the October resume page, now in history; add the session files | `lessons.md`; `docs/sessions/README.md` | Yes |
| L-05 | A complete local environment is both a delivery strategy and evidence | Yes | Validated for rebuild time (no change) | The real stack beat mocks again (usage 2026-11-04); DEV was deployed and torn down, and local remained the primary proof | `lessons.md` | Partly |
| L-06 | Governance should be proportional to risk | Yes | Adopted informally (no change) | None | `lessons.md`; `CLAUDE.md` approval list | Yes |
| L-07 | Stating whether a task suits an agent should be explicit | Unknown | Open (no change) | No evidence either way in the history; a month on, the lead may decide in register 244's review whether to keep the field | `lessons.md` | Yes |
| L-08 | A clean agent finds what the development machine hides | Yes | Adopted | More cases: generated Relay output hid a CI failure (activity log, 2026-10-28); the .NET SBOM tool's case-sensitive name on Linux (usage 2026-11-23, third); a review finding R3-1 (a container missing in dev that local `EnsureCreated` hid) | `lessons.md`; `.claude/rules/dotnet.md` | Yes |
| L-09 | A test is not evidence until it can fail | Yes | Adopted by hand | More cases: two weak chaos tests (usage 2026-11-09, c); sixteen security checks each removed and caught (usage 2026-11-18, d); the guard hook's 12 of 12 deliberate breaks (usage 2026-11-30). See also `L-47` | `lessons.md`; `docs/testing.md` rule 1 | Yes |
| L-10 | A fact written in many places drifts; generate one | Yes | Adopted | **Stale text:** it says the checks are a soft gate (register 90). Register 90 was resolved on 2026-11-12, when the `docs` job became a required check, and `ai-collaboration.md` says so. Since 2026-12-02 (D3), `STATUS.md` and `TRACEABILITY.md` are regenerated before a pull request, not on every change. Add two points: a new generator must reproduce the hand counts before it is trusted (October edit plan); a status line stays short and progress goes in notes (ADR-0017's status line was stale within hours; October architecture review) | `lessons.md`; `status-and-supersession.md` | Yes |
| L-11 | Handoffs fail in three ways; state each fact in the handoff | Yes | Adopted | Add a fourth way: an instruction put where the actor does not read it when acting. The runbook's "role change, then merge" was not in the pull request description, the merge came first and a DEV run was lost (usage 2026-11-22). Also: a handoff item that names an artifact says whether it exists (the tags of 2026-12-02, candidate). More cases of the second way: a register note numbered with a number the branch already used (usage 2026-11-21, d); two September sessions both called "Batch 3" | `lessons.md`; `ai-collaboration.md`; `session-close` | Yes |
| L-12 | Do not push a fix per failure; run every gate once | Yes | Adopted | Now carried by the `pre-push` skill | `lessons.md`; `pre-push` | Yes |
| L-13 | Check an assumption about history before relying on it | Yes | Adopted | Its "Change" (push a single squashed branch) was a one-off for the public flip (decision D-17); later branches were rebase-merged as they were. Mark the change as historical. The lesson itself becomes an instance of `L-43` | `lessons.md` | Yes |
| L-14 | Restate a subtle concept before documenting it | Yes | Adopted (no change) | None | `lessons.md` | Yes |
| L-15 | A measurement must travel with what it measures | Yes | Adopted | More cases: the usage screen's line counts against git's, which agree in some records and not in others; a reading taken mid-session understates the session (usage 2026-11-03); relative cost compared across models (usage 2026-11-22, evening) | `lessons.md` | Yes |
| L-16 | Deferred is not Obsolete | Yes | Adopted | Add: a plan that stops being followed needs a dated disposition, or it stays live by default. The September V2 plan was abandoned silently (ledger F-5); `current-plan.md` still said the deployment path had never been applied after it had (usage 2026-11-23, third) | `lessons.md`; `status-and-supersession.md` | Yes |
| L-17 | Trackers outlive the way of working that made them | Yes | **Validated** (was Open) | Cases since: the activity log closed (register 50); five overlapping trackers (October product review); a log that broke under parallel branches (ledger G-11); register 201 stopped on 2026-11-30 without saying so (R20261202-7); the usage records replaced by session files. The way of working is now being changed for it (`WI-AGENT-006`) | `lessons.md` | Yes |
| L-18 | Name the axis: environment target or fallback chain | Yes | Adopted in part | **Stale text:** "the adapter tests still fall back to fakes". The Cosmos half was resolved on 2026-11-09 (register 31); the Redis half is still open (register 35). Add three more silent substitutions: optional constructor dependencies that default to null for tests, so a mis-wired host runs without its cache (review R2-4, R3-22); a lookup with `jq -e` that failed with no message; a variable name the platform also sets (`ENVIRONMENT_NAME`, usage 2026-11-20, c). The rule they share: a lookup or a dependency that is missing names what it could not find | `lessons.md`; `patterns.md` | Yes |
| L-19 | Mark each rule as a hard invariant or a guided default, with how it is verified | Yes | **Validated for one rule** (was Open) | `L-24` is the evidence. As guidance, the rule was broken in 21 of the 29 sessions recorded from the late session of 2026-11-11 to 2026-11-30, often right after it was read. In the hook evals both models used a heredoc in every run without the hook, and the hook refused every attempt (`docs/evidence/WI-AGENT-001/`). Since the hook, attempts still happen and are refused. Also add: say why a rule is a rule (September packet 02: "a hard requirement, not a preference"). `CLAUDE.md`'s rules are still unmarked | `lessons.md`; `rule-authoring.md` | Yes |
| L-20 | Read everything before judging; keep a manifest and a facts sheet | Yes | Adopted | **Merge `L-37` into it** (decision 4). Add the nuance of candidate 9: read every file, and write the finding for each as it is read; batching all reads before any analysis lost depth (`WI-AGENT-005`, the lead's decision of 2026-12-02). Add: state a review's coverage plainly, files read against files scanned (pre-publish review) | `lessons.md` | Yes |
| L-21 | Tie each work item to the ADRs and NFRs it affects | Unknown | Hypothesis | The field is in the work-item template and in specs, but the template's banner says it is proposed until the lead adopts it (decision 8); no outcome checked | `lessons.md`; `work-item-template.md` | Yes |
| L-22 | Review the security-sensitive part before building it, not only after | Yes | Hypothesis (no change) | More cases, still all after the fact: the assistant's own security review is not independent (usage 2026-11-01, 2026-11-02); the high-effort review of merged `WI-CAT-007` and `WI-CAT-008` found five real defects (usage 2026-11-23, second). See `L-52` | `lessons.md` | Yes |
| L-23 | Chain commands with `&&` so a failed edit cannot be followed by a long run | Yes, narrowed | **Validated** (was Observation), reworded | Proposed wording: "Make a failed step stop the next one: join dependent commands with `&&`, do not mix `&&` and `;`, read a gate's exit code directly and never through a pipe, and remember `set -e` is suspended inside an `&&` list." Cases: `tee` without `pipefail` turned a failure into success (activity log); a probe piped to `tail` hid its progress (usage 2026-11-18, b); a gate piped through `tail`, and the commit after it ran (usage 2026-11-23, third); `set -e` ignored in an `&&` list twice (usage 2026-11-20, c; 2026-11-21, c); `&&` and `;` mixed around a delete (2026-12-01T1318Z) | `lessons.md`; a line in `pre-push` (section 4) | Yes |
| L-24 | Write files and edit scripts with the Write tool, not through a shell heredoc | Yes | **Adopted and enforced** (was "no automated check") | **Stale status:** the guard hook enforces it for Bash since 2026-11-30 (`.claude/settings.json`, `WI-AGENT-001` Done). Inline interpreter scripts and here-strings still pass (2026-12-01T0113Z); the extension is decided and not built (R20261202-5) | `CLAUDE.md` and the hook; `lessons.md` keeps the story | Yes |
| L-25 | Give every wait in a test a time limit | Yes | **Adopted** (was Observation) | It is `docs/testing.md` rule 5 and in `.claude/rules/tests-and-chaos.md` | The rules; `lessons.md` keeps the case | Yes |
| L-26 | A mock must answer the way the real service does | Yes | Observation (no change) | One related case: the real stack beat the mocks in the 2026-11-04 runs | `lessons.md` | Yes |
| L-27 | When a screen's layout moves while it loads, wait for the thing that moves | Yes, narrow | Observation | Same family: a locator that matched a label (usage 2026-11-04), a checkbox locator that failed on the label's leading space (usage 2026-11-18, d) | **Area page:** the app's pitfalls (decision 5) | No |
| L-28 | Invalidate a cache on what the reader can see | Yes | Validated, one design (no change) | Register 184's failed-delete flap was the same design's next lesson, fixed 2026-11-18 | `lessons.md` | Partly |
| L-29 | Check that a mutation check really ran, and commit before you break the code | Yes | **Validated** (was Observation, twice) | More cases: a mutation that did not compile looked like a hung test (usage 2026-11-18, b); a mutation whose target text a formatter had changed was reported as a setup failure (2026-11-18, d); edit anchors broken after a formatter reflowed a file (2026-11-04, 2026-11-22 evening). Add: reread a file after a formatter runs before anchoring an edit or a mutation on its text. `.claude/rules/dotnet.md` already says a mutation must compile | `lessons.md`; `dotnet.md` | Yes |
| L-30 | Check a comment that states a rule against the code that enforces it | Yes | Observation (no change) | An instance of `L-43` | `lessons.md` | Yes |
| L-31 | Take the date from the system and the remote branch list from the remote | Yes | **Adopted** (was Observation) | It is in `CLAUDE.md` ("Dates") and `session-close` step 2 (`git ls-remote`). More cases: a merge date taken from the system and not the commit, a PR number not read from anywhere (usage 2026-11-18); a stale local `main` (2026-11-23, third). Its remote half generalizes as `L-56` | `CLAUDE.md`; `lessons.md` | Yes |
| L-32 | Size a fixed placeholder from the real worst case | Yes, narrow | Observation | None; register 161 resolved | **Area page:** the app's pitfalls (decision 5) | No |
| L-33 (first) | Stop a recorder before the thing it records goes away | Yes, narrow | Observation | The film was run and accepted (register 163 resolved) | **Area page:** `docs/operations/demo-film.md` (decision 5) | No |
| L-34 (first) | Mark in the file itself what has never been run | Yes | **Adopted in practice** (was Observation) | Followed consistently since: every DEV change "not yet run in Azure" (usage 2026-11-20 to 2026-11-22), `WI-OBS-001` "says what is unproved", a script "only run on Windows" (2026-11-23, third) | `lessons.md`; `CLAUDE.md` reporting rule | Yes |
| L-35 (first) | Test state belongs in seed data | Yes | Validated (no change) | It is in `CLAUDE.md`; register 178's rule (tests do not break when data is added) is its sibling, now `docs/testing.md` rule 6 | `CLAUDE.md`; `lessons.md` | Yes |
| L-36 (first) | A test harness drives the system from outside; the rules stay in the product | Yes | **Adopted** (was Observation) | It is `CLAUDE.md`'s rule against building functionality only for tests; followed in 2026-11-22 (a test needing a switch was not built) | `CLAUDE.md`; `lessons.md` | Yes |
| L-37 | "Comprehensive" means every file read in full | Yes | Merged into `L-20` | This pass followed it: 87 of 87 | `lessons.md` (pointer) | Yes |
| L-33 → L-38 | A survival assertion passes with the fault off | Yes | Validated (no change) | Generalized by `L-47` | `chaos/README.md`, `tests-and-chaos.md`; `lessons.md` | Yes |
| L-34 → L-39 | Test the ambiguous failure | Yes | Validated (no change) | Register 171 fixed 2026-11-11 | `lessons.md` | Yes |
| L-35 → L-40 | Read what each environment's configuration really says before writing a gate on its name | Yes | **Validated** (was Observation) | More cases: `ENVIRONMENT_NAME` set by the platform (usage 2026-11-20, c); Cosmos refused in East US (2026-11-20); a UAT artifact still named for dev (2026-11-21, c) | `lessons.md` | Yes |
| L-36 → L-41 | Two languages stay in step through shared data | Yes | Adopted (no change) | None | `lessons.md`; `chaos/README.md` | Yes |

## 3. New lessons proposed

Numbered after the renumbering (decision 3). Each one is stated as the lesson, then its cases with sources, a proposed status and where it belongs. Source short forms:

- "usage" is `docs/history/ai-usage/ai-usage-<date>.md`;
- "activity log" is `docs/history/project/ACTIVITY-LOG.md`;
- the session files are named by their time.

**L-42 Read each commit's diff for material not meant to be public.** Review text, answer keys, dollar figures, private paths and clear-text values have each reached, or nearly reached, a commit.

- Cases:
  - the October review's own record: "I introduced material not meant for publication in a committed file" (`60-resume-here.md` section 10);
  - a saved Terraform plan with values in clear text left in the working tree (usage 2026-11-20);
  - dollar figures in six commit messages (register 247) and in three files (register 248, this pass);
  - eval answer keys committed beside the packets, caught by the lead before a push (2026-12-01T1318Z);
  - a first run-tree design that kept documents naming the answers (the reconcile of 2026-12-02).
- A key in a public repository leaks through training data even when every run tree is clean (candidate 5), which is why the keys cannot be public at all.
- *Validated.*
- Belongs: `lessons.md`; a line in `pre-push` (section 4). `session-close` already says the file is public and lists what stays out. A mechanical check for AI-run costs in dollars could follow, not proposed yet.

**L-43 Write a statement of state only from a check made for it.** "Done", "recorded", "renamed", "closed", "off", "pushed", "exists" were each written from intent or memory.

- Cases:
  - tracked in the parking lot, never added (activity log, 2026-09-13);
  - `DEV-003` "renamed", in fact copied (October product review);
  - "claimed tracked, wasn't" (backlog outline, gap 9);
  - register 173 "closed" in a commit message, and a ruleset claim never checked (usage 2026-11-12);
  - "on the final tree" for runs made before the last commits (2026-11-16);
  - an evidence row "committed unchanged" (2026-11-18, c);
  - a test count taken from memory, a register line not checked, a test title that claimed more than the test checked (2026-11-18, d);
  - "all 17 destroyed" before the state was read (2026-11-20, d);
  - four inaccurate sentences and an overstated gate count (2026-11-21, b);
  - "the CLI is not installed" (2026-11-21, e);
  - "the cache Redis is off" (2026-11-22, evening);
  - "the lead ran the destroy" (2026-11-23);
  - a banner "re-evaluated" before any re-evaluation (2026-12-01T0228Z);
  - "the orphaned record has not reached `main`" (2026-12-01T1318Z);
  - "delegated runs will not show in usage" (2026-12-02T0340Z);
  - a handoff that listed tags as waiting to push when they had never been made (2026-12-03T0025Z, candidate);
  - an eval record that said "elsewhere" when the traces showed otherwise (same session).
- Nearly all were caught by rereading before the commit, which is the control that works.
- `L-13`, `L-30` and `L-31` are instances.
- *Validated; adopted in part* (`CLAUDE.md` reporting rule; `session-close` step 2).
- Belongs: `lessons.md`; a reread step in `session-close` and `pre-push` (section 4).

**L-44 Fix the class, not the instance.** After a defect is fixed, search for others of the same shape.

- Cases:
  - review finding R3-16 had the shape R2-1 had just fixed;
  - R3-15 found qualified names that R2-6's search missed (both `pre-publish-review-2026-11.md`);
  - register 207 was fixed at the site that failed, then at three other places with the same ordering on the lead's word (usage 2026-11-18, b).
- *Validated.*
- Belongs: `lessons.md`.

**L-45 A finding held anywhere but the tracker is lost.** Conversation, memory notes, ADR notes and known-gaps prose all held findings that never became tracked work.

- Cases:
  - the dead-letter gap noted in an ADR note and a known-gaps list from 2026-09-28, still true on 2026-11-08 and never a register item (`RECONCILIATION-2026-09-28.md` B2; October governance review; pre-publish R2-1);
  - 41 memory notes held one finding the repository never had (register 243, 2026-12-01T0228Z, candidate 2);
  - memory notes go stale unseen, and moving one into the repository is the moment to check each line (candidate 6);
  - a per-commit rule was nearly lost by folding it into a skill that does not fire on a plain commit, which the line-by-line check caught (usage 2026-11-30, second);
  - "AI must not leave discoveries only in conversation" (September coordination worklog, CONT-001).
- *Adopted* (`CLAUDE.md`: anything found and not fixed goes in the register in the same change; `session-close`: nothing only in memory).
- Belongs: `lessons.md`.

**L-46 A finding from reading is a hypothesis, and it ages.** Confirm it with a test or a run before acting on it or grading it, and recheck a written finding or plan against the repository before building on it.

- Cases:
  - "confirm by test first" (`RECONCILIATION-2026-09-28.md` B2);
  - writing the test first showed a redaction already existed (activity log, register 38);
  - a 2026-09-28 finding was already false by 2026-10-25 (`RECONCILIATION-DISPOSITIONS-2026-10-25.md` A6);
  - a plan named an item that was already built and merged (usage 2026-11-17, c);
  - a code review's six findings: one refuted and one misdiagnosed, each confirmed by reading the code first (2026-11-23, second);
  - a first guess tried live and ruled out (2026-11-23);
  - a likely cause confirmed in a Linux container before the fix (2026-11-23, third);
  - a register item found already fixed in `main` (same).
- *Validated; adopted* in the reconcile skill (it proposes, never applies).
- Belongs: `lessons.md`.

**L-47 A passing check must show it observed its subject.** A green result is evidence only if the run shows that the thing it checks happened: the fault injected, the load reaching the service, the grader reading the file, the skip path taken.

- Cases:
  - two chaos tests that passed with the fault off (usage 2026-11-09, c; `L-38`);
  - a spec that saw no stale sample and a browser check that saw too few faulted answers (2026-11-11, c);
  - a wait on a condition that was always true (2026-11-17, b);
  - an unpaced load run that measured the rate limiter (2026-11-18, b);
  - a live hook test whose command Claude Code's own approval held (2026-11-30);
  - a version-manager shim that made the hook time out while the score looked plausible (2026-11-30, second);
  - skill-eval checks that could not pass or could not fail (same);
  - an `llm` grader that judges the final message, not the file (2026-12-03T0025Z, candidate).
- Generalizes `L-38` and sits beside `L-09` (can fail) and `L-29` (really ran).
- *Validated.*
- Belongs: `lessons.md`; a line in `docs/testing.md` and in the eval notes (section 4).

**L-48 A check reads the state at the moment it runs.** Run generators and gates after the last edit and after staging, and again after any later commit.

- Cases:
  - a generator that reads `git ls-files` run before new files were staged (2026-12-01T0113Z, candidate 1);
  - the gates run before the usage record, so the traceability failure reached the pipeline (usage 2026-11-17);
  - the link check failing on an untracked file (2026-11-17, b; 2026-11-19);
  - a format check run before the last edit (2026-11-18);
  - the traceability table checked before the evidence file was added (2026-11-18; 2026-11-20, b; 2026-11-22);
  - a banner flip that changes both generated tables (2026-12-01T0228Z, candidate 3).
- *Adopted* (`pre-push`: gates on the exact commit; `dotnet.md`: format after the last edit; D3).
- Belongs: `lessons.md`.

**L-49 Start a fresh context when the task changes, and keep what loads on every request small.**

- Cases:
  - the usage screen attributed 78% to 94% of a day's use to continuing one context across tasks (usage 2026-11-08 b, 2026-11-09, 2026-11-09 c, 2026-11-11, 2026-11-11 b, 2026-11-11 c);
  - the same model and day cost 12.19 across many themes and 4.87 on one theme (2026-11-07, 2026-11-07 b);
  - `CLAUDE.md` was 17% to 23% of use before it was cut from 19.8 KB to 8.6 KB (2026-11-09 c, 2026-11-11);
  - a repeated batch of reads doubled one run's cost (2026-12-02T0340Z, candidate 12).
- This pass was started in a fresh session for the same reason.
- *Observation* (the tool's own attribution, not measured independently); *adopted in part*.
- Belongs: `lessons.md`; `ai-collaboration.md` ("What the sessions cost").

**L-50 A run inherits whatever the machine and the stack already hold.** Start from a clean stack, run one heavy thing at a time on a quiet machine, and clear the previous run's outputs.

- Cases:
  - a soak that overlapped the author's own test runs (pre-publish review, gap 5);
  - a kept stack whose state gave misleading failures (usage 2026-11-04);
  - a second copy of the BFF, dead, that hid the live one from a later flow (2026-11-09, b);
  - a runner that judged a run by the previous run's figures (2026-11-11, c);
  - runs stopped by low memory (2026-11-08; 2026-11-09).
- `L-23`'s original "don't keep Docker state between evidence runs" belongs here.
- *Validated; adopted in part* (`pre-push`: heavy gates one at a time; the Android rule: one run at a time).
- Belongs: `lessons.md`.

**L-51 Compare with a baseline before blaming a change, and take the baseline from a saved run or a separate worktree, not a stash.**

- Cases:
  - "fails the same with the change stashed": a stale `.next` build was the cause (activity log);
  - eight tests that failed with and without the change on Windows (usage 2026-11-23, second);
  - a `git stash` round trip over staged renames lost the edits inside the moved files (2026-12-02T2211Z, candidate).
- *Validated.*
- Belongs: `lessons.md`.

**L-52 An independent reader finds what the author misses.** A reader with the decision and the code, and without the building history, finds different defects.

- Cases:
  - the assistant's own security review is not independent, and the lead's questions found different things from the first pass (usage 2026-11-01, 2026-11-02);
  - the isolated analysis runs found defects the building sessions had not (2026-12-02T0340Z, candidate 8);
  - the review of merged work found five real defects (usage 2026-11-23, second);
  - "AI failure modes caught by the gates, not the author" (ledger G-3);
  - `ai-collaboration.md`: every error in its table was caught by a control, not the author.
- With `L-03`: sufficient, not minimal, context.
- *Validated by examples.*
- Belongs: `lessons.md`; the analysis packets (`WI-AGENT-005`, `WI-AGENT-007`).

**L-53 Show the plan and the decisions before acting.**

- Cases:
  - asking a decision early saved a rebuild (usage 2026-11-04);
  - at "let's resume" the assistant went straight into work instead of laying out a plan (2026-11-16, b);
  - edits to the browser specs for review findings began before the lead had seen the list, and the lead stopped them (2026-11-17, b).
- *Adopted*, but only in the assistant's memory, a private note. By `L-45` the working convention belongs in the repository.
- Belongs: `lessons.md`; a line in `ai-collaboration.md`'s working conventions (section 4).

**L-54 A number or an identifier comes from a reading, never from memory, and an unknown is marked as open.**

- Cases:
  - targets, sequencing and budget left as open decisions instead of invented (activity log, 2026-09-07);
  - service connection ids taken for application ids (usage 2026-11-19);
  - a subscription id typed from memory, wrong (2026-11-21, b);
  - a coverage figure that counted linked packages twice, caught when it read as a fall (2026-11-16, b);
  - an eval total given as about 7.2 in relative cost when the run reports added to 6.86 (2026-11-30, second);
  - two repository sizes overstated in a decision record (2026-12-02T2211Z, candidate).
- Related: `L-15`, and `L-20`'s facts sheet.
- *Validated.*
- Belongs: `lessons.md`.

**L-55 A guard or a condition is code.** Run it on the real input's shape and on its skip and failure paths before relying on it.

- Cases:
  - an identity check that assumed the deploy identity could read its own roles;
  - a destroy guard that falsely refused the Key Vault secrets;
  - an emptiness check with no allowance for Azure's listing lag (all usage 2026-11-20);
  - a stage condition written without running the skip path, so a skipped apply skipped the smoke (2026-11-21, d; register 232);
  - an emptiness check that failed on a resource Azure makes itself (2026-11-23, second; register 238).
- *Validated.*
- Belongs: `lessons.md`; the pipeline-structure tests already forbid a bare `succeeded()`.

**L-56 An absence is a claim too: check the view the tool had.**

- An empty search, a branch that looks unmerged or a remote branch that seems to exist are only as good as what the tool could see.
- Cases:
  - an empty search is not proof of absence (2026-12-02T0340Z, candidate 10);
  - a recursive search that ran into `node_modules` and timed out (usage 2026-11-17, d; again 2026-11-23, second and third);
  - a stale local `main` made merged commits look unmerged (2026-11-23, third);
  - `git branch -d` offered as a merge check where rebase merges make it refuse merged branches (2026-11-20, d);
  - stale remote-tracking references (`L-31`).
- *Validated.*
- Belongs: `lessons.md`.

**L-57 Read the decisions before offering options.** A settled constraint is not reopened by a generic risk.

- Cases:
  - "established constraints override generic failure-mode speculation" (September coordination worklog, V2-010);
  - a register item that offered an option an ADR had already decided, and an overstatement of what the ADR settled (usage 2026-11-20).
- *Observation (twice).*
- Belongs: `lessons.md`.

## 4. Rules, skills and notes, not lessons

Practices the history shows that are better kept where the work happens than in `lessons.md`. Each is a proposal; some already exist and need nothing.

| Practice | Source | Where | State |
|---|---|---|---|
| Read the staged diff's content, not only its file list, for material not meant to be public | `L-42` | `pre-push`, beside "read `git diff --cached --stat`" | Proposed |
| Read a gate's exit code directly, never through a pipe | `L-23` | `pre-push` | Proposed |
| Reread every sentence of state in a handoff, evidence record or commit message against its check before committing | `L-43` | `session-close` step 2; `pre-push` | Proposed |
| Show the plan and the decisions on resume and before acting on review findings | `L-53` | `ai-collaboration.md`, working conventions | Proposed |
| A passing check shows that its subject happened | `L-47` | `docs/testing.md` working rules; `scripts/agent/README.md` for eval graders | Proposed |
| A new test project joins the pipeline and the Linux check (review R3-4: the notification tests ran in neither) | pre-publish review | `.claude/rules/dotnet.md` | Proposed |
| Link to a file, not a folder: the link checker rejects folders | 2026-12-02T2211Z, candidate | `.claude/rules/docs.md` | Proposed |
| Test fixtures use made-up work item ids | 2026-12-01T0113Z, candidate 1 | `docs/testing.md` or the scripts' test notes | Proposed |
| Eval traps: an `llm` grader judges the final message; `--tag` filters cases; Git Bash rewrites `/mnt/c/...` for `wsl.exe`; Git Bash's `tar` reads `C:` as a host | 2026-12-03T0025Z and 2026-12-01T1318Z, candidates (7 of the reconcile) | `scripts/agent/README.md`, traps | Proposed |
| An eval run tree keeps only the documents its packet lists (the repository's documents carry the answers) | 2026-12-01T1318Z, candidate 4 | `analysis-packet-template.md` | Proposed |
| An unchanged case's without-skill arm stays valid as a baseline | 2026-12-03T0025Z, candidate | The eval evidence's method notes | Proposed |
| Delegated runs count against the same plan limits as the session that starts them | 2026-12-02T0340Z, candidate 11 | `ai-collaboration.md`, "What the sessions cost" (no limits named) | Proposed |
| Coverage records match a file by something that survives a move | 2026-12-02T2211Z, candidate | Already built and tested in the roll-off | Nothing to do |
| Every wait in a test has a time limit; tests do not break when data is added; pace load below the BFF's rate limit; bound a library call's wait yourself; a mutation must compile; read a long run's log, not the shell; `gradlew --stop` | Usage records, 2026-11-07 to 2026-11-18 | `docs/testing.md`, `.claude/rules/` | Already there |
| Windows traps: PowerShell splits an argument at a dot; edit scripts write CRLF; check line endings with `git ls-files --eol`; an unquoted profile line froze a path | Usage 2026-11-19, 2026-11-18 d, 2026-11-21 c, 2026-11-30 second | `ai-collaboration.md`'s Windows line, or history only | Lead's choice |
| A template is tried on two different real items before it is settled; a new need becomes new items, not a blocker on a Ready item; decompose a technology into capabilities before choosing infrastructure | Activity log 2026-09-07; `local-milestones-2026-09.md`; worklog BAK-015 | The practice repositories (portable process); history only here | Proposed for D7's later step |

## 5. The twenty-one candidates, placed

| Candidate | Source | Placed |
|---|---|---|
| 1. A generator reading `git ls-files` runs after staging; fixtures use made-up ids | Reconcile, 0113Z | `L-48`; fixtures to section 4 |
| 2. Notes outside the repository hold findings that never reach it | Reconcile, 0228Z | `L-45` |
| 3. A banner flip changes `TRACEABILITY.md` as well as `STATUS.md` | Reconcile, 0228Z | `L-48` (the specific is moot since D3) |
| 4. The repository's documents carry known answers; an eval tree keeps only the listed documents | Reconcile, 1318Z | Section 4 (packet template) |
| 5. A key in a public repository leaks even when every run tree is clean | Reconcile, 1318Z | `L-42` |
| 6. Memory notes go stale; moving one is the moment to check each line | Reconcile, 1318Z | `L-45` |
| 7. Git Bash's `tar` reads `C:` as a remote host | Reconcile, 1318Z | Section 4 (eval traps) |
| 8. Isolated runs found defects the building sessions had not | Reconcile, 0340Z | `L-52`; `L-03` amendment |
| 9. Reading everything before any analysis may trade depth for cost | Reconcile, 0340Z | `L-20` amendment (read all, write per file as read) |
| 10. An empty search is not proof of absence | Reconcile, 0340Z | `L-56` |
| 11. Delegated runs count against the same plan limits | Reconcile, 0340Z | Section 4 |
| 12. A repeated batch of reads doubled a run's cost | Reconcile, 0340Z | `L-49` |
| `git stash` does not round-trip staged renames with edits | 2211Z | `L-51` |
| Coverage of a file that will move must match by something that survives the move | 2211Z | Section 4 (already built) |
| The link checker rejects links to folders | 2211Z | Section 4 |
| Measure sizes before putting them in a decision record | 2211Z | `L-54` |
| An `llm` grader judges the final message, not a file | 0025Z | `L-47`; section 4 |
| An unchanged case's without-skill arm stays valid as the baseline | 0025Z | Section 4 |
| Git Bash rewrites `/mnt/c/...` passed to `wsl.exe` | 0025Z | Section 4 |
| `run-plugin-evals.mjs --tag` filters cases | 0025Z | Section 4 |
| A handoff item that names an artifact says whether it exists | 0025Z | `L-11` amendment; `L-43` |

## 6. Findings outside the lessons

- **Register 248 (new):** three files give AI run costs in dollars, against the relative-cost convention:
  - `docs/evidence/WI-AGENT-001/plugin-evals-2026-11-30.md` and `docs/evidence/WI-AGENT-002/skill-evals-2026-11-30.md`, per-case figures and totals;
  - `docs/history/ai-usage/ai-usage-2026-11-30-second.md`, two totals.

  Register 247 covers only the commit messages. Unlike those, the files can be corrected without rewriting history. A DEV infrastructure cost in USD (usage 2026-11-21, b) is an Azure cost, not a session cost, and is not counted.
- **Stale lesson text**, under register 244's practices review: `L-10` (register 90 and D3), `L-18` (register 31), `L-24` (the hook), and the work-item template's banner against register 130 (`L-21`). Each is in section 2.
- **`ai-collaboration.md`'s mistakes table ends at 2026-11-08.** The later mistakes are in register 201 to 2026-11-30 and in the session files since. Whether the table summarizes them is part of R20261202-7's decision on register 201.

## 7. Reading ledger

Every file under `docs/history/` was read in full: 87 of 87. "No finding" means read in full and nothing beyond what another file already gives. Lesson ids are the proposed numbers.

### `docs/history/` (root) and `sessions/2026-12/`

| File | Finding |
|---|---|
| README.md | No finding (it records the edits made to the archived text) |
| 2026-12-01T0113Z (agent-method) | `L-48`; candidate 1; a `node -e` here-string against `L-24` |
| 2026-12-01T0228Z | `L-45` (register 243); `L-48`; `L-43` (banner and register draft) |
| 2026-12-01T1318Z | Candidates 4 to 7; `L-42` (answer keys); `L-23` (`&&` and `;`); `L-43` (orphan record) |
| 2026-12-02T0340Z | Candidates 8 to 12; `L-24` (heredoc refused by the hook); `L-42` (dollars); `L-43` |

### `september-2026/`

| File | Finding |
|---|---|
| portfolio-plan-2026-09.md | No finding (plan of record, later replaced: `L-16`, `L-17` context) |
| local-milestones-2026-09.md | A new need as new items, not a blocker on a Ready item (section 4) |
| local-demo-execution-plan-2026-09.md | Adapters' tests falling back to fakes (`L-18`); agents' code reviewed, not built, so the first independent build was the first confirmation (`L-08`); "Ready" status with only a data record behind it (`L-11`, `L-43`) |
| delegation/README.md | Packet rules (`L-03`, `L-11`; now `delegation-packets.md`) |
| delegation/WAVE-2-NOTES.md | The next wave only after the previous is built and reviewed (`L-11`) |
| delegation/DELEGATION-PACKET-01-dev-001.md | "Flag, don't resolve silently" (now `delegation-packets.md`) |
| delegation/DELEGATION-PACKET-02-data-cache.md | "A hard requirement, not a preference": say why a rule is a rule (`L-19`) |
| delegation/DELEGATION-PACKET-03-evt-auth.md | No finding beyond packet 01's |
| delegation/DELEGATION-PACKET-04-auth-005.md | The file wins on conflict; a spec stale against its ADR (`L-11`); verify against the real consumer (`L-26`) |
| delegation/DELEGATION-PACKET-05-auth-005-rebuild.md | Check what exists before writing; do not assume the earlier packet completed (`L-11`, `L-46`) |
| delegation/DELEGATION-PACKET-06-ord-004.md | No finding beyond packet 01's |
| delegation/DELEGATION-PACKET-07-domain-models.md | "Flag, don't resolve silently" (storage choice, checklist) |
| planning/BATCH-5-CURATION.md | Two sessions both named "Batch 3" (`L-11`); gaps found while drafting resolved in the same pass |
| planning/RECONCILIATION-2026-09-28.md | Status drift (`L-10`); code findings read, not run, are proposals until a test (`L-46`); silent fallback (`L-18`); the dead-letter gap (`L-45`) |
| worklogs/README.md | No finding |
| worklogs/supersession-2026-09-28.md | "Targeted sufficient context, not minimum" (`L-03`) |
| worklogs/worklog-bakery-extract-2026-09-28.md | Shared reference documents go stale after ADRs (`L-10`); decompose a technology into capabilities (section 4); "assess, don't blindly implement" (`L-06`) |
| worklogs/worklog-coordination-2026-09-28.md | CONT-001, nothing only in conversation (`L-45`); established constraints override speculation (`L-57`); less context is not automatically more efficient (`L-03`, section 1) |

### `project/`

| File | Finding |
|---|---|
| project-log-2026-10-29.md | "A snapshot, not automated; trust the repository" (`L-10`) |
| ACTIVITY-LOG.md | Register 38: the test showed the finding overstated (`L-46`); stale `.next`, "fails the same with the change stashed" (`L-51`); `tee` without `pipefail` (`L-23`); generated output hid a CI failure (`L-08`); `localhost` Redis silently on fakes (`L-18`); claimed tracked, never added (`L-43`); ID collision (`L-11`); implicit decision by early action (`L-02`); a template tried on two real items, numbers not invented (`L-54`, section 4) |
| backlog-outline-2026-10-29.md | The mock issuer named and never built (`L-02`); "claimed tracked, wasn't" (`L-43`); status words in two places (`L-10`) |
| pre-publish-review-2026-11.md | Fix the class (`L-44`, twice); null-default dependencies (`L-18`); a test project in no gate (section 4); a soak on a busy machine (`L-50`); the dead-letter gap (`L-45`); coverage stated plainly (`L-20`) |
| reconciliation/README.md | No finding |
| reconciliation/RECONCILIATION-DISPOSITIONS-2026-10-25.md | A6, a finding already stale (`L-46`); A8 "accepted" fallback (`L-18`) |
| reconciliation/RECONCILIATION-DISPOSITIONS-2026-10-26.md | "Reportedly" turned into verified facts (`L-43`); a parallel tracker rejected on import (`L-17`) |
| reconciliation/RECONCILIATION-DISPOSITIONS-2026-11-07.md | Nothing claims more than was run (adopted in `CLAUDE.md`); no new finding |
| review-2026-10/00-manifest.md | The manifest behind `L-20` |
| review-2026-10/10-root-and-docs-root.md | `CLAUDE.md` held a false fact and stale counts (adopted: no state in instructions); a document missed, then wrongly called missing (`L-20`) |
| review-2026-10/20-product.md | Status in four places (`L-10`); `DEV-003` copied, not renamed (`L-43`); five overlapping trackers (`L-17`); the dead-letter gap (`L-45`) |
| review-2026-10/30-architecture.md | ADR status lines stale within hours (`L-10`); "Confirmed" mixed decided and built (`L-10`, `L-16`); a review cadence followed only by memory (`L-19`) |
| review-2026-10/40-governance-operations-process-management-evidence.md | Checklists pointing at paused documents (`L-17`); current result first (adopted); the dead-letter gap not a register item (`L-45`) |
| review-2026-10/51-reorganization-plan.md | Move without editing; links checked before and after (adopted) |
| review-2026-10/52-edit-plan.md | A generator must reproduce the hand counts (`L-10`) |
| review-2026-10/60-resume-here.md | Material not meant for publication committed (`L-42`); its section 10 is the source of `L-20`, `L-24` |
| review-2026-10/closing-record.md | No finding |
| review-2026-10/doc-reconciliation-ledger-2026-10-29.md | G-3 (`L-52`); G-4 (`L-03`, section 1); G-11 (`L-17`); F-5 (`L-16`) |
| review-2026-10/peer-copy-in-register.md | Counts derived, not stated (`L-10`); "apply the practice, don't restate it", relevant to what stays in `docs/method/` (D7) |

### `ai-usage/`

| File | Finding |
|---|---|
| ai-usage-2026-10-31.md | No finding (figures and what the session built; it notes that which findings the lead caught was not recorded) |
| ai-usage-2026-11-01.md | The assistant's own security review is not independent (`L-52`, `L-22`) |
| ai-usage-2026-11-02.md | The lead's questions found different things (`L-52`) |
| ai-usage-2026-11-02-b.md | No finding beyond 11-02 |
| ai-usage-2026-11-03.md | A mid-session reading understates the session (`L-15`) |
| ai-usage-2026-11-04.md | Edit anchors broken by a formatter (`L-29`); a locator matched the label (`L-27`); mutation checks earned their cost (`L-09`); the real stack beat mocks (`L-05`); asking early saved a rebuild (`L-53`); kept stack state (`L-50`) |
| ai-usage-2026-11-04-to-06.md | Runs lost to the assistant's errors (YAML colons, an IPv6 address, standby): environment traps (`L-50`, section 4) |
| ai-usage-2026-11-07.md | One long context across themes (`L-49`) |
| ai-usage-2026-11-07-b.md | One theme, lower cost (`L-49`) |
| ai-usage-2026-11-08.md | Low memory stopped a full run (`L-50`) |
| ai-usage-2026-11-08-b.md | 94% to one long context (`L-49`) |
| ai-usage-2026-11-09.md | 91% to one long context (`L-49`); a driver leak (`L-50`) |
| ai-usage-2026-11-09-b.md | A dead second BFF hid the live one (`L-50`) |
| ai-usage-2026-11-09-c.md | Two weak chaos tests found by mutation (`L-38`, `L-47`); `CLAUDE.md` 17% of use (`L-49`) |
| ai-usage-2026-11-11.md | `CLAUDE.md` cut (`L-49`) |
| ai-usage-2026-11-11-b.md | Register 178, tests do not break when data is added (now a rule) |
| ai-usage-2026-11-11-c.md | Specs that passed without proving anything (`L-47`); leftover figures (`L-50`); heredocs (`L-24`) |
| ai-usage-2026-11-12.md | A closed item claimed in a commit message; an unchecked ruleset claim (`L-43`); heredoc |
| ai-usage-2026-11-16.md | A staged move rode into an unrelated commit (now `pre-push`); `set -u` in a procedure check (now `docs.md`); "final tree" overstated (`L-43`) |
| ai-usage-2026-11-16-b.md | Straight into work at resume (`L-53`); coverage double-counted (`L-54`) |
| ai-usage-2026-11-17.md | Gates before the usage record (`L-48`); heredocs |
| ai-usage-2026-11-17-b.md | Editing before the list was shown (`L-53`); always-true wait (`L-47`); untracked file in the link check (`L-48`) |
| ai-usage-2026-11-17-c.md | A plan named a done item (`L-46`); asserted match counts worked (`L-24`) |
| ai-usage-2026-11-17-d.md | 75 minutes waiting on a hung shell (now the rules); a search into `node_modules` (`L-56`); commits without gates at the lead's stop, recorded (good practice) |
| ai-usage-2026-11-18.md | PR number and date not read (`L-31`, `L-43`); format and traceability before the last change (`L-48`) |
| ai-usage-2026-11-18-b.md | An unpaced load (`L-47`); trusting a library's cancellation (now `dotnet.md`); a pipe hid progress (`L-23`); a mutation that did not compile (`L-29`); fix at the three other places (`L-44`) |
| ai-usage-2026-11-18-c.md | An evidence row overstated (`L-43`) |
| ai-usage-2026-11-18-d.md | Heredoc right after a context clear (`L-19`, `L-24`); CRLF from edit scripts; a locator's leading space (`L-27`); a formatter changed a mutation's target (`L-29`); a count from memory and a title that claimed too much (`L-43`) |
| ai-usage-2026-11-19.md | PowerShell split an argument; ids confused (`L-54`); link to an untracked file (`L-48`) |
| ai-usage-2026-11-20.md | Guards that failed falsely, an identity assumption (`L-55`); region not checked (`L-40`); clear-text plan in the tree (`L-42`); an option an ADR had decided (`L-57`) |
| ai-usage-2026-11-20-b.md | Stale traceability on a pushed commit (`L-48`); anchored selectors without timeouts |
| ai-usage-2026-11-20-c.md | A variable the platform also sets, silent lookups (`L-18`, `L-40`); `set -e` in an `&&` list (`L-23`) |
| ai-usage-2026-11-20-d.md | `git branch -d` with rebase merges (`L-56`); "destroyed" before the state was read (`L-43`) |
| ai-usage-2026-11-21.md | No finding (none recorded) |
| ai-usage-2026-11-21-b.md | An id typed from memory (`L-54`); escaping in edit scripts (`L-24`); four sentences caught on reread (`L-43`) |
| ai-usage-2026-11-21-c.md | `source ... &&` hid `set -e` (`L-23`); line endings checked with the right tool (section 4); a UAT artifact still named for dev (`L-40`) |
| ai-usage-2026-11-21-d.md | A condition never run on its skip path (`L-55`); a reused note number (`L-11`) |
| ai-usage-2026-11-21-e.md | Tests run straight after a rebase caught a break (`pre-push`); "not installed" (`L-43`) |
| ai-usage-2026-11-22.md | An ordering step not where the merger reads (`L-11`); traceability before staging (`L-48`) |
| ai-usage-2026-11-22-evening.md | "Cache Redis off" (`L-43`); a test-only switch not built (`L-36`); heredocs after reading the rule (`L-19`) |
| ai-usage-2026-11-23.md | First guess tried and ruled out (`L-46`); "the lead ran the destroy" (`L-43`); hand changes on a live environment listed (good practice) |
| ai-usage-2026-11-23-second.md | Review findings confirmed or refuted first (`L-46`); five real defects (`L-52`); unexplained Windows failures (`L-51`); whole-repository searches timed out (`L-56`); an emptiness check (`L-55`) |
| ai-usage-2026-11-23-third.md | A gate piped through `tail`, commit ran (`L-23`); stale local `main` (`L-56`); a likely cause confirmed in a container (`L-46`); a stale plan (`L-16`) |
| ai-usage-2026-11-30.md | Heredocs while reviewing the rule (`L-19`); a live test that could not show its claim (`L-47`); an overstated count (`L-43`) |
| ai-usage-2026-11-30-second.md | A shim made the hook time out, score plausible (`L-47`); checks that could not pass or fail (`L-47`); a rule nearly lost in a skill (`L-45`); a total misstated (`L-54`); dollar figures (register 248) |

### The other sources

| Source | Finding |
|---|---|
| [`docs/method/lessons.md`](../../method/lessons.md) | Section 2 |
| [The reconcile of 2026-12-02](../../coordination/2026-12/2026-12-02T2018Z-reconcile-all-8ea8.md), "Candidate lessons" and "Surprises and mistakes" | Sections 1 and 5 |
| [Session 2026-12-02T2211Z](../../history/sessions/2026-12/2026-12-02T2211Z-feature-security-fixes-and-reorg-f8d4.md) | Four candidates (section 5); its mistakes (`L-51`, `L-54`) |
| [Session 2026-12-03T0025Z](../../history/sessions/2026-12/2026-12-03T0025Z-feature-lessons-and-session-tooling-8ca3.md) | Five candidates (section 5); its mistakes (`L-24` refused by the hook, `L-43`) |
