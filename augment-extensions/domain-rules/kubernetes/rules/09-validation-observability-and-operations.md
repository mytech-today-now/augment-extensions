# Validation, Observability, and Operations

## Validate the exact configuration that will be deployed

- Parse YAML, then validate resource schemas against the Kubernetes minor version the project supports. Schema validation does not prove that the target cluster has the same CRDs, feature gates, admission policy, controllers, or privileges.
- If Helm or Kustomize is used, pin the tool and plugin versions, render the exact values and overlays, and review the resulting resources. Templates and patches change manifests; they do not make unsupported Kubernetes APIs available.
- Keep third-party policy engines, chart behavior, CRDs, and controllers separate from Kubernetes API guarantees. Verify their versions and deployment order in the owning project's documentation.
- Use server-side dry-run only with an approved cluster context and appropriate authorization. It can exercise API validation and admission without persisting the request, but it still sends the configuration to that cluster and does not prove runtime behavior.
- Keep static checks, server validation, rollout verification, and production acceptance as separate evidence. Do not report a YAML parse or chart render as a successful deployment.

## Observe and diagnose from the resource graph

- Inspect workload conditions, events, Pod readiness, restart reasons, resource use, Service endpoints, and controller ownership together. Follow the failed reconciliation or dependency rather than changing unrelated fields.
- For Pending Pods, check scheduling events, requests, quotas, selectors, affinity, taints, and PVC status. For traffic failures, check readiness, Service selectors and ports, NetworkPolicy enforcement, DNS, and the selected ingress or Gateway controller.
- For storage failures, inspect the claim, StorageClass, events, attachment state, capacity, and CSI controller. Preserve data while investigating.
- Redact Secret data, tokens, environment values, customer payloads, and sensitive object annotations before sharing command output or logs.

## Make operational changes deliberately

- Use the project's approved deployment identity and change path. Review the rendered diff, affected namespace, resources, permissions, replicas, and rollback plan before applying a change.
- Prefer a narrow, reversible correction and monitor its result. Do not use force deletion, manual finalizer removal, or expanded host permissions as routine troubleshooting shortcuts.
- Coordinate cluster upgrades with API deprecation checks, control-plane and node skew policy, CRD and controller compatibility, workload capacity, backups, and application rollout plans.
- Record the exact cluster version, distribution, manifest revision, image digests, and validation evidence needed to reproduce an incident or change.

See [Debugging applications](https://kubernetes.io/docs/tasks/debug/debug-application/), [Kustomize](https://kubernetes.io/docs/tasks/manage-kubernetes-objects/kustomization/), and the [API deprecation guide](https://kubernetes.io/docs/reference/using-api/deprecation-guide/).
