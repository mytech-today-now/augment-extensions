# Authorization Test Matrix

**Status:** Static planning example with synthetic cases. Run adapted tests only against isolated fixtures or an approved test environment.

| Case | Setup and request | Expected result | Property demonstrated |
|---|---|---|---|
| Own note read | Active `user-cedar-owner` reads owned `note-cedar-a` | Allow | Explicit owner permission works. |
| Other user object | `user-cedar-member` substitutes `note-cedar-a` for their own note | Deny | Object identifiers do not replace object authorization. |
| Cross-tenant read | `user-birch-member` reads `note-cedar-a` | Deny | Tenant membership is derived from trusted state. |
| Cross-tenant list and export | Birch member lists, searches, bulk reads, or exports Cedar notes | Deny with no Cedar records in output | Query and export paths enforce the same tenant boundary. |
| Missing attribute | Required tenant or resource ownership is unavailable | Deny or use only an explicitly documented authoritative fallback | Missing inputs cannot create an allow. |
| Conflicting client attribute | Request says the subject belongs to Cedar but authoritative membership says Birch | Deny and handle the mismatch under the safe audit policy | Client-supplied context cannot override trusted membership. |
| Role removal | A user with `editor` loses the role, then attempts update | Deny within the documented revocation bound | Role lifecycle affects current decisions. |
| Ownership transfer | Ownership changes from `user-cedar-owner` to another subject during an update | Stale update is rejected or serialized according to the transaction policy | A check-to-use gap cannot commit unauthorized state. |
| Revoked relationship in cache | Editor relationship is removed while an allow is cached | Deny within the documented cache limit | Cache invalidation and freshness meet the revocation goal. |
| Background job | A Birch requester asks a privileged worker to export a Cedar resource | Deny | Workload privilege does not replace requester and tenant authorization. |
| Expired or logged-out session | An old session identifier is replayed after expiry or logout | Deny | Expiry and server-side invalidation are enforced. |
| Expired or revoked token | A token is expired, revoked, wrong-audience, or wrong-scope | Deny before protected work | Token validation is separate from authorization. |
| Replayed proof | A previously accepted DPoP proof is replayed where replay detection is required | Reject or follow the protocol's documented nonce and replay policy | Binding checks include freshness and replay handling. |
| Missing or mismatched key | A sender-constrained token has no valid proof or the wrong client certificate | Deny when that binding mechanism is required | Token binding failure cannot fall back to bearer acceptance. |
| Unsupported binding | Client or server does not support the configured binding method | Fail safely with a clear operational outcome | Configuration mismatch does not silently disable the security property. |
| Alternate administrative path | A normal user invokes the equivalent action through a support or recovery path | Deny unless a separate, approved administrative policy applies | Alternate paths do not bypass enforcement. |

## Test maintenance

Keep each test tied to a policy statement, resource boundary, and expected result. Use independent synthetic identities for tenants, roles, and relationships. Re-run tests when policy, ownership, caching, identity claims, session state, token validation, worker execution, or administrative paths change. A passing matrix for one implementation does not prove that another service or deployment enforces the same rules.
