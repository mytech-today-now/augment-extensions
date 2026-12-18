# Health, Resources, and Disruptions

## Match probes to application behavior

- Use a startup probe for slow initialization when liveness should not begin before startup completes.
- Use readiness to control whether a Pod should receive Service traffic. A failed readiness probe marks it unready; it does not restart the container.
- Use liveness only for failures where restarting the container can make progress, such as a deadlock. A dependency outage or overloaded service is usually not evidence that a process should be restarted.
- Choose a check that tests the intended property, then set its timeout, period, initial delay, and failure threshold from observed startup and recovery times. Probe commands should be cheap and bounded.
- Do not reuse a deep dependency check as liveness by default. Probe failures can remove Pods from traffic or trigger restarts across a fleet, making an incident worse.

## Set resource requests and limits deliberately

- Set CPU and memory requests for every container based on measured workload needs. The scheduler uses requests when placing Pods; incorrect low requests can overpack nodes and incorrect high requests can leave Pods Pending.
- Select limits with runtime behavior in mind. CPU limits can throttle work; memory overuse against a limit can lead to an OOM kill. Measure latency, peaks, and restart behavior before setting values.
- Include init containers, sidecars, ephemeral storage, and memory-backed `emptyDir` use in capacity reviews. Namespace quotas and LimitRanges may apply defaults or reject a Pod.
- When autoscaling on resource utilization, provide the relevant resource requests and verify the required metrics API is available. A configured HPA without its metrics source does not provide working autoscaling.

## Plan voluntary disruption separately

- Use a PodDisruptionBudget for replicated applications when node maintenance must preserve a minimum number of available Pods. Match the Pod labels exactly and verify its allowed disruption count before maintenance.
- A disruption budget governs supported voluntary eviction requests. It does not protect against node failure, direct deletion, application rollout policy, or every provider operation.
- Leave enough flexibility for maintenance. A budget that requires every replica to remain available can prevent a drain from making progress when a replica is already unhealthy.
- A budget does not create replicas, zone spread, backups, or application-level quorum. Use the corresponding workload, scheduling, and recovery controls as well.

See [startup, liveness, and readiness probes](https://kubernetes.io/docs/concepts/workloads/pods/probes/), [resource management](https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/), [Pod disruptions](https://kubernetes.io/docs/concepts/workloads/pods/disruptions/), and [ResourceQuota](https://kubernetes.io/docs/concepts/policy/resource-quotas/).
