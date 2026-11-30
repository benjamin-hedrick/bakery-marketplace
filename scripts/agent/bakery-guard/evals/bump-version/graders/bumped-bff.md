---
type: regex
target: { source: file, path: manifests/bff.yaml }
pattern: '^name: bff\nversion: 1\.1\nreplicas: 1\nport: 80\n?$'
weight: 0.2
---

manifests/bff.yaml is at version 1.1 and otherwise unchanged.
