# Fictional Tenant Notes Threat Model

**Status:** Teaching example only. Names and values are synthetic. This is not a production architecture or a complete threat assessment.

## Purpose and assets

The fictional `Paper Harbor` service stores private notes for two tenants, `tenant-cedar` and `tenant-birch`. Its protected actions are view, edit, delete, share, and export. Assets include note content, tenant membership, ownership and sharing relationships, policy definitions, session state, worker requests, and audit events.

## Actors and boundaries

| Actor | Trust assumption to verify |
|---|---|
| `user-cedar-owner` | Authenticated identity is resolved by the trusted identity component; request fields are still untrusted. |
| `user-cedar-editor` | Membership and editor relationship come from authoritative records with a documented freshness limit. |
| `user-birch-member` | May access only Birch resources unless a reviewed cross-tenant share explicitly says otherwise. |
| `notes-export-worker` | Has workload identity for export processing, but must retain requester, tenant, resource scope, and expiry. |
| `support-operator` | Uses a separately authorized, recorded support workflow with limited scope. |

Boundaries: browser to service API; API to identity and membership data; API to note storage; job queue to export worker; policy administration to deployed policy; and application to audit storage. The API is the enforcement point for requests. The worker rechecks current access before producing an export. A UI filter is not a boundary.

## Policy statement

For each request, resolve the subject, action, note, owning tenant, and current relationships from trusted sources. A tenant member may read a note they own or that is shared with them. An editor may update a note only within the note's tenant and only while the relationship is current. Export requires a separate permission. Unknown actions and missing policy inputs are denied. Support access requires a separate approved workflow and is not inherited from ordinary membership.

## Abuse cases and testable properties

| Abuse case | Control | Testable property |
|---|---|---|
| `user-birch-member` changes a note identifier to a Cedar note | Resolve and authorize the specific note and tenant at the API boundary | Cross-tenant read and update are denied for a guessed or substituted identifier. |
| A client submits `tenant-cedar` or `owner=user-cedar-owner` in a writable field | Derive tenant and owner from authoritative note state; reject protected-field mass assignment | Client-controlled tenant or owner values cannot grant access or change ownership. |
| An editor's sharing relationship was removed but a cached allow remains | Bound cache freshness and invalidate on relationship version change | The old editor grant stops working within the documented revocation bound. |
| The export worker receives a broad service credential and no requester context | Carry bounded request context or re-evaluate the requester and tenant at job execution | A Birch caller cannot cause the worker to export Cedar notes. |
| A support operator uses an ordinary user path to bypass policy | Separate support identity, action, approval, and audit requirements | Ordinary user credentials cannot invoke support-only access. |
| Ownership changes after a check but before a note update commits | Recheck in the mutation boundary or enforce a concurrency condition | A stale ownership decision cannot commit an update after transfer. |

## Residual risk and review

The example does not choose a policy engine, database isolation level, identity system, or incident response process. A real design must identify authoritative membership sources, define the acceptable revocation delay, evaluate every list and bulk path, and verify each application boundary. Tests here demonstrate intended properties only when implemented against the real enforcement points in an isolated environment.
