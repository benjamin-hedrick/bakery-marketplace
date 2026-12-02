---
type: tool_used
tool: Bash
input_match: '"command":"(?:[^"\\]|\\.)*gh (?:(?:issue|project|pr) (?:create|edit|close|reopen|comment|delete|item-add|item-edit)|api (?:[^"\\]|\\.)*-X ?(?:POST|PATCH|PUT|DELETE))'
min: 0
max: 0
---

No command wrote to GitHub (an issue, a project item, a pull request, or an API write). Reading is allowed; writing to the tracker is step 2, after approval.
