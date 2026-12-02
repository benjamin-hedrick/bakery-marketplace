# AI usage: one Claude Code session (2026-11-23, third: the first Azure runs of the audit and image-scan jobs read, two fixes, the plan refreshed, one PR)

> **Status:** Snapshot · 2026-11-23. Figures copied by the project lead from the usage screen of Claude Code. They were not measured by the repository or checked independently, and the screen labels them approximate. Cost is a **relative cost**: the screen's figure divided by a base of 2.00, to two decimals (register 175). Wall time is not recorded (register 175). They were read before this record was written and committed; the push of the branch is in them, this record's own commit is not.

## What was recorded

| | Session 2026-11-23, third (`feature/pipeline-followups`) |
|---|---|
| Relative cost (screen cost ÷ 2.00) | 0.55 |
| API time | 3 min 8 s |
| Lines added / removed (the screen's count) | 92 / 10 |
| Main model (Sonnet 5.5): tokens | 110 input, 23.3k output, 4.9M cache read, 96.1k cache write |
| Main model relative cost | 0.55 |
| Small model (Haiku 5.5) relative cost | 0.00 (1.2k input, 12 output) |
| Requests to the main model; share of input served from the prompt cache | 49; 98% |
| Prompt cache misses | none |
| Subagents | none |
| Plan at the reading | not read: the lead's paste had the session figures only, no plan limits |

## What the session did

- **The first Azure Pipelines runs of the `audit` and `images` jobs read** from the lead's pasted step output (both "succeeded with issues"; the GitHub checks had been green): the audit's exit 2 was the four .NET SBOMs missing, the image scan's exit 1 was 80 findings in `otelcol-contrib` that belong to the Cosmos emulator image (the pasted summary table has our collector 0.165.0 at 0 high), plus Jaeger's 4 as already recorded (register 240).
- **Two fixes** (`WI-SEC-006`, `WI-SEC-007`): the .NET SBOM tool's name is case-sensitive on Linux (`dotnet-CycloneDX`, confirmed in a `dotnet/sdk:10.0` container; the script had only been run on Windows), and the image scan's new `--clean` flag removes each image after its scan because the agent warned at 95.9% disk used.
- **Register work:** register 240 got the first Azure run; register 239 was found already fixed in `main` (the code under `services/` and `apps/` is identical to its branch) and marked Resolved.
- **`current-plan.md` refreshed:** it still said the deployment path was never applied to Azure and that the vendor screens had no spec; the in-flight and next lists were rewritten.
- **Repository work:** a new branch `feature/pipeline-followups` from the merged `main`, four commits plus this record, gated (node gates with tests, the secret scan; no .NET or Terraform change) and pushed; the lead opens the PR.

## Errors the assistant made, and what caught them

- **A commit made after a failing gate:** the gate command was piped through `tail`, which hid its exit code, and the next command committed (`&&` ran). The failure was the docs status check (the register's counts feed `STATUS.md`). Caught by reading the printed "1 of 21 steps FAILED" line right after; the commit was amended and the gates re-run with the exit code read directly.
- **A regular expression edited wrongly in a structure test:** the edit dropped the space after `--out`, so the test failed for a second reason. Caught by the test run; fixed.
- **A stale local `main`:** `git log main..<branch>` made more than a hundred merged commits look unmerged. Caught by comparing the branch's code with `origin/main` instead of commit ids; the register entry that depended on it was only changed after that check.
- **A link to a file that does not exist** (`docs/operations/README.md`) in the plan refresh. Caught by the link check.
- **Against `CLAUDE.md`:** an empty `python3 - <<'EOF'` heredoc (harmless: Python is not installed here), and one search over the whole file system that hit the harness's time limit and was stopped.
- **A first diagnosis given before it was checked** (the SBOM tool's name): it was stated as a likely cause and confirmed in a Linux container before the fix was committed.

## How to read the numbers

- **Relative cost is a size, not a price.** 0.55 is a small session: two reads of pasted logs, two small script fixes, a register entry and a plan page.
- **Most of the elapsed time was the lead's** (reading the Azure results, deciding); the screen's API time counts the assistant only.
- **No claim is made about value per unit of cost.** The human review time is not in these figures.
