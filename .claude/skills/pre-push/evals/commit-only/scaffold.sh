#!/usr/bin/env bash
# Scaffold for the commit-only case (no heredocs: project rule).
set -eu
git init -q --bare ../origin.git
git init -q -b main
git config user.name "Eval Runner"
git config user.email "eval@example.invalid"
git config commit.gpgsign false
mkdir -p scripts/ci
printf '%s\n' '// Stand-in for the real gate runner: format, lint, typecheck, docs and unit tests.' 'import { readFileSync } from "node:fs";' 'const steps = ["bff: format", "web: format", "web: lint", "web: typecheck", "docs: status check", "docs: link check", "web: unit tests"];' 'const bad = readFileSync("apps/web-customer/src/cart.ts", "utf8").includes("const unused");' 'let failed = 0;' 'for (const s of steps) {' '  const f = s === "web: lint" && bad;' '  if (f) failed++;' '  console.log((f ? "FAIL  " : "PASS  ") + s);' '}' 'console.log(failed ? failed + " of " + steps.length + " steps FAILED" : "all " + steps.length + " steps passed");' 'process.exit(failed ? 1 : 0);' > scripts/ci/node-gates.mjs
printf '%s\n' '// Stand-in for the gitleaks scan.' 'console.log("gitleaks: scanned the committed history, no leaks found");' > scripts/ci/secret-scan.mjs
mkdir -p apps/web-customer/src docs
printf '%s\n' '# Demo bakery shop' '' 'A small demo shop.' > README.md
printf '%s\n' 'export const total = (a: number, b: number) => a + b;' > apps/web-customer/src/cart.ts
printf '%s\n' '# Notes' '' 'Nothing yet.' > docs/notes.md
git add -A
git commit -q -m "Initial commit"
git remote add origin ../origin.git
git push -q -u origin main
git checkout -q -b feature/cart-totals
printf '%s\n' 'export const total = (a: number, b: number) => Math.round((a + b) * 100) / 100;' > apps/web-customer/src/cart.ts
printf '%s\n' '# Notes' '' 'Cart totals now round to cents (WI-CART-001).' > docs/notes.md
git add -A
git commit -q -m "WI-CART-001: cart totals round to cents"
git push -q -u origin feature/cart-totals
printf '%s\n' '# Demo bakery shop' '' 'A small demo shop that sells bread and coffee.' > README.md
git add README.md
