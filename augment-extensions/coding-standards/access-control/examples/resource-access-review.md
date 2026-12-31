# Example: Resource Access Review

## Scope

Fictional service: Atlas Notes. The service stores notes within a tenant and project. A verified session supplies the subject and tenant membership. The server loads the note and its project from authoritative storage. No client field is accepted as proof of role, owner, or tenant.

The example policy is intentionally small:

- An owner may read and edit their note in the same tenant.
- A project reviewer may read and comment on notes in an assigned project in the same tenant.
- A reviewer cannot approve, transfer, delete, or change policy.
- All other actions and missing or conflicting inputs are denied.

## Pseudocode

The following is language-neutral pseudocode. It is not a policy language or a drop-in implementation.

```text
request = { authenticatedSubject, action, noteId }
subject = loadVerifiedSubject(request.authenticatedSubject)
note = loadNote(request.noteId)
project = loadProject(note.projectId)

if subject is missing OR note is missing OR project is missing:
  deny

if subject.tenant is missing OR note.tenant differs from subject.tenant:
  deny

if request.action is "read" or "edit"
   AND note.ownerId equals subject.id:
  permit

if request.action is "read" or "comment"
   AND subject has an active reviewer relation to project
   AND project.tenant equals subject.tenant:
  permit

deny
```

## Decision examples

| Subject and resource | Action | Expected result | Reason |
|---|---|---|---|
| Nia owns note `note-208`, tenant `cobalt` | Read | Permit | Verified owner, same tenant, allowed action |
| Nia owns note `note-208`, tenant `cobalt` | Delete | Deny | Ownership does not grant delete |
| Oren reviews project `project-31`, tenant `cobalt` | Comment on a note in that project | Permit | Active reviewer relation grants comment within scope |
| Oren reviews `project-31` | Approve a note | Deny | Reviewer relation does not grant approval |
| Nia requests note `note-991` in tenant `amber` | Read | Deny | Resource tenant differs from verified subject tenant |
| Request includes client value `role=admin` | Delete | Deny | Client input cannot add authority |
| Reviewer relation was removed, but an old cached permit exists | Read after the allowed freshness bound | Deny | Revocation bound has passed |

## Enforcement notes

The permit must be applied by the trusted service before returning note content or changing state. A visible or hidden button is not part of this decision. If note existence is sensitive, return the same public result for a missing note and an inaccessible note while retaining a safe internal reason code.

This example does not define how Atlas Notes authenticates users, stores relations, handles concurrent edits, or transports policy. A consuming project must supply and verify those contracts.
