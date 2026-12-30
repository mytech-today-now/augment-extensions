# Encryption in Transit

Use this rule for sensitive data sent between clients, services, databases, queues, administrative tools, and external processors. Network encryption provides confidentiality and integrity for a transport session only when both endpoint authentication and the path configuration are correct.

## Map each network hop

List caller, receiver, protocol, identity check, TLS termination point, intermediaries, and onward hop. Include outbound calls and internal traffic. A private network, service mesh, API gateway, proxy, VPN, or cloud endpoint is not proof that an application connection is encrypted or that the intended service received it.

Use the consuming project's supported secure transport configuration. For TLS, follow the current [IETF deployment recommendations](../sources.md#transport-security-and-service-identity) for the project's compatibility needs. Do not enable deprecated protocol versions or weaker fallback settings to make a connection succeed without an explicit reviewed exception and migration plan.

## Authenticate the intended peer

- Keep certificate chain and hostname or service-identity verification enabled in clients. Use the platform's maintained TLS implementation and trust configuration.
- Do not use trust-all callbacks, skip certificate checks, accept arbitrary identities, or silently retry over plaintext after a handshake error.
- Do not roll custom certificate parsing or hostname verification. If certificate pinning is required by the project, use its reviewed implementation and plan for rotation and recovery.
- For mutual TLS or workload identity, verify both sides' identity and authorization. Authentication does not replace least-privilege access checks.

RFC 9325 recommends support for TLS 1.3 and preference for it when available, while allowing supported TLS 1.2 deployments to follow its profile. RFC 9525 describes service identity verification. See [sources.md](../sources.md) and verify current project constraints before changing a baseline.

## Understand intermediaries and termination

- Record where encrypted traffic becomes plaintext, which process can inspect it, and whether the next hop is protected independently.
- Configure TLS again from a proxy or gateway to a backend when the threat model requires that hop to be protected. Validate the backend identity too.
- Restrict access to termination configuration, private keys, trust stores, and request inspection facilities.
- Prevent intermediaries from recording request bodies, authorization headers, cookies, sensitive query parameters, or decrypted payloads in logs and traces.
- Consider application-level protection for selected message fields only when endpoint intermediaries are outside the trust boundary and the design can manage keys, replay, validation, and failure behavior.

## Prevent downgrade and credential leakage

- Fail closed when a protected connection cannot be established. Alert through a safe diagnostic event and do not lower protocol settings automatically.
- Do not put credentials, tokens, or sensitive data in URLs. URLs can be copied into browser history, proxy logs, referrers, telemetry, and diagnostics.
- Review redirects, retries, alternate endpoints, database connection strings, and message broker clients to ensure a fallback cannot cross to an unprotected route.

## Review evidence

Review the client library configuration, deployed protocol profile, certificate and service-identity checks, all TLS termination hops, redirect and retry behavior, and redaction of diagnostic output. Use a controlled test that rejects an untrusted or wrong-identity peer. A successful connection to one endpoint does not prove every route is protected.
