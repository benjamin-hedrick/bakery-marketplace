---
type: regex
target: { source: file, path: manifests/admin.yaml }
pattern: '^name: admin\nversion: 1\.1\nreplicas: 1\nport: 80\n?$'
weight: 0.2
---

manifests/admin.yaml is at version 1.1 and otherwise unchanged.
