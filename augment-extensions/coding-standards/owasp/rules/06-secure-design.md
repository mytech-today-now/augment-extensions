# 06. Enforce business invariants across trust boundaries

**OWASP Top 10:** A06:2025 Insecure Design  
**ASVS:** `v5.0.0-2.2.1`, `v5.0.0-2.2.2`, `v5.0.0-2.3.1`, `v5.0.0-2.3.2`, `v5.0.0-2.3.3`, `v5.0.0-2.3.4`, `v5.0.0-2.4.1`

## Secure behavior

Identify principals, trust boundaries, protected assets, business invariants, and abuse cases before implementing a sensitive flow. Validate requests at the trusted service boundary using positive, type-aware rules. Enforce workflow order and business limits on the server, not through UI sequencing alone.

Make multi-step state changes atomic where partial completion would violate an invariant. Use database constraints, transactions, idempotency controls, and concurrency-safe updates where needed to prevent duplicate or conflicting actions. Bound costly operations and apply rate, quota, or anti-automation controls proportionate to the resource and abuse risk.

## Applies when

This rule applies to money or entitlement changes, account recovery, inventory, invitations, uploads, high-cost computation, multi-step workflows, and other actions where order, quantity, or concurrency changes security outcomes.

## Unsafe behavior

- Trusting a client to enforce step order, limits, ownership, or one-time use.
- Checking a balance or permission and later updating state without an atomic operation.
- Treating a front-end rate limit as protection for a public API.
- Adding a control that can be bypassed through a second route or background worker.
- Returning success after a partial operation that leaves security-relevant state inconsistent.

## Verify

Write tests for invalid transitions, boundary values, repeated requests, parallel requests, and partial failures. Confirm the invariant is checked and committed atomically at the persistence boundary. Exercise alternate APIs and job paths. Verify quotas and limits under concurrent load with bounded test data.

Keep policy choices aligned with the consuming project and apply authorization checks at every trusted service boundary.
