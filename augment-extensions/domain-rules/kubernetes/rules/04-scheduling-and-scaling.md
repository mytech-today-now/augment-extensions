# Scheduling and Scaling

## Make placement needs explicit

- Start with realistic requests and let the scheduler choose eligible nodes. Prefer workload-level requirements over hard-coded node names or assumptions about a particular provider's node labels.
- Use node affinity, taints and tolerations, and topology spread only when they represent a reviewed placement or isolation requirement. Check that the cluster supplies the labels, capacity, and failure domains those rules expect.
- Apply topology spread or anti-affinity when availability across nodes or zones is a requirement. Strict placement can leave replicas Pending when a zone is unavailable or capacity is constrained; choose hard versus soft constraints deliberately.
- Review namespace quotas, admission defaults, priority, and eviction policy with the cluster team. These policies can change scheduling outcomes without changing the workload manifest.

## Configure scaling as a complete control loop

- Use a HorizontalPodAutoscaler (HPA) only with an available metrics API and an understood metric. Set minimum and maximum replicas, target values, and scale behavior to match startup time, capacity, and downstream limits.
- For CPU utilization targets, define CPU requests for the relevant containers. If a required per-Pod request is missing, the utilization signal may be unavailable for scaling decisions.
- Keep one owner for the desired replica count. HPA, a human command, and a deployment reconciler can otherwise compete and repeatedly change scale.
- Treat scaling as a capacity plan, not an availability guarantee. Check node capacity, image pull pressure, quota, storage attachment limits, and dependency capacity at the desired maximum.
- Use ResourceQuota and LimitRange as namespace guardrails. Understand their defaults and rejection behavior before relying on them to make incomplete workloads safe.

## Diagnose placement and scale

- For Pending Pods, check scheduling events, requested resources, node allocatable capacity, selectors, taints, affinity, topology constraints, quotas, and admission errors.
- For an HPA that does not scale, inspect its conditions and target, the metrics API, request values, and current metrics. Do not raise replica limits until the dependency and node capacity have been reviewed.

See [assigning Pods to nodes](https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/), [topology spread constraints](https://kubernetes.io/docs/concepts/scheduling-eviction/topology-spread-constraints/), [horizontal autoscaling](https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/), and [ResourceQuota](https://kubernetes.io/docs/concepts/policy/resource-quotas/).
