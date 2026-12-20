# Migration and Recovery Review

Use this checklist during design or a controlled rehearsal. It is not a deployment runbook.

## Compatibility

- [ ] Record MongoDB product, Server version, FCV, edition, topology, driver, and migration tool versions.
- [ ] Identify validators, BSON types, indexes, query operators, transaction behavior, change streams, authentication, and sharding assumptions used by the application.
- [ ] Compare those assumptions with the target product's current feature and compatibility matrix.
- [ ] Describe old and new document shapes and how overlapping application versions read and write them.

## Migration

- [ ] Validate existing documents before tightening a validator or making a field required.
- [ ] Define restartable batch boundaries, progress records, duplicate handling, and a completion check.
- [ ] Estimate index, storage, network, replication, and application load for the rehearsal environment.
- [ ] Write a rollback boundary and identify changes that cannot safely be undone after new writes begin.

## Recovery

- [ ] State recovery point and recovery time objectives and which configuration and access records are included.
- [ ] Restore a backup into an isolated compatible environment without connecting it to production.
- [ ] Compare counts, sample values, BSON types, validators, indexes, and application behavior.
- [ ] Record measured restore duration, gaps, manual steps, and the evidence reviewed.

Never copy live credentials or production records into this checklist. A successful backup job is not proof that recovery objectives can be met.
