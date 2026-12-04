# Resilience and Recovery

Define the workload's failure and recovery objectives before selecting redundancy, retries, storage retention, or a regional design. A Google Cloud service feature does not by itself establish that the application can recover.

## Match design to targets and failure domains

- Set service-level objectives, recovery time objective (RTO), and recovery point objective (RPO) from business and data requirements. Include dependencies, identity, networking, quotas, deployment, and operators in the failure analysis.
- Verify the selected service's regional, zonal, multi-region, replication, and failover behavior. Multiple zones or a multi-region product can improve availability or durability but add cost, latency, data residency implications, and operational complexity. They are not a substitute for a tested recovery plan.
- Check quota and capacity for failover. A standby region or project that cannot obtain required quota, API enablement, identities, keys, or data is not a usable recovery target.
- Bound client retries, queues, and concurrency. Unbounded retries can turn a partial outage into a larger load spike. Use backpressure, circuit breaking, dead-letter handling, and operator-visible queues where the selected service supports them.

## Make writes and asynchronous work recoverable

- Make state-changing operations idempotent where possible. Use service preconditions, etags, generation numbers, deduplication records, or request identifiers as supported by the API.
- Review delivery semantics for each queue, event, and trigger. If redelivery or duplicate execution is possible, make handlers safe to repeat and define how poison messages are inspected and replayed.
- Preserve enough request and correlation identifiers to investigate failures without logging secrets or sensitive data. Define how partial completion and timeouts are reconciled.

## Treat backups as a tested capability

- Decide which data and configuration need backup, the protected copy location, identity separation, encryption, retention, and deletion controls. Keep recovery material protected from the same accidental deletion or compromised identity that affects production.
- Distinguish replication from backup. Replication can copy deletion, corruption, or unwanted changes. Versioning or soft delete can help with selected object recovery but does not prove that the whole workload can be restored.
- Test restore and failover on a schedule that meets the required RTO and RPO. Verify data integrity, service dependencies, credentials, IAM, DNS, application behavior, and who can declare recovery complete.
- For Cloud Storage, evaluate object versioning, soft delete, retention policy, and bucket lock separately. A locked retention policy can be irreversible for its term. Check current service behavior, legal requirements, and cost before applying it.

## Review references

- [Google Cloud Well-Architected Framework](https://cloud.google.com/architecture/framework)
- [Reliability pillar guidance](https://cloud.google.com/architecture/framework/reliability)
- Service-specific: [Cloud Storage object versioning](https://cloud.google.com/storage/docs/object-versioning), [soft delete](https://cloud.google.com/storage/docs/soft-delete), and [Bucket Lock](https://cloud.google.com/storage/docs/bucket-lock)
- Service-specific: [Cloud Storage retry strategy](https://cloud.google.com/storage/docs/retry-strategy)
