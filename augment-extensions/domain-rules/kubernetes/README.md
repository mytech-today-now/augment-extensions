# Kubernetes Guidance

Project-agnostic guidance for teams that build, configure, secure, validate, and operate Kubernetes workloads. Canonical module ID: `domain-rules/kubernetes`.

## Overview

Use these rules with the Kubernetes minor version, distribution support policy, API availability, admission controls, permissions, network implementation, storage drivers, and deployment tools configured by the consuming project. Kubernetes API behavior is distinct from managed-service behavior, installed controllers, CRDs, and local policy. The module does not promise compatibility with every cluster or recommend a specific cloud, distribution, application stack, or delivery system.

The upstream release page listed active branches 1.36, 1.37, and 1.38 when checked on 2026-12-16; 1.38.0 was released that day. This is a dated upstream snapshot, not a compatibility claim for a managed distribution. Recheck the project's actual cluster and provider support before adopting version-sensitive fields or tools.

## Contents

- [API and manifest baselines](rules/01-api-and-manifest-baselines.md): API groups, namespaces, naming, labels, selectors, and version checks.
- [Workload controllers and rollouts](rules/02-workload-controllers-and-rollouts.md): controller choice, rollout behavior, rollback scope, and graceful changes.
- [Health, resources, and disruptions](rules/03-health-resources-and-disruptions.md): probes, requests and limits, availability, and disruption budgets.
- [Scheduling and scaling](rules/04-scheduling-and-scaling.md): placement, topology, autoscaling, quotas, and capacity.
- [Services and networking](rules/05-services-and-networking.md): service discovery, exposure, NetworkPolicy, Ingress, and Gateway API boundaries.
- [Identity, configuration, and secrets](rules/06-identity-configuration-and-secrets.md): RBAC, service accounts, ConfigMaps, and sensitive data.
- [Workload security and image trust](rules/07-workload-security-and-image-trust.md): Pod Security Standards, security contexts, image identity, and admission policy.
- [Storage](rules/08-storage.md): claims, StorageClasses, CSI behavior, persistence, and recovery.
- [Validation, observability, and operations](rules/09-validation-observability-and-operations.md): rendered manifests, static checks, diagnostics, and controlled changes.
- [Static examples](examples/README.md): a Deployment, Service, service account, disruption budget, and an optional ingress policy.

## Installation and use

```sh
augx search Kubernetes
augx search k8s
augx search Kustomize
augx show domain-rules/kubernetes
augx validate domain-rules/kubernetes
augx link domain-rules/kubernetes
augx list --linked
augx unlink domain-rules/kubernetes
augx gui
```

In `augx gui`, search `k8s`, inspect the README, rules, and static examples, then link or unlink the canonical module. GUI browsing reads files only. Linking adds the module to project guidance; it does not apply Kubernetes resources or contact a cluster.

## Example limits

The application fixture uses the upstream Kubernetes `agnhost` end-to-end test image so its HTTP probes have a documented implementation. It is a test image, not a production image recommendation. Resource quantities are illustrative and must be based on the consuming workload. The network policy expects a separately managed client Pod with the documented label and a CNI implementation that enforces NetworkPolicy. It is a restrictive policy example and is not a complete production network design.

The examples are static teaching files. Repository tests parse their YAML and assert key cross-resource selectors, probe paths, and ports. They do not validate against a live API server, cluster admission policy, CNI, CSI driver, image registry, or managed Kubernetes distribution. No example should be applied to a production cluster without project review.

## Official references

References were checked on 2026-12-16. The default Kubernetes documentation and release pages can change; consult the page version that matches the consuming cluster.

