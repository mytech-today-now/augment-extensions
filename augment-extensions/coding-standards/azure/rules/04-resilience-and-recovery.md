# Resilience and Recovery

Set reliability and recovery targets from business impact, data requirements, and service dependencies. Azure resources are distributed systems with partial failures, quota limits, maintenance events, and regional variation. Design for the workload's required outcomes and verify service behavior for the selected region and SKU.

## Define targets and failure boundaries

- Identify critical user and operator flows, their dependencies, and acceptable degraded behavior. Set availability objectives, recovery time objectives (RTO), and recovery point objectives (RPO) with the people responsible for the service and its data.
- Map the failure domains that matter, including process, instance, availability zone, region, identity, network, quota, and dependent service. Availability zones and paired regions are not supported or operated identically by every service and deployment pattern.
- Choose zone or regional redundancy from measured requirements and supported service capabilities. Multi-region design adds cost, replication lag, data consistency, routing, identity, and failover responsibilities. It is not automatically the right choice for every workload.
- Isolate faults with bounded concurrency, queue or buffer boundaries where justified, dependency timeouts, load shedding, and graceful degradation. Prevent retry storms and cascading failure when a dependency is unhealthy.
- Make health signals reflect the component's role. Keep startup and liveness checks from causing unnecessary restarts during a brief downstream outage, and report readiness separately where the platform supports it.

## Build and verify recovery

- Create backups for state that cannot be reconstructed. Set retention, isolation, immutability, access control, and geographic protection according to RPO, regulatory requirements, and the service's capabilities.
- Do not equate replication, soft delete, geo-redundancy, or high availability with a tested backup and restore process. Confirm that the recovery method addresses accidental deletion, corruption, compromised credentials, and loss of a region when those risks are in scope.
- Document recovery owners, decision thresholds, dependencies, runbooks, and required access. Test restoration and failover with representative data in an approved environment, and measure the resulting RTO and RPO.
- Make automated recovery safe to repeat. Verify that replayed messages, repeated deployment steps, and restart or failover events do not create duplicate business effects or silently discard data.
- Monitor service quotas, capacity, throttling, replication status, and recovery health. Use provider-specific limits and alerts for the exact region and SKU rather than assuming a universal quota.
- Review changes to backups, replication, regions, identity, networking, and retention as reliability changes. A configuration that improves availability can introduce consistency, security, or cost tradeoffs.

## Recovery review path

```text
failure scenario -> detection -> mitigation -> restore or failover -> integrity check -> return to service
```

Exercise the steps against the workload's agreed RTO and RPO. A documented procedure without a recovery drill does not establish that recovery works.

## Review references

- [Azure Well-Architected reliability design principles](https://learn.microsoft.com/en-us/azure/well-architected/reliability/principles)
- [Reliability guidance and recovery strategy](https://learn.microsoft.com/en-us/azure/well-architected/reliability/)
- [Design reliability targets](https://learn.microsoft.com/en-us/azure/well-architected/reliability/metrics)
- [Azure reliability documentation](https://learn.microsoft.com/en-us/azure/reliability/)
- Check the selected service's current availability zone, regional failover, backup, restore, replication, and quota documentation before relying on those capabilities.
