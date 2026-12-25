# Reindex and cutover review checklist

This static checklist is not an executable migration or a production runbook. Adapt it to the exact server release, deployment, dataset, and change-control policy.

## Before changing data

- [ ] Record source and destination versions, distribution, topology, mappings, templates, aliases, lifecycle policies, writers, readers, and owners.
- [ ] Identify why reindexing is needed and which source fields and `_source` settings are required.
- [ ] Confirm the destination mapping, settings, template, shard plan, lifecycle behavior, and write privileges before copying data.
- [ ] Check supported upgrade or snapshot compatibility paths and review release notes, deprecations, known issues, and plugin requirements.
- [ ] Take an appropriate snapshot and verify that its repository and restore path are available.
- [ ] Test on representative synthetic data. Record expected counts, representative query results, error handling, and estimated time.

## During reindexing

- [ ] Choose a safe source filter and a distinct destination. Avoid replacing a populated destination without an explicit plan.
- [ ] Decide how writes during the copy are paused, captured, replayed, dual-written, or reconciled.
- [ ] Track task progress, throttling, version conflicts, bulk failures, and rejected items.
- [ ] Reconcile failed documents and confirm that new writes are included before cutover.

## Before and after cutover

- [ ] Validate mappings, representative documents, counts, permissions, search relevance, aggregations, sorting, pagination, and latency.
- [ ] Review the alias update and the reader and writer behavior before and after it. Confirm a rollback path that preserves writes made after cutover.
- [ ] Keep the source index available during the agreed verification window. Confirm retention and owner approval before deleting it.
- [ ] Record the final index identity, mapping version, snapshot, test evidence, monitoring results, and recovery contact.

Completion of this list does not prove that an upgrade, migration, or recovery is safe for a particular deployment. Operators must use the release-specific procedure and approved change process.
