# Example: Authorization Policy Test Matrix

Use fictional data and adapt the expected results to the approved project policy. A passing policy-unit test does not prove that every route, query, job, or datastore integration enforces the decision.

| Case | Subject, resource, and context | Action | Expected | Boundary covered |
|---|---|---|---|---|
| Owner read | Owner and note share `cobalt` | Read | Permit | Object scope |
| Peer object | `user-17` requests another user's note | Read | Deny | Horizontal escalation, IDOR |
| Cross-tenant ID | Subject is in `cobalt`, note in `amber` | Read | Deny | Tenant boundary |
| Forged tenant | Client says `amber`, verified session says `cobalt` | Read | Deny | Untrusted context |
| Role boundary | Reviewer requests approval | Approve | Deny | Action scope |
| Self-grant | User edits own role assignment | Grant admin | Deny | Vertical escalation |
| Missing or stale attribute | Clearance is absent or expired | Read restricted note | Deny | ABAC validation |
| Direct relation | Active reviewer relation to project | Comment | Permit | ReBAC direct access |
| Inherited relation | Group relation grants project reviewer | Read | Permit only if defined | ReBAC inheritance |
| Removed relation | Revocation bound has passed | Read | Deny | ReBAC freshness |
| Relationship cycle | Group graph contains unexpected cycle | Read | Deny or bounded result | Traversal safety |
| Partial batch | One resource result is missing | Batch read | Deny that item | Result matching |
| List and count | Search spans allowed and disallowed records | Search, count | Only permitted data and totals | Collection scope |
| Mass assignment | Client sends `ownerId`, `tenantId`, or `role` | Edit | Reject or ignore per contract | Property authorization |
| Job replay | Expired context names another resource | Execute | Deny | Asynchronous scope |
| PDP timeout | Required decision service is unavailable | Protected action | Deny | Safe failure |
| Cached permit | Membership was removed | Read | Deny within revocation bound | Invalidation |
| Cached denial | Valid assignment was added | Read | Re-evaluate after bounded life | Freshness |
| Unknown action | Action value is unrecognized | Any | Deny | Deny-by-default |

For each production operation, also test the actual enforcement point, query scope, safe external error, and authorized audit event. Keep missing resource, unauthenticated request, and unauthorized existing resource cases distinct in internal assertions.
