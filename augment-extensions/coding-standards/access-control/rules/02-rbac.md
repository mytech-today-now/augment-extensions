# Role-Based Access Control

Use Role-Based Access Control (RBAC) when stable job functions can be expressed as managed collections of permissions. A role is a policy convenience, not proof that a user may access every object of the role's resource type.

## Manage permissions through roles

- Define roles around responsibilities and specific actions on resource classes. Avoid wildcard permissions unless the approved design has a narrow, reviewed need.
- Assign roles through an authorized workflow that records the requester, approver, reason, scope, and expected duration.
- Use named, versioned roles with an owner and documented permission set. Review assignments when a person changes team, leaves, or no longer needs the access.
- Separate ordinary roles from security administration, billing, audit, and other high-impact functions when separation of duties is required.
- Prefer explicit permissions over long chains of inherited roles. If hierarchy is needed, document whether inheritance is additive, bounded, and cycle-safe, then test effective permissions.

## Prevent self-escalation

An actor that can edit their own role assignment, grant new roles, or change a role's permission set can often bypass an ordinary role check. Protect permission definitions and assignments as separate privileged resources.

- Require an independent, authorized approval for sensitive grants or policy changes when the risk warrants it.
- Prevent an administrator from granting permissions or delegation authority beyond their own approved scope.
- Treat invitations and role-change links as short-lived workflow inputs. Revalidate the target identity, tenant, requested role, and approver at use time.
- Remove grants that were temporary, task-bound, or inherited from a completed assignment.
- Test direct and indirect self-grant paths, including API endpoints and administrative user interfaces.

## Limit role sprawl

Do not create a new role for every user or resource exception. Use object-level ownership, attributes, or relationships for genuinely resource-specific rules. Record why each role exists and remove duplicate or unused roles through a reviewed lifecycle.

## Example

The following is a language-neutral decision sketch, not a runnable policy:

```text
Role "document-reviewer" grants: read, comment on documents in assigned projects.
Role "document-approver" grants: approve documents in assigned projects.
Role "access-admin" grants: request and review role assignments, not edit its own grants.

Permit read only when:
  subject has the reviewer or approver role
  AND subject and document are in the same tenant
  AND subject is assigned to the document's project

Deny when the subject only has a reviewer role and requests approve.
Deny when the requested role change would grant beyond the requester's authority.
```

## Review questions

- Who owns each role and who can change its definition?
- Can a user grant, approve, or inherit their own privileges?
- Are hierarchy and separation-of-duties rules explicit and tested?
- Does a role grant actions, or does it incorrectly imply access to every object?
- How are temporary, emergency, and departed-user assignments expired or removed?
