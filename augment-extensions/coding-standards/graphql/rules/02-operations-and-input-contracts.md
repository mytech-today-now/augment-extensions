# Operations and Input Contracts

Treat each operation as a public request contract. Keep operation behavior predictable and validate all values at the server boundary even when a client already performs validation.

## Use named operations, variables, and focused selections

- Give operations stable, descriptive names such as **ProjectSummary** or **UpdateProject**. Names improve logs, persisted-operation matching, and diagnosis.
- Use variables for caller data. Do not build GraphQL source by concatenating input values into query strings.
- Use fragments to share a small, clear field selection. A fragment does not make its repeated execution or resource cost disappear.
- Include the fields the caller needs. Do not assume the client can infer server-side defaults or fetch hidden fields.
- A document with multiple operations needs a selected operation name at execution time. Prefer one named operation per persisted or allowlisted client document unless the server contract explicitly supports multiple.
- Keep queries free of externally visible side effects. Query fields may execute in parallel. Use mutations for state changes.

## Design mutations around one domain intent

Use an input object for a mutation with several related values and a payload type when callers need the updated object or expected domain errors:

```graphql
type Mutation {
  updateProject(input: UpdateProjectInput!): UpdateProjectPayload!
}

input UpdateProjectInput {
  id: ID!
  name: String
  description: String
}
```

The GraphQL execution model serializes top-level fields in a mutation operation. That does not promise that all fields in one operation share a database transaction or roll back together. Put transaction boundaries in the domain service and document which changes are atomic.

Do not combine unrelated writes into a single root field merely to save a round trip. If a mutation needs several changes to succeed or fail together, define and test that business operation explicitly.

## Preserve omission and explicit null

GraphQL distinguishes an input field that was omitted from one explicitly set to null. For an optional patch field, omission can mean "leave unchanged" while null means "clear", if the domain permits clearing. A non-null input field is required and rejects both omission and null unless it has a default that applies.

Document defaults and patch semantics. Do not normalize both states to the same host-language value before the resolver can determine caller intent. Validate unknown enum values, lengths, ranges, ownership, and cross-field constraints on the server.

## Make retries and side effects explicit

Network retries can repeat a mutation after the client loses the response. For a mutation that must not create duplicate effects, define an idempotency key or a domain-level deduplication rule, its scope, expiration, and replay response. Do not claim idempotency merely because the mutation has a stable name or accepts an object ID.

If the domain action is naturally repeatable, say so and test the repeated request. If it is not repeatable, return a stable conflict or prior result according to the application contract.
