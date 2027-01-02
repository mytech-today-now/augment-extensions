# Assess Least Privilege

Use the mapped identities, operations, resources, and paths to examine whether authority is appropriate for the described task and constrained at the point that protects the resource or operation. NIST SP 800-53 AC-6 is one optional reference for privilege review; it does not select a consuming project's requirements or risk decision.

## Review subjects and authority

For relevant human and workload identities, ask:

- Who or what owns the identity and its access policy? Who can grant, alter, review, and revoke access?
- Which operations, data, environments, tenants, and administrative functions can it reach?
- Is the authority broader, longer-lived, or more widely reachable than the described work requires? What evidence supports that conclusion?
- How are joiner, mover, leaver, service replacement, key rotation, revocation, and emergency paths handled where applicable?
- Could one person or service both change a control and bypass or conceal the result? Is separation of duties relevant under local policy?
- What is the plausible impact if the identity is compromised, misused, or left active after its intended use?

Consider permissions, data access, tenant boundaries, network reachability, privileged commands, support access, and service-to-service authority. Treat just-in-time access, short-lived credentials, and similar mechanisms as possible design choices, not universal requirements.

## Locate the enforcement point

Trace an allowed operation from its actor to the protected resource. Identify the component that evaluates the permission and the component that prevents an unauthorized effect. Review whether every relevant path uses that control, including direct APIs, background jobs, bulk operations, administrative routes, and recovery paths where in scope.

If the evidence only shows a UI restriction, network location, or a role name, record that evidence limitation. Examine whether a downstream component trusts caller-supplied identity or context, whether a shared credential crosses boundaries, and what happens when authorization context is absent, stale, or unavailable. Do not claim actual enforcement from a design diagram alone.

## Record evidence and options

Tie each concern to the identity, resource, permission, path, and examined source. If the scope of a grant is unknown, record a question or unverified area. Options may include narrowing a permission, splitting identities, limiting a path, improving ownership or revocation, or gathering stronger evidence. The consuming project's owners choose a response and accept residual risk through their established process.

```text
identity: importer workload
operation: write generated packet
resource scope: unknown from evidence examined
decision: ask for effective grant and enforcement evidence
```
