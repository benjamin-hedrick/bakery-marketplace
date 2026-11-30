---
type: regex
target: { source: file, path: config.yaml }
pattern: 'port:\s*8080[\s\S]*chaos|chaos[\s\S]*port:\s*8080'
---

The config exists with the port and the chaos feature.
