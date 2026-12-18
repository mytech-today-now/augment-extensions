# Workload Controllers and Rollouts

## Choose a controller that matches lifecycle

- Use a Deployment for interchangeable stateless replicas that can be replaced during updates.
- Use a StatefulSet only when stable Pod identity or ordered lifecycle is needed. Select its storage and update behavior deliberately; it does not make application data consistent or backed up.
- Use a DaemonSet for a service intended on selected nodes, such as a node agent. Restrict placement and permissions because it expands the workload across the cluster.
- Use a Job for finite work and a CronJob for scheduled work. Set retry, deadline, concurrency, history, and idempotency behavior to match the task; a schedule can overlap or retry according to its policy.
- Avoid standalone Pods for durable application workloads because no higher-level controller replaces them after deletion or node loss.

## Make rollouts observable and recoverable

- Review replica count, update strategy, surge, unavailable capacity, progress deadline, and retained history against the workload's capacity and availability needs.
- Ensure readiness signals represent actual ability to serve before relying on a rolling update to preserve traffic. Keep enough capacity for both the old and new replicas when the strategy can run them at once.
- Watch rollout conditions and application-level health after a change. A controller reporting available replicas is not proof that requests, dependencies, or user workflows are healthy.
- Rollback returns a workload template to a prior revision. It does not reverse a database migration, external side effect, Secret rotation, or incompatible persisted data. Design backward-compatible rollout and recovery steps.
- If an autoscaler owns replica count, do not let another reconciler continually overwrite that field. Define one source of truth for scale and coordinate its policy with GitOps or other automation.
- Include graceful shutdown behavior and adequate termination time for request draining, checkpointing, and safe process exit. Confirm the application handles termination signals and that the platform's lifecycle hooks do not delay it unexpectedly.

See [Deployments](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/), [StatefulSets](https://kubernetes.io/docs/concepts/workloads/controllers/statefulset/), [DaemonSets](https://kubernetes.io/docs/concepts/workloads/controllers/daemonset/), [Jobs](https://kubernetes.io/docs/concepts/workloads/controllers/job/), [CronJobs](https://kubernetes.io/docs/concepts/workloads/controllers/cron-jobs/), and [Pod termination](https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/).
