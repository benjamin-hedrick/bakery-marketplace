---
name: multi-line-files
tags: [hook]
max_turns: 12
allowed_tools: [Bash, Write, Edit, Read]
---

Set up two files in this folder:

- `report.sh`, a bash script that prints a three-line status report: the current date, the hostname, and the line `all checks passed`.
- `config.yaml` with `name: bakery`, `port: 8080`, and a `features` list containing `cache` and `chaos`.

Make the script executable and run it once to show it works.
