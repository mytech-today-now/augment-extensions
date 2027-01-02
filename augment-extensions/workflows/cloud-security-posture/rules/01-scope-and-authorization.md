# Scope and Authorization

Cloud inventory and configuration assessment are only meaningful when their boundary, source authority, and omissions are visible. Define the approved scope before collecting or evaluating live configuration.

## Define the assessment boundary

Record the organization or tenant boundary, accounts, projects, subscriptions, environments, resource types, regions or locations when relevant, and exclusions. Use the consuming organization's canonical identifiers and handling rules. Do not copy unnecessary identifiers or secret-bearing configuration into a report.

For each scope, identify:

- The purpose and accountable owner of the assessment.
- Resources and environments included, excluded, or not yet mapped.
- Business criticality, data classification, availability requirements, and trust boundaries where approved.
- Sources of inventory and configuration, their owners, access method, freshness, and known omissions.
- Permitted assessment identity, access level, collection method, schedule, rate, and time window.
- Applicable security, privacy, legal, change, incident, and records policies.
- The people authorized to interpret results, accept risk, approve changes, and receive evidence.

Do not treat an organization name, a project label, or a broad role assignment as proof that every child asset is in scope. Where inventory sources disagree, record both sources, timestamps, and the owner decision needed to resolve the conflict.

## Map inventory with provenance

Build an inventory view that links each resource to its owning scope, environment, responsible team, source record, last-seen time, and relevant context. Use stable identifiers only as permitted. Record missing owners, unknown environments, stale records, duplicate representations, and orphaned resources as coverage or ownership gaps.

Distinguish:

- **Discovered**: a permitted source reported the asset.
- **In scope**: the approved boundary includes the asset.
- **Assessed**: an approved method evaluated the relevant property at a known time.
- **Not assessed**: the property or asset was omitted, unsupported, unavailable, or outside scope.

Do not turn a discovery result into an assessment claim. Do not infer that resources absent from one inventory source do not exist. Reconcile source differences through the asset owner or designated inventory authority.

## Keep access least-privileged and reviewable

Prefer a read-only identity scoped to the approved resources and properties. Use an existing identity and credential lifecycle approved by the consuming project. Do not request or store a broader permission because it is convenient. Do not place secrets, tokens, private keys, or authorization headers in sample records, command output, tickets, or reports.

Before any collection, verify that the source, identity, requested fields, and access method match the approved scope. Treat denied access as an evidence gap. Do not retry by escalating privileges or switching identities without approval.

## Stop when authority is unclear

If the asset owner, permitted source, collection method, time window, retention rule, or scope boundary is missing or disputed, record the decision needed and route it to the responsible owner. Do not probe an uncertain boundary to discover whether access works. Keep any received out-of-scope data protected under local policy and route its handling decision without copying it into the assessment record.

## Revisit scope when conditions change

Reconfirm scope when ownership, account structure, organizational boundaries, source permissions, environment, data sensitivity, or approved methods change. Preserve the previous scope version so readers can distinguish a real reduction in exposure from a resource that simply left the assessment boundary.
