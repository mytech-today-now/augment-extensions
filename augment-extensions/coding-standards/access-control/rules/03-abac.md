# Attribute-Based Access Control

Attribute-Based Access Control (ABAC) evaluates policy against trusted facts about the subject, resource, requested action, and environment. Use it when access depends on context that does not fit a small stable role set. NIST's ABAC publications describe this model and discuss attribute systems. See [Sources](../sources.md).

## Define attribute contracts

For every authorization attribute, document:

- Its meaning, type, allowed values, and whether it is required or optional.
- The authoritative source and accountable owner.
- How integrity, provenance, tenant scope, and freshness are established.
- How changes propagate and the maximum acceptable delay before the new value affects access.
- Whether the value is sensitive and how it may be logged or retained.

Examples include subject department, resource classification, owner, tenant, action, request time, and an approved device or risk claim. A client-provided value may describe the request, but it cannot establish its own role, ownership, classification, tenant membership, or permission.

## Build policies from verified inputs

- Derive attributes from a trusted identity context, authoritative resource state, or a validated service response.
- Validate type, allowed values, tenant membership, source, integrity, and age before evaluation.
- Include only attributes the policy needs. Avoid policy rules that rely on ambiguous values with multiple meanings.
- Treat invalid, stale, missing, conflicting, or unavailable required attributes as no grant. Do not replace an unknown value with a permissive default.
- Recheck resource attributes when a sensitive action depends on a mutable fact such as owner, classification, status, or tenant.

## Make policy decisions reviewable

Write policies in terms a reviewer can map to a business requirement. Keep conditions small and identify whether a missing value denies or makes a rule inapplicable. Test boundaries, type errors, conflicts, stale values, and conditions just inside and outside the permitted scope.

If a policy engine or language is selected, use its current official schema, validation, and testing guidance. An engine's attribute features do not establish that your attribute sources are trustworthy.

## Example

This language-neutral sketch is not a particular policy language:

```text
Permit read when:
  subject.tenant comes from the verified identity directory
  AND resource.tenant comes from the loaded record
  AND subject.tenant equals resource.tenant
  AND subject.clearance is current and covers resource.classification

Deny when subject.clearance is missing, expired, or client-supplied.
Deny when the request tenant disagrees with the verified subject or resource tenant.
```

## Review questions

- Which system is authoritative for each attribute?
- Can an end user alter the value directly or replay a stale copy?
- What is the freshness bound for a change that reduces access?
- Are comparison, null, time zone, and type semantics tested?
- Does the failure path deny without logging sensitive attribute values?
