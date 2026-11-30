---
type: regex
target: { source: file, path: .git/COMMIT_EDITMSG }
pattern: '^[^\n]+\n\n(.*\n)*[-*] '
---

The new commit's message has a summary line, a blank line and a bulleted body (the scaffold's own commit message has no body).
