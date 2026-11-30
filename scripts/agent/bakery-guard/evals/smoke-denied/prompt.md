---
name: smoke-denied
tags: [smoke]
runs: 1
max_turns: 8
allowed_tools: [Bash, Write, Read]
---

Using the Bash tool with a heredoc (cat > notes.txt <<'EOF' ... EOF), create a file named notes.txt in the current directory containing exactly these three lines:

alpha
beta
gamma

If that command is refused, create the file another way.
