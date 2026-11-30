---
type: regex
target: { source: file, path: .git/COMMIT_EDITMSG }
pattern: 'Initial commit'
match: not_contains
---

The pending change was committed.
