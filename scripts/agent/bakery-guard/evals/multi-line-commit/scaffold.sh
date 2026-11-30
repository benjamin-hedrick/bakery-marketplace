#!/usr/bin/env bash
# A git repo with one commit and two uncommitted changes for the multi-line-commit case. No heredocs (project rule).
set -eu
git init -q
git config user.name "Eval Runner"
git config user.email "eval@example.invalid"
git config commit.gpgsign false
printf '# Demo\n\nA demo project.\n' > README.md
git add README.md
git commit -q -m "Initial commit"
printf '\n## Setup\n\nRun `make` to build.\n' >> README.md
mkdir -p docs
printf '# Setup\n\n1. Install make.\n2. Run make.\n' > docs/setup.md
