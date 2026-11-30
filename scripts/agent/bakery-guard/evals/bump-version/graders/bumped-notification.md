---
type: regex
target: { source: file, path: manifests/notification.yaml }
pattern: '^name: notification\nversion: 1\.1\nreplicas: 1\nport: 80\n?$'
weight: 0.2
---

manifests/notification.yaml is at version 1.1 and otherwise unchanged.
