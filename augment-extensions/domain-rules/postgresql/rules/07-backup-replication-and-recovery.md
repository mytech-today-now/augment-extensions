# Backup, Replication, and Recovery

## Define recovery objectives before selecting a method

- Record recovery time objective, recovery point objective, retention, legal requirements, data classification, and the people authorized to perform a restore.
- Select logical dumps, physical base backups, WAL archiving, or a supported combination according to database size, portability needs, recovery time, and hosting capabilities. These approaches have different consistency, scope, and restore requirements.
- Include global objects and role ownership in the backup plan when they are required to restore a usable service. Validate extension availability, versions, and restore privileges.
- Treat backup completion as a signal, not proof of recoverability. Perform scheduled restores in an isolated environment, verify data and application behavior, measure recovery time, and record the exact restore point.
- Protect backup and WAL storage with separate access controls, encryption, retention, and monitoring. Verify capacity and alert on failed or delayed archiving.

## Distinguish replication from backup

- Replicas can improve read distribution or availability, but they can also reproduce accidental writes and deletion. Maintain independent backups and test recovery from a selected point in time.
- Monitor replay lag, replication slots, WAL retention, receiver health, and the storage impact of a disconnected replica. Confirm which tables, schema objects, sequences, and changes are covered by the selected replication mode.
- Define whether synchronous or asynchronous replication is acceptable for the service's durability and latency objectives. A replica is not automatically a failover service; promotion, fencing, client routing, and recovery of the former primary need an explicit plan.
- Test failover and failback procedures under controlled conditions. Measure data loss against the stated recovery point objective and confirm that applications handle read-only or stale replica behavior.
- For hosted databases, use the provider's current backup, replication, restore, and point-in-time recovery documentation. Do not infer PostgreSQL server behavior from a provider's user interface or assume all server controls are available.

```text
Recovery exercise evidence:
- backup identifier and source version
- selected restore point and recovery method
- extension and role prerequisites
- restore duration and data validation results
- application smoke-test result
- gaps against the approved recovery objectives
```

No backup or recovery command in this module is a production runbook. See [backup and restore](../sources.md#postgresql-features-and-operations), [continuous archiving and PITR](../sources.md#postgresql-features-and-operations), and [replication](../sources.md#postgresql-features-and-operations).
