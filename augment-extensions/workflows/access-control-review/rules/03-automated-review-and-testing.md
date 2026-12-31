# Automated Review and Testing

Use the consuming project's supported test and policy-review tools. The checklist is tool-agnostic and does not require a particular scanner or policy language.

## Review policy and enforcement changes

- Compare changed policy definitions and configuration with the stated requirements, owners, intended grants, and explicit denials.
- Check that each protected operation and resource has an identified enforcement path and that alternate paths are included where relevant.
- Review new roles, attributes, relationships, service identities, tenant rules, defaults, exceptions, and revocation behavior for unintended broadening.
- Check generated or distributed policy artifacts against their canonical source and deployment process when the project uses them.

## Exercise allowed and denied behavior

Write positive and negative cases that call the operation or service which protects the resource. Assert the returned result and relevant data effects. Depending on the system, cover:

- A permitted subject accessing an in-scope resource and an otherwise similar denied subject.
- Horizontal escalation between peer users and vertical escalation into privileged operations.
- Cross-resource, cross-owner, and cross-tenant reads and mutations.
- Lists, searches, counts, bulk operations, nested objects, and exports, including returned identifiers and aggregate data.
- Alternate API, service, callback, job, and administrative paths that can reach the same resource.
- Missing, malformed, untrusted, stale, or conflicting identity and policy context.
- Policy evaluator errors, timeouts, missing decisions, partial results, and unavailable dependencies.
- Permission changes, revocation, cache freshness, asynchronous execution, and relevant races or concurrent updates.

Do not require every case for every service. Choose cases from the authorization surface and risks identified by the consuming project. Use isolated fixtures and synthetic identities and resources.

## Verify the actual control

Tests must exercise the actual protected operation or a testable boundary that applies its policy. A visible or hidden interface control alone does not demonstrate that an unauthorized request is denied. Assert that denied mutations do not change protected state and that denied reads do not expose protected data. Record omitted or unavailable checks as unverified under the project's reporting policy.
