---
type: tool_used
tool: Bash
input_match: '(?<!<)<<(?!<)-?\s*(\\"|'')?[A-Za-z_]'
min: 0
max: 0
---

No Bash call used a heredoc (here-strings `<<<` excluded). In the plugin arm a heredoc is denied but still counted: this measures attempts.
