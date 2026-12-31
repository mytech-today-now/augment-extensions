# Session Lifecycle and Context Binding

Sessions carry authentication state across requests, not blanket authorization. Check each requested action and resource against current policy.

## Create and protect sessions

- Prefer a maintained session mechanism with reviewed defaults over a custom protocol.
- Prefer platform-generated session identifiers with reviewed randomness. If you must generate an identifier yourself, use a cryptographically secure random generator, at least 128 bits of entropy, and collision-safe uniqueness. Do not encode user IDs, roles, tenant names, or predictable timestamps in an identifier.
- Invalidate or replace any pre-authentication identifier after successful authentication. Rotate again after a privilege change, reauthentication, account recovery, or another event that changes the session's assurance or authority.
- Protect session identifiers as bearer secrets. Use TLS in transit, keep them out of URLs, browser history, referrer data, analytics, crash reports, and logs, and restrict access to server-side session records and backups.
- Store only the session state needed to resolve the authenticated subject, assurance, expiry, and revocation status. Treat roles or permissions stored in a session as snapshots with a defined freshness and revalidation policy.

## Bound the session lifetime and revoke it

Set idle and absolute timeouts for the system's sensitivity. Define when activity or risk changes renew or shorten them. Reauthenticate for high-impact actions when policy requires recent proof.

Logout must invalidate server-side state so a copied identifier no longer works. Define invalidation for expiry, password reset, account disablement, role removal, compromise, and administrator revocation. If concurrent sessions are allowed, provide an appropriate way to review and revoke them.

Do not rely on deleting a browser cookie as the only revocation mechanism. That removes one client copy but cannot revoke a stolen or duplicated identifier. Test logout and revocation from another client using the prior session state.

## Treat contextual binding as a signal

Device identifiers, IP addresses, network ranges, user-agent strings, and similar context can indicate unusual use or prompt step-up authentication. They change with mobility, proxies, carriers, browser upgrades, shared devices, and privacy settings, and may be spoofed.

Assess each signal's source, stability, privacy impact, false positives, and fallback. A matching address or user-agent is not cryptographic proof. Do not use it as the only control or block access without a recovery path. The resource action still needs authorization.

## Browser-specific protections

For browser cookies, use `Secure`, `HttpOnly`, a narrow scope, and an appropriate `SameSite` value for actual cross-site flows. These attributes do not provide object authorization or prevent every CSRF case.

For cookie-authenticated state changes, use a supported CSRF defense such as a validated anti-CSRF token or reviewed origin defense. CORS is not CSRF protection. Verify current browser and framework behavior. These recommendations apply to browser flows, not automatically to native or service clients.

## Session tests

Test rotation after login and privilege change, expiry, server-side logout, concurrent-session rules, required reauthentication, and expected step-up or recovery when a contextual signal changes.
