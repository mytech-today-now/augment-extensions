# Access Control Rules

Authorization determines which subject may perform which action on which resource under which trusted context. Keep the decision close to the protected operation, bind it to the actual object and tenant, and deny when required proof is missing.

## Start here

1. [Authorization foundations](01-authorization-foundations.md)
2. Choose and combine [RBAC](02-rbac.md), [ABAC](03-abac.md), and [ReBAC](04-rebac.md) according to the policy you need to express.
3. Manage changes through [policy-as-code](05-policy-as-code.md).
4. Enforce [object and tenant authorization](06-object-and-tenant-authorization.md) for every operation.
5. Protect [privileged actions](07-privileged-actions.md) and [caching and revocation](08-caching-revocation-and-operations.md).
6. Use the [review and testing checklist](09-review-and-testing.md).

## Core review questions

- Who is the authenticated subject, and which source proves that identity?
- What exact action is requested on which resource and tenant?
- Which attributes and relationships affect the decision, who owns them, and how fresh are they?
- Where is the decision enforced, including indirect and asynchronous paths?
- What happens if policy or required input is missing, stale, invalid, conflicting, or unavailable?
- What change invalidates a cached permit, and how quickly must revocation take effect?

The examples are static teaching material. Their pseudocode is not tied to a programming language or policy engine.
