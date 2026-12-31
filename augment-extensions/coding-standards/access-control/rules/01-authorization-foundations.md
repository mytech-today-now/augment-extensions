# Authorization Foundations

Use this rule whenever an operation exposes data, changes state, triggers work, or crosses a trust boundary.

## Separate identity from permission

Authentication establishes the subject. Authorization decides whether it may perform a specific action on a resource under relevant context. A valid login, token, session, or service identity does not grant access to every object or operation.

Model a decision with at least:

- **Subject**: the authenticated user, workload, or service, plus verified organization or tenant membership when relevant.
- **Action**: the operation being requested, such as `read`, `edit`, `approve`, `export`, or `delete`.
- **Resource**: the actual record, collection, function, file, or service being protected.
- **Context**: trusted facts required by the policy, such as the tenant, resource state, time, or verified risk signal.

Do not collapse these inputs into a broad flag such as `isAdmin` when policy needs object, action, or tenant scope.

## Enforce at trusted boundaries

- Check on trusted server-side paths before returning data or performing a protected action.
- Cover every route, service, message handler, job, file, and alternate entry point.
- A gateway or UI may reject early or hide controls; neither replaces service enforcement.
- Bind the decision to the loaded resource and executed action. Recheck if scope changes.
- Centralize policy and verify every entry point reaches the enforcement layer.

## Default to denial

Use deny-by-default and apply least privilege: grant only permissions needed for the task. No matching rule, missing policy, malformed decision, unknown action, untrusted attribute, or policy timeout denies protected operations. Declare public resources explicitly.

Do not turn a policy outage into an allow. If a previously loaded policy may be used, bound its freshness by the revocation requirement; otherwise deny with a safe error.

## Trust decision inputs

Load identity and ownership from authenticated context and authoritative stores. Verify client-supplied IDs, roles, tenants, ownership, permissions, and policy results. Validate type, value, tenant, provenance, and freshness before use.

Missing, contradictory, invalid, or stale required inputs must not expand access. Deny, record a safe diagnostic, and surface remediation to the owner.

## Authentication and authorization errors

Use the consuming project's response conventions. Distinguish an unauthenticated request from an authenticated request that lacks permission where that difference is safe to reveal. When resource existence is sensitive, avoid an error or timing difference that reveals whether an inaccessible object exists.

## Review

For each protected action, record the trusted subject, exact resource, action, tenant, required context, enforcement point, denial behavior, and tests. See [Review and Testing](09-review-and-testing.md).
