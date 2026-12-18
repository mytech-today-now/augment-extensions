# Compatibility and Schema Evolution

GraphQL commonly evolves through a shared schema rather than URL versions, but the schema is still a compatibility contract. Review changes against actual clients and operations, not only against the schema text.

## Prefer measured additive changes

Adding a nullable field or optional argument is often compatible, but not automatically safe for every generated client. A new enum value can break exhaustive client code. Changing a nullable output to non-null strengthens the guarantee and can cause execution errors when the value is absent. Making an optional input required, changing a field type, or removing a field can make existing operations invalid.

Before shipping a change:

1. Validate known client operations against the proposed schema.
2. Check generated client behavior, exhaustive enum handling, null assumptions, persisted operation registries, and downstream schema composition.
3. Add or update fields first when a replacement is needed.
4. Deprecate old fields or arguments with a useful reason and a migration path, using the directive support of the selected GraphQL implementation.
5. Measure deprecated field usage and coordinate removal with affected clients.

Introspection snapshots help reveal structural changes but cannot prove that all live operations or generated clients remain compatible.

## Keep a bounded deprecation lifecycle

Keep deprecated fields working during the agreed migration period. Route them through the same domain behavior as replacements where possible. State the replacement, any behavior difference, and the removal policy. Remove only after compatibility checks and client telemetry support the decision.

## Avoid unnecessary endpoint versions

Do not create a versioned endpoint solely because a schema gains a field. Use schema evolution when clients can adopt new fields gradually and the service can preserve existing contracts. A separate endpoint or schema may be appropriate for an intentional incompatible product boundary, regulatory or lifecycle separation, or independently deployed capabilities. Document that decision and its migration costs.

## Make composition ownership explicit

For a composed schema, define ownership for types and fields, detect name and type conflicts in CI, and publish the composition and deployment constraints. Federation, stitching, vendor directives, and distributed execution are optional architectures, not core GraphQL requirements. Use their official documentation only when the consuming project has selected that architecture.
