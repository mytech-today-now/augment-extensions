# Schema and Type System

Use SDL or an equivalent schema-building method to express a stable, documented contract. The GraphQL specification defines which type definitions and operations are valid. Naming styles and domain shapes are conventions that a project should apply consistently.

## Define clear input and output types

- Use **PascalCase** for named types and **camelCase** for fields and arguments unless an established client contract requires another style.
- Use output object, interface, union, scalar, or enum types for returned values. Use input objects, scalars, and enums for arguments. Input objects cannot be output types, and output object types cannot be input types.
- Give inputs names based on the operation or domain intent, such as **UpdateProjectInput**. Do not expose a database record as a mutation input just because it already exists in code.
- Use enums for finite public choices. Keep enum names stable and document each value. Consider that some generated clients use exhaustive switches when a new value arrives.
- Use an interface for object types that share fields and behavior in the public contract. Use a union when results are alternatives without a meaningful shared field contract. Clients can select **__typename** on abstract types to distinguish members.
- Define the query root and any mutation or subscription roots explicitly when custom root names or composition make implicit defaults unclear.

## Make nullability an honest guarantee

All GraphQL types are nullable unless wrapped in **!**. For output fields, use non-null only when the service can uphold that guarantee for every supported result and failure path. If a non-null field resolves to null or raises an execution error, the error propagates to its nearest nullable parent. A long chain of non-null fields can therefore turn one local failure into a large null response.

Choose list wrappers deliberately:

```graphql
type Query {
  # The collection always exists. Individual entries may be absent.
  projects: [Project]!

  # The collection and every item are guaranteed to be present.
  visibleProjects: [Project!]!
}
```

Do not add non-null merely because a column is marked non-null in storage. Authorization, deleted related records, partial upstream failures, and resolver behavior also determine whether the GraphQL guarantee is true.

## Specify scalar and directive behavior

- Use built-in **ID**, **String**, **Boolean**, **Int**, and **Float** only for their documented contracts. GraphQL **Int** is a signed 32-bit integer, not an arbitrary precision identifier or money type.
- A custom scalar needs explicit accepted input formats, result serialization, precision and range rules, and invalid-value behavior. Use **@specifiedBy** with a stable public definition when one exists and the selected implementation supports it.
- Do not assume names like **Date**, **DateTime**, **Decimal**, or **JSON** have universal semantics.
- Use built-in directives where their semantics fit. Custom directives need a documented location and an explicit implementation or tooling contract. A directive annotation does not automatically enforce authorization or other runtime behavior.
- Check compatibility before relying on newer specification features such as OneOf input objects. A feature being in the latest specification does not guarantee every consumer's implementation supports it.

## Document the schema for callers

Add concise descriptions to non-obvious types, fields, arguments, input fields, enum values, and custom scalars. Descriptions appear in introspection and schema tooling. Explain what null means, which values are accepted, and whether ordering or limits are guaranteed. Avoid placing secrets, internal table names, or security-sensitive implementation details in descriptions.

The existing **domain-rules/api-design** GraphQL guide covers broad API design recommendations. Use this rule for type-system semantics and implementation contracts rather than copying its general examples.
