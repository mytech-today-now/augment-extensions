# Implementation Review

Check that the policy described in the design protects the actual operation or resource through every relevant access path.

## Enforce at a trusted boundary

Place enforcement at a trusted point that can verify the requested action and the resource being accessed. A user interface may hide or disable controls for usability, but its visibility is not an authorization control. If policy decisions are delegated to another component, the service that protects the resource remains responsible for enforcing a valid decision before carrying out the operation.

Review both function-level permissions and object-level scope. Confirm that resource lookups, nested objects, list and bulk operations, exports, background jobs, administrative functions, and alternate APIs apply the intended policy where relevant. A check on one route does not establish coverage for a different route or service path. Keep enforcement consistent across application layers that can reach the protected operation.

## Establish trustworthy inputs

Treat identity, role, tenant, resource, and policy attributes supplied by a client as untrusted until the system verifies their integrity and provenance. Trace each decision input to its authoritative source. Check whether the value can become stale, be changed between decision and use, or be confused with another tenant's or subject's context.

## Handle unavailable or invalid decisions safely

For protected operations, deny when required authorization context or a valid policy result is missing, malformed, stale, or unavailable. Return behavior should follow the consuming project's error policy without revealing protected data. Keep intentionally public operations explicit so fail-closed handling does not silently redefine them.

Review the behavior of caches and delegated decisions. Where applicable, verify cache keys include the policy-relevant subject, action, resource, tenant, and context; determine how freshness and revocation are handled; and consider stale grants after a policy or permission change. For asynchronous work, verify that the decision is bound to the intended subject, resource, and action and that the operation rechecks or safely preserves those values before use. Reassess if the protected resource or action changes after the check.

Use this checklist for each protected path:

- Confirm the authorization check occurs before protected data is read or changed.
- Trace each policy input to a source the consuming system trusts and verify relevant integrity and freshness.
- Confirm a delegated decision is valid and enforced before the operation proceeds.
- Verify cache scope, freshness, and permission revocation behavior where decisions are cached.
- For asynchronous work, confirm the subject, action, and resource remain bound to the operation or are rechecked before use.

## Compare code paths with the design

Trace representative allowed and denied cases from the entry point to the protected operation. Compare the effective policy inputs, enforcement location, resource scope, and failure behavior with the design record. Record uncovered paths, inconsistencies, or assumptions for automated and manual follow-up.