- [Kubernetes releases](https://kubernetes.io/releases/) and [version skew policy](https://kubernetes.io/releases/version-skew-policy/) for upstream support windows and component version compatibility.
- [Kubernetes API concepts](https://kubernetes.io/docs/concepts/overview/kubernetes-api/), [object names and IDs](https://kubernetes.io/docs/concepts/overview/working-with-objects/names/), [labels and selectors](https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/), and [API deprecation guide](https://kubernetes.io/docs/reference/using-api/deprecation-guide/) for object identity and served API versions.
- [Deployments](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/), [StatefulSets](https://kubernetes.io/docs/concepts/workloads/controllers/statefulset/), [DaemonSets](https://kubernetes.io/docs/concepts/workloads/controllers/daemonset/), [Jobs](https://kubernetes.io/docs/concepts/workloads/controllers/job/), and [CronJobs](https://kubernetes.io/docs/concepts/workloads/controllers/cron-jobs/) for controller behavior.
- The [Deployment v1 API](https://kubernetes.io/docs/reference/kubernetes-api/apps/deployment-v1/), [ServiceAccount v1 API](https://kubernetes.io/docs/reference/kubernetes-api/core/service-account-v1/), [NetworkPolicy v1 API](https://kubernetes.io/docs/reference/kubernetes-api/networking/network-policy-v1/), and [PodDisruptionBudget v1 API](https://kubernetes.io/docs/reference/kubernetes-api/policy/pod-disruption-budget-v1/) reference the schema groups used in the static examples. Validate them against the actual target cluster.
- [Startup, liveness, and readiness probes](https://kubernetes.io/docs/concepts/workloads/pods/probes/), the [probe configuration tutorial](https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/), [resource management](https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/), [Pod disruptions](https://kubernetes.io/docs/concepts/workloads/pods/disruptions/), and [Pod termination](https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/) for health and availability.
- [Scheduling](https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/), [topology spread constraints](https://kubernetes.io/docs/concepts/scheduling-eviction/topology-spread-constraints/), [horizontal autoscaling](https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/), and [ResourceQuota](https://kubernetes.io/docs/concepts/policy/resource-quotas/) for placement and capacity.
- [Services](https://kubernetes.io/docs/concepts/services-networking/service/), [DNS for Services and Pods](https://kubernetes.io/docs/concepts/services-networking/dns-pod-service/), [NetworkPolicy](https://kubernetes.io/docs/concepts/services-networking/network-policies/), [Ingress](https://kubernetes.io/docs/concepts/services-networking/ingress/), and [Gateway API](https://kubernetes.io/docs/concepts/services-networking/gateway/) for service networking.
- [RBAC good practices](https://kubernetes.io/docs/concepts/security/rbac-good-practices/), [service accounts](https://kubernetes.io/docs/concepts/security/service-accounts/), [ConfigMaps](https://kubernetes.io/docs/concepts/configuration/configmap/), and [Secret good practices](https://kubernetes.io/docs/concepts/security/secrets-good-practices/) for identity and configuration.
- [Pod Security Standards](https://kubernetes.io/docs/concepts/security/pod-security-standards/), [security contexts](https://kubernetes.io/docs/tasks/configure-pod-container/security-context/), [image names and pull policy](https://kubernetes.io/docs/concepts/containers/images/), and the [Kubernetes security checklist](https://kubernetes.io/docs/concepts/security/security-checklist/) for workload hardening.
- [Persistent Volumes](https://kubernetes.io/docs/concepts/storage/persistent-volumes/), [StorageClasses](https://kubernetes.io/docs/concepts/storage/storage-classes/), and [CSI volumes](https://kubernetes.io/docs/concepts/storage/volumes/#csi) for persistent storage.
- [Debugging applications](https://kubernetes.io/docs/tasks/debug/debug-application/), [Kustomize](https://kubernetes.io/docs/tasks/manage-kubernetes-objects/kustomization/), and the [Helm chart template guide](https://helm.sh/docs/chart_template_guide/) for diagnosis and rendered configuration. Rendered output is still subject to the target API server and policy.

## Character count and version

The verified recursive count includes all files in this module directory, including both manifests, this README, rules, the changelog, and examples. The matching count is recorded in `module.json` and `metadata.json`.

Version 1.0.0. See [CHANGELOG.md](CHANGELOG.md).
