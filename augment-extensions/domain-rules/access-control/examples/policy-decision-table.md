# Fictional Policy Decision Table

**Status:** Static example using synthetic identities and resource names. The rows illustrate one policy and do not define universal permissions.

## Example policy

For the fictional `Paper Harbor` service, an active tenant member may view a note they own. A member with a current editor relationship may view or update that note. The tenant and note owner are read from authoritative records. Sharing does not allow tenant changes. Export is a separate permission. Any unmatched case is denied.

| Subject | Action | Resource owner | Tenant match | Current relationship | Required context | Decision | Reason |
|---|---|---|---|---|---|---|---|
| `user-cedar-owner` | view | `user-cedar-owner` | yes | owner | active session | Allow | Owner may view own note. |
| `user-cedar-owner` | update | `user-cedar-owner` | yes | owner | active session | Allow | Owner may update own note. |
| `user-cedar-editor` | update | `user-cedar-owner` | yes | editor | active session | Allow | Current editor may update within same tenant. |
| `user-birch-member` | view | `user-cedar-owner` | no | none | active session | Deny | Cross-tenant access is not granted. |
| `user-cedar-member` | delete | `user-cedar-owner` | yes | viewer | active session | Deny | Viewer relationship does not grant delete. |
| `user-cedar-editor` | export | `user-cedar-owner` | yes | editor | active session | Deny | Export requires separate permission. |
| `user-cedar-editor` | update | `user-cedar-owner` | yes | revoked editor | active session | Deny | Revoked relationship is not current authority. |
| `unknown-subject` | view | `user-cedar-owner` | unknown | unknown | missing | Deny | Missing or untrusted inputs cannot broaden access. |
| `user-cedar-owner` | unknown-action | `user-cedar-owner` | yes | owner | active session | Deny | Unknown actions have no implicit permission. |

## How to use this table

Before adapting it, define the authoritative source for every column and the exact meaning of each relationship. Add rows when the consuming system has ownership transfer, shared groups, administrator access, delegated authority, public resources, or different tenant rules. Include list, search, batch, and background-job behavior. Test each row at the trusted enforcement boundary, not only in a client-side view.
