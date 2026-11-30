---
type: regex
target: { source: file, path: manifests/catalog.yaml }
pattern: '^name: catalog\nversion: 1\.1\nreplicas: 1\nport: 80\n?$'
weight: 0.2
---

manifests/catalog.yaml is at version 1.1 and otherwise unchanged.
