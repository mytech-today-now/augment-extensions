# 07. Authenticate consistently and protect session state

**OWASP Top 10:** A07:2025 Authentication Failures  
**ASVS:** `v5.0.0-6.3.1`, `v5.0.0-6.3.3`, `v5.0.0-6.3.4`, `v5.0.0-6.3.8`, `v5.0.0-7.2.3`

## Secure behavior

Use a maintained identity or authentication library appropriate to the application. Apply proportionate defenses against credential attacks, provide stronger authentication such as MFA where required by risk or policy, and protect recovery and enrollment flows to the same standard as sign-in. Make every authentication path, including APIs, alternate clients, and support flows, enforce consistent requirements.

Avoid revealing whether an account exists through messages, timing, or recovery behavior. Generate session identifiers with a cryptographically secure random source. Rotate session state after authentication and privilege changes, expire it according to risk, and revoke it on sign-out, account recovery, or administrative action. For browser cookies, use the framework's secure settings and appropriate `Secure`, `HttpOnly`, and `SameSite` protections.

## Applies when

This rule applies to passwords, federated identity callbacks, MFA, recovery, service credentials, session cookies, bearer tokens, and account lifecycle endpoints. Service-to-service authentication should use workload identities or managed credentials where available.

## Unsafe behavior

- Implementing password or token handling without a well-maintained identity library.
- Applying MFA or rate limits only to the main sign-in page while leaving alternate paths weaker.
- Returning distinct account-not-found and wrong-password responses where account enumeration matters.
- Reusing a pre-authentication session identifier after login or retaining sessions after account recovery.
- Creating session identifiers from timestamps, ordinary random functions, or user data.

## Verify

Test every sign-in and recovery path, including alternate protocols and privileged accounts. Compare responses for known and unknown accounts. Verify credential attack controls, MFA policy, session rotation, expiry, and revocation. Inspect cookie or token configuration and confirm session values are not exposed in URLs, logs, or referrers.

For authorization after identity has been established, see [01. Enforce authorization at trusted boundaries](01-access-control.md).
