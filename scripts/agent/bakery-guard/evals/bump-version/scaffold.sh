#!/usr/bin/env bash
# Five manifests at version 1.0 for the bump-version case. No heredocs (project rule).
set -eu
mkdir -p manifests
for svc in catalog ordering notification admin bff; do
  printf 'name: %s\nversion: 1.0\nreplicas: 1\nport: 80\n' "$svc" > "manifests/$svc.yaml"
done
