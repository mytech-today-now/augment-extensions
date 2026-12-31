# Sources

The following direct sources were checked on 2026-12-31. They support the claims identified here. Protocol and product support can change; confirm applicability against the consuming system before implementation. This list is reference material, not a claim that any listed control is configured by Augx.

## Authorization models and architecture

1. [OWASP Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) - Authentication and authorization are distinct; least privilege, deny-by-default, and checking authorization on each request.
2. [OWASP Authorization Patterns Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Patterns_Cheat_Sheet.html) - Policy decision and enforcement roles, resource-boundary placement, and authorization patterns.
3. [NIST SP 800-162, Guide to Attribute Based Access Control](https://csrc.nist.gov/pubs/sp/800/162/upd2/final) - ABAC concepts, subject and object attributes, environment conditions, policy evaluation, and operational considerations.
4. [NIST SP 800-207, Zero Trust Architecture](https://csrc.nist.gov/pubs/sp/800/207/final) - Zero-trust architecture and policy decision and enforcement components. The official record was checked for its current publication status.
5. [Zanzibar: Google's Consistent, Global Authorization System](https://www.usenix.org/system/files/atc19-pang.pdf) - A published relationship-based authorization system and its consistency considerations. This is a system design paper, not a universal implementation requirement.

## Sessions, browser requests, and operational evidence

6. [OWASP Session Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html) - Session identifier generation and protection, rotation, expiry, invalidation, and lifecycle controls.
7. [OWASP Cross-Site Request Forgery Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html) - Browser cookie behavior and defenses for cookie-authenticated state-changing requests.
8. [OWASP Logging Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html) - Security event logging and protection of sensitive values in logs.
9. [NIST SP 800-63B-4, Session Management](https://pages.nist.gov/800-63-4/sp800-63b/session/) - Current Digital Identity Guidelines for session secrets, session lifetime, protected channels, and invalidation.

## Token formats and sender constraints

10. [RFC 6750, OAuth 2.0 Bearer Token Usage](https://datatracker.ietf.org/doc/html/rfc6750) - Bearer tokens can be used by whoever possesses them and require protection in transport and storage. RFC 9700 updates this document.
11. [RFC 7519, JSON Web Token](https://datatracker.ietf.org/doc/html/rfc7519) - JWT format and registered claims. Use RFC 8725 for current JWT best practices.
12. [RFC 8725, JSON Web Token Best Current Practices](https://datatracker.ietf.org/doc/html/rfc8725) - Algorithm verification, issuer and audience handling, and JWT validation pitfalls.
13. [RFC 9700, Best Current Practice for OAuth 2.0 Security](https://datatracker.ietf.org/doc/html/rfc9700) - Current OAuth security recommendations, including the limits and use of sender-constrained tokens.
14. [RFC 8705, OAuth 2.0 Mutual-TLS Client Authentication and Certificate-Bound Access Tokens](https://datatracker.ietf.org/doc/html/rfc8705) - TLS client certificates and certificate-bound access tokens, including their operational prerequisites.
15. [RFC 9449, OAuth 2.0 Demonstrating Proof of Possession](https://datatracker.ietf.org/doc/html/rfc9449) - DPoP proof structure, server responsibilities, replay considerations, and limitations when client code or key material is compromised.

## Applicability

These sources define or discuss different layers. An RFC does not establish that a provider, client library, browser, proxy, or deployment currently supports a feature. Verify that support, configuration, and lifecycle behavior before recommending or enabling a protocol-specific control. The consuming system's current version and threat model remain authoritative.
