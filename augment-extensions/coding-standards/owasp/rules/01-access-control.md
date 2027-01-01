# 01. Enforce authorization at trusted boundaries

**OWASP Top 10:** A01:2025 Broken Access Control  
**ASVS:** `v5.0.0-8.2.1`, `v5.0.0-8.2.2`, `v5.0.0-8.2.3`

## Secure behavior

Authorize every operation on the server or another trusted enforcement boundary. Check that the authenticated principal may perform the requested function and may access the specific record and fields involved. Deny by default when identity, policy, resource ownership, or policy evaluation is missing or indeterminate.

Derive the principal and tenant from verified identity context. Scope reads and writes to that principal or tenant in the data access operation where practical. Use explicit field allowlists for update and response models. Treat client-supplied roles, tenant identifiers, ownership claims, and hidden UI controls as untrusted input.

## Applies when

This rule applies to APIs, background jobs, administrative functions, multi-tenant data, object identifiers, and any operation that reads or changes protected data. A trusted service may use a different identity mechanism, but it still needs an explicit authorization decision at its boundary.

## Unsafe behavior

- Checking permissions only in the browser or mobile client.
- Loading an object by an attacker-controlled ID and returning it without an ownership or policy check.
- Reusing a broad role check for records or fields with different access requirements.
- Accepting tenant, role, or owner values from request data as authoritative.
- Falling back to allow when a policy service is unavailable or returns an unknown result.

## Verify

Exercise allowed and denied cases for each function, object, and field. Try another user's object ID, another tenant, a lower-privilege principal, direct API calls that bypass the UI, and alternate routes or job entry points. Confirm denial produces no protected data change or disclosure. Verify revocation and ownership changes take effect on subsequent requests.

This rule covers authorization enforcement in implementation paths. The consuming project's identity, policy, and authorization design remain authoritative. For permission models and policy lifecycle, see [Access Control Coding Standards](../../access-control/README.md) and [authorization domain guidance](../../../domain-rules/access-control/README.md).
