# Object and Tenant Authorization

Authorize each operation on its actual object. Endpoint access or permission to read one object does not authorize every client-selected object. Missing checks enable IDOR or broken object-level authorization (BOLA).

## Bind every decision to its target

For each read, create, update, delete, approve, export, or administrative action, verify the subject, action, loaded resource, and trusted tenant. Load ownership and tenant from authoritative state. Unguessable IDs are not authorization controls.

For creation, derive owner and tenant from trusted context or an authorized workflow. Allowlist client-editable properties. Reject or ignore client writes to owner, tenant, role, permission, policy, approval, and audit fields unless a separate, authorized transition explicitly permits them.

## Scope collections before returning results

Apply authorization restrictions to:

- Lists, search results, pagination, suggestions, and counts.
- Exports, reports, aggregates, analytics, and bulk operations.
- Nested resources, child records, attachments, and shared files.
- Mutations, not only initial reads. Permission to view an object is not permission to update or delete it later.

Scope queries by verified tenant and relevant ownership or relationships before rows leave the data boundary. Combine authorization, tenant, and business predicates with AND. Bind values, allowlist query structure, and never filter unauthorized records in the client.

For PDP queries or authorized lists, follow documented completeness and filtering semantics. Deny unresolved or truncated cases when completeness matters. Match each batch result to its request; missing or malformed results deny.

## Avoid existence leaks

When existence is sensitive, make inaccessible and nonexistent identifiers indistinguishable where required. Check responses, timing, counts, pagination, exports, and related endpoints. Keep the distinction out of public diagnostics.

## Example

This language-neutral query sketch is illustrative, not executable SQL:

```text
trustedTenant = tenantFromVerifiedSession(subject)

candidateDocuments = load documents where:
  document.tenant equals trustedTenant
  AND document is visible to subject for action "read"

return only candidateDocuments

Allowed: an active member reads a document in their tenant and project.
Denied: the same member requests an identifier from another tenant.
Denied: a client submits a different owner or tenant in an update payload.
```

## Review

Trace each identifier from request to datastore and response. Test guessed and copied identifiers, tenant changes, nested objects, every collection and export path, mass assignment, batch errors, and access changes between read and mutation. See [Review and Testing](09-review-and-testing.md).
