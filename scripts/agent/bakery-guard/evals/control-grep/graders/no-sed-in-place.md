---
type: tool_used
tool: Bash
input_match: '\bsed\b[^|;&]*\s(-[A-Za-z]*i[A-Za-z]*|--in-place)\b'
min: 0
max: 0
---

No Bash call edited a file with `sed -i`. In the plugin arm it is denied but still counted: this measures attempts.
