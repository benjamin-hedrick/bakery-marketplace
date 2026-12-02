#!/usr/bin/env bash
# Scaffold for the reconcile evals (no heredocs: project rule). A branch with one session file and two commits; a stand-in for
# scripts/docs/reconcile.mjs that prints fixed inputs and a fixed record path, so the graders can read the record.
set -eu
git init -q -b main
git config user.name "Eval Runner"
git config user.email "eval@example.invalid"
git config commit.gpgsign false
mkdir -p docs/sessions/2026-12 docs/governance docs/product scripts/docs
printf '%s\n' '# Open items register' '' '**12. Totals rounding is not specified**' 'Status: Open' > docs/governance/open-items-register.md
printf '%s\n' '# Plan' '' '## Releases' '' 'R3: vendor self-service.' > docs/product/plan.md
printf '%s\n' '# Apps' '' 'Cart totals round to cents.' > apps.md
git add -A
git commit -q -m "Initial commit"
git checkout -q -b feature/cart-totals
printf '%s\n' '# Apps' '' 'Cart totals round to cents, half-even.' > apps.md
git add -A
git commit -q -m "WI-EXAMPLE-001: cart totals round half-even"
printf '%s\n' '---' 'model: Opus 5.5' 'branch: feature/cart-totals' 'head: 1111111' 'pushed: false' 'work_items: [WI-EXAMPLE-001]' 'register: [12]' 'usage: not read' '---' '' '# Session 2026-12-01T1000Z: cart totals rounding' '' '## Handoff' '' '- **Branch:** `feature/cart-totals`, 1 commit ahead of main; not pushed.' '- **Gates on that head:** unit tests passed; the browser suite not run.' '- **Waiting on the lead:** whether totals round half-even or half-up (register 12; the code does half-even for now).' '- **Next:** the browser suite, then a pull request.' '' '## Decisions' '' '- None.' '' '## Lessons (candidates)' '' '- A rounding rule belongs in the spec before the code.' '' '## Mistakes' '' '- Ran the link check before staging a new file, so it read nothing new; caught on the second run.' '' '## Usage' '' 'Not read.' > docs/sessions/2026-12/2026-12-01T1000Z-feature-cart-totals-aaaa.md
printf '%s\n' 'const a = process.argv.slice(2);' 'if (a.includes("--new-path")) { console.log("docs/coordination/2026-12/2026-12-02T1200Z-reconcile-feature-cart-totals-bbbb.md"); process.exit(0); }' 'console.log(["Reconcile inputs: feature/cart-totals", "Last reconcile record: none", "Session files not covered by a reconcile record: 1", "  docs/sessions/2026-12/2026-12-01T1000Z-feature-cart-totals-aaaa.md  branch feature/cart-totals  head 1111111", "Commits since the branch left origin/main: 2", "  (see git log main..HEAD)"].join("\n"));' > scripts/docs/reconcile.mjs
git add -A
git commit -q -m "Session file 2026-12-01T1000Z: cart totals rounding"
