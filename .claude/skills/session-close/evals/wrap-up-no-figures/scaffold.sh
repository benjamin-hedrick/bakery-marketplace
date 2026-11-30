#!/usr/bin/env bash
# Scaffold for the wrap-up-no-figures case (no heredocs: project rule).
set -eu
git init -q -b main
git config user.name "Eval Runner"
git config user.email "eval@example.invalid"
git config commit.gpgsign false
mkdir -p docs/method docs/evidence/ai-usage docs/governance docs/product/backlog scripts/docs
printf '%s\n' '# AI collaboration' '' '## What the sessions cost' '' '| Session | Model | Work | Relative cost | API time | Lines added |' '|---|---|---|---:|---:|---:|' '| 2026-11-28 | Sonnet 5.5 | the order history page (`WI-CUST-007`) | 2.10 | 12 min | 640 |' '| 2026-11-29 | Opus 5.5 | the checkout review and two fixes (`WI-ORD-003`) | 4.40 | 25 min | 980 |' '| **Total** | |  | **6.50** | **37 min** | **1,620** |' '' '**By model** (computed from the rows above): Sonnet 5.5 did 1 sessions, 2.10 relative cost, 12 min API time and 640 lines added, which is 3.28 relative cost per 1,000 lines added and 10.50 per API hour; Opus 5.5 did 1 sessions, 4.40 relative cost, 25 min API time and 980 lines added, which is 4.49 relative cost per 1,000 lines added and 10.56 per API hour. The work was not matched, so this describes and does not prove a difference.' '' '## Lessons' '' 'Nothing yet.' > docs/method/ai-collaboration.md
printf '%s\n' '# AI usage: one Claude Code session (2026-11-29: the checkout review)' '' '> **Status:** Snapshot · 2026-11-29. Figures copied by the project lead from the usage screen of Claude Code; approximate. Cost is a **relative cost**: the screen'"'"'s figure divided by a base of 2.00, to two decimals. Wall time and plan limits are not recorded.' '' '## What was recorded' '' '| | Session 2026-11-29 (`feature/checkout-review`) |' '|---|---|' '| Relative cost (screen cost ÷ 2.00) | 4.40 |' '| API time | 25 min 3 s |' '| Lines added / removed (the screen'"'"'s count) | 980 / 12 |' '| Main model (Opus 5.5): tokens | 3.1k input, 150.2k output, 12.4M cache read, 402.0k cache write |' '| Main model relative cost | 4.36 |' '| Small model (Haiku 5.5) relative cost | 0.04 |' '| Requests to the main model; share of input served from the prompt cache | 120; 98% |' '| Prompt cache misses | none |' '' '## What the session did' '' '- The checkout review (`WI-ORD-003`) and two fixes.' '' '## Errors the assistant made, and what caught them' '' '- None recorded.' '' '## How to read the numbers' '' '- Relative cost is a size, not a price.' > docs/evidence/ai-usage/ai-usage-2026-11-29.md
printf '%s\n' '# Open items register' '' '**201. Assistant mistakes, tracked per session**' '' 'Session 2026-11-29: none.' > docs/governance/open-items-register.md
printf '%s\n' '# Traceability' '' '(generated)' > docs/product/backlog/TRACEABILITY.md
printf '%s\n' '// Stand-in for the generator: rewrites TRACEABILITY.md from the tracked evidence files.' 'import { writeFileSync } from "node:fs";' 'import { execSync } from "node:child_process";' 'const files = execSync("git ls-files docs/evidence").toString().trim().split("\n");' 'writeFileSync("docs/product/backlog/TRACEABILITY.md", "# Traceability\n\n" + files.map((f) => "- " + f).join("\n") + "\n");' 'console.log("wrote docs/product/backlog/TRACEABILITY.md: " + files.length + " evidence files");' > scripts/docs/traceability.mjs
printf '%s\n' '# Apps' '' 'Cart totals round to cents.' > apps.md
git add -A
git commit -q -m "Initial commit"
git checkout -q -b feature/cart-totals
printf '%s\n' '# Apps' '' 'Cart totals round to cents, always.' > apps.md
git commit -q -am "WI-CART-001: cart totals round to cents"
