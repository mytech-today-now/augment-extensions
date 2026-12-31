# Privileged Actions and Confused Deputies

Privilege escalation occurs when an actor gains authority outside their approved scope. Horizontal escalation reaches another user's objects. Vertical escalation reaches more powerful functions or permissions. A confused deputy uses its own broader authority to perform an action that the requester could not perform directly.

## Recheck authority when changing privileges

Protect invitation acceptance, role grants, group membership, tenant administration, delegated administration, impersonation, ownership transfer, policy changes, and administrative bypasses. Evaluate the actor, target, requested permission, exact resources, and tenant at the point the change executes.

- A user must not approve or grant a privilege to themselves through a different endpoint or identity alias.
- Delegated administration must name the allowed actions, resource and tenant scope, duration, and any further delegation limit.
- A delegate cannot grant more authority, broader scope, or longer duration than they received.
- Ownership transfer must verify the actor can transfer the current object and that the recipient is valid for the target tenant and resource state.
- Impersonation must require an approved purpose, narrow target, visible state, strong audit, and a bounded lifetime. Recheck authorization for each action performed while impersonating.
- Emergency or break-glass paths must be explicit, narrow, logged, reviewed, and time-limited. Do not create an undocumented universal bypass.

## Constrain service identities and jobs

Give each workload identity only the permissions it needs. Do not use a shared administrator identity when a narrower service identity is practical. Separate who may enqueue, inspect, cancel, or execute a job.

For asynchronous work, preserve a verifiable requester, tenant, action, resource scope, and approved purpose. At execution, either re-evaluate current authority or validate a deliberately bounded authorization grant whose expiry and revocation behavior meet the requirement. Reject modified, replayed, expired, or scope-mismatched job context.

Never let a worker use broad service credentials to turn a request for one permitted object into arbitrary access. Resolve client-selected resource identifiers inside the authorized scope, and check before side effects occur.

## Test escalation paths

Test low privilege against high privilege operations, peer objects, alternate user identifiers, self-service settings, invitations, delegated boundaries, impersonation, job replay, service-to-service calls, and administrative endpoints. Include indirect routes that bypass interface controls or gateways.
