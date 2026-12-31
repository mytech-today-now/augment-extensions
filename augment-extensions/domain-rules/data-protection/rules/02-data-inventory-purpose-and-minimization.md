# Data Inventory, Purpose, and Minimization

Map information from collection to its final controlled copy. GDPR Articles 5 and 30 describe purpose limitation, data minimization, storage limitation, and records of processing within the Regulation's scope. The exact record obligations and applicability must be assessed for the project. See [privacy and risk sources](../sources.md#privacy-principles-design-and-risk).

## Build a useful flow map

For each processing purpose, identify:

- People or groups involved, collection points, and the information or device that supplies it.
- Fields, identifiers, categories, precision, and whether each value is observed, supplied, inferred, generated, or joined from another source.
- Uses, services, human roles, recipients, processors, subprocessors, storage locations, and onward access.
- Derived data, profiles, scores, embeddings, aggregates, exports, messages, and operational records that may still relate to a person.
- Logs, traces, metrics, queues, caches, replicas, backups, temporary files, support bundles, and deletion or expiry paths.

Use a system or data-flow diagram plus an inventory that has an owner and review date. Mark unknown readers, locations, retention, or deletion behavior as unknown. Do not replace missing evidence with a provider's marketing claim.

## Challenge each field and operation

For every field, ask what decision or service behavior requires it, whether the purpose can be met without it, and whether lower precision or a transient calculation is enough. Check whether collection is triggered only when needed and whether a reference can replace a copied value.

Check each later use separately. Availability in a database, a consent screen, a model input, or an API does not establish that a new purpose is compatible or approved. Route a new purpose, recipient, or inference through the project's privacy and legal review before enabling it.

## Minimize visibility and copies

Give each role, service, report, and downstream recipient only the fields and time range needed for its task. Restrict bulk export, search, debug views, and administrative access. Prefer bounded aggregates over person-level details when individual records are unnecessary.

Treat every copy and transformation as a separate flow with readers and lifetime. Reducing fields in the primary store does not reduce copies already sent to logs, backups, vendors, or analytics. Maintain identifiers only where the approved purpose requires them.

## Verify the map against reality

Compare the inventory with schemas, event definitions, access roles, telemetry configuration, vendor terms, backup and restore procedures, and deletion code or operations. Use synthetic test values to trace collection and sinks. Update the map when a feature or dependency changes, and retain only the approved evidence needed to show the review occurred.
