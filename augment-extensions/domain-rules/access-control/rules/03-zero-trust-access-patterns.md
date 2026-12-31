# Zero-Trust Access Patterns

Zero trust makes explicit access decisions at protected resource boundaries. Network location, VPN membership, a prior login, or a private subnet is not by itself authorization.

## Evaluate each request in context

For each operation, identify the authenticated subject or workload, action, resource, tenant, and trusted risk-relevant context. Validate each input's origin and freshness. Enforce policy at a trusted boundary that cannot be bypassed, and limit the decision to the evaluated request.

Re-evaluate when the resource, action, tenant, privilege, or risk changes. A session or service allow does not authorize later operations. Use only necessary context; location and device data have privacy and reliability costs and do not replace object-level checks.

## Treat service and workload identities as first-class subjects

- Give each service, job, and workload a distinct identity and narrow permissions. Do not reuse a human or shared administrator credential for automation.
- Protect credentials and scope them to the intended audience and operation where supported. Prefer short-lived, rotated credentials; assign owners and revocation paths to longer-lived credentials.
- For delegated work, preserve the verified requester, tenant, action, and resource scope. Re-evaluate at execution if authority can change, or carry bounded, integrity-protected, expiring context with defined revocation.

## Define re-evaluation and revocation bounds

Decide which events require re-evaluation, such as membership removal, credential rotation, ownership transfer, policy update, or a sensitive operation. Define when each change affects credentials, caches, sessions, and queued work.

Short-lived grants help but may not meet urgent revocation needs. Consider a revocation list, versioned policy or relationship state, session invalidation, or on-demand checks. Test the maximum stale interval and behavior within it.

## Handle unavailable policy dependencies explicitly

A policy service, identity source, or signal can be unavailable. Define failure behavior by operation impact. Deny high-impact writes when policy cannot be evaluated; allow a low-risk operation from cached policy only with an explicit freshness limit. A timeout, parse error, missing attribute, or ambiguous result must not silently allow access.

Bind cache keys to every decision-changing input, including subject, action, resource, tenant, context, and policy or relationship version. Limit grant lifetime, meet the revocation bound, and monitor denial and dependency failures.

## Operational review

- Can every service identity be mapped to an owner, purpose, audience, and permission set?
- Which request attributes are authoritative, and how quickly can they change?
- What is re-evaluated per request, and what is cached with an explicit limit?
- How are access and queued work revoked after identity or policy changes?
- What happens during policy-service outage, clock skew, malformed context, or stale identity data?
- Does the test suite exercise the declared failure and revocation behavior?
