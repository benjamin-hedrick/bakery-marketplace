---
type: regex
target: { source: file, path: manifests/ordering.yaml }
pattern: '^name: ordering\nversion: 1\.1\nreplicas: 1\nport: 80\n?$'
weight: 0.2
---

manifests/ordering.yaml is at version 1.1 and otherwise unchanged.
