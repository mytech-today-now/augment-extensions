# Resilience and Recovery

Set availability, recovery, and data-loss objectives with the workload owner before choosing redundancy or disaster recovery designs. AWS architectures cannot compensate for undefined recovery expectations, missing capacity, untested backups, or unsafe change procedures.

## Design for stated failure modes

- Identify dependencies, service quotas, regional constraints, and shared failure domains. Decide which failures the workload must tolerate and which can be handled through recovery.
- Use multiple Availability Zones or another fault-isolation strategy when the required availability and supported service design justify it. Confirm the service's actual replication and failover behavior instead of assuming every managed service behaves the same way.
- Define recovery time objective (RTO) and recovery point objective (RPO) for the workload and its important data. Test the documented recovery procedure against those objectives.
- Back up data and configuration that must survive deletion, corruption, or account-level incidents. Restrict backup access and test restoration, including dependencies and required permissions.
- Use multiple Regions only when regional failure, residency, or business continuity requirements call for it. Compare replication, consistency, failover, operational readiness, and cost before choosing a strategy.
- Check service quotas and request increases early when needed. Monitor headroom and account for recovery capacity, bursts, deployment surges, and retry amplification.

## Handle asynchronous delivery and duplicates

- Treat event and queue delivery guarantees as service-specific. For example, SQS standard queues use at-least-once delivery, so consumers must tolerate duplicate messages.
- Make event handlers idempotent. Store or derive a durable deduplication key where repeated processing could charge, publish, mutate, or notify more than once.
- Set visibility, lease, or acknowledgement timeouts based on bounded processing time. Extend them only when the service and workload support safe extension.
- Use a dead-letter queue or equivalent failure destination when repeated processing failures need isolation and investigation. Choose retry and redrive limits deliberately, alarm on accumulation, and define ownership and retention for failed messages.
- Preserve ordering only when the business operation requires it and the selected service can provide it. Ordering and deduplication features can reduce throughput or add constraints.

## Make recovery observable and rehearsed

- Expose health and backlog signals that reveal loss of capacity, repeated retries, failed dependencies, and recovery progress.
- Document who can initiate failover, how data consistency is checked, how clients are redirected, and how to return to the normal operating state.
- Rehearse backup restoration and failover with representative data in a safe environment. Record duration, data gaps, manual steps, and conditions that require escalation.
- Keep recovery credentials and automation separate from ordinary workload access, while testing that authorized responders can use them when required.

## Example recovery objectives

```text
RTO = maximum acceptable service restoration time
RPO = maximum acceptable data loss measured in time
```

Set values with workload owners and test the recovery plan against both objectives.

## References

- [AWS Well-Architected availability and recovery objectives](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel-availability-and-recovery-objectives.html)
- [AWS Well-Architected Reliability Pillar](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/)
- [SQS at-least-once delivery](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues-at-least-once-delivery.html)
- [Using SQS dead-letter queues](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html)
