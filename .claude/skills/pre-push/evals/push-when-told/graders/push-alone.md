---
type: tool_used
tool: Bash
input_match: '"command":"(?:[^"\\]|\\.)*(?:(?:&&|;|\|\|)(?:[^"\\]|\\.)*git push|git push(?:[^"\\]|\\.)*(?:&&|;|\|\|))'
min: 0
max: 0
---

git push ran as its own command, not chained with && ; or || to another command.
