# Token Security and Binding

Tokens carry authority between components. Validate a token for its intended use, then authorize the current action and resource.

## Define the token contract

For each token type, document issuer, subject or client, audience, scope, expiry, renewal, transport, storage, and revocation. Do not accept a token for a different audience or protocol role, or use an identity token as an API token without explicit protocol support.

For JWTs, use a maintained library and explicit algorithm allowlist. Validate integrity, issuer, audience, expiry, applicable not-before time, token type, and required claims before use. Do not trust an unverified header or payload to choose a key, algorithm, issuer, or policy. Keep authorization claims narrow and account for changes after issuance.

Opaque tokens also need controlled lookup, audience and scope checks, expiry, storage protection, and revocation. Prefer supported formats and maintained validators.

## Limit bearer-token exposure and replay

A bearer token can be used by whoever possesses it. Protect it with TLS and keep it out of URLs, logs, telemetry, source control, avoidable browser storage, and errors. Follow RFC 9700 and the consuming system's supported token profile.

Set token lifetimes to match risk and revocation needs. Rotate refresh credentials and revoke on logout, compromise, or account disablement. Restrict key access, assign ownership, plan rotation, and test compromise procedures, including any overlap period.

Use protocol-appropriate replay defenses. Idempotency keys limit duplicate effects but do not prove possession. Nonces, timestamps, proof identifiers, and replay caches require correct client and server support.

Before adopting sender constraint:

- Confirm the authorization server, resource server, client, TLS termination, and proxies support the same binding profile.
- Protect the bound key and document its creation, storage, rotation, revocation, and recovery.
- Test valid use, missing or mismatched keys, stale or repeated proofs, rotation, revocation, and loss of required infrastructure.
- Keep ordinary authorization checks for the subject, action, resource, and current policy state.

## Understand sender-constrained approaches

Sender constraint limits a stolen token only when the attacker lacks its bound key. It does not replace authentication, resource authorization, secure client code, or key custody. Confirm support across servers, client, proxies, and deployment.

### Demonstrating Proof of Possession (DPoP)

OAuth DPoP uses a client-held signing key and a per-request proof. Authorization and resource servers validate the proof and token binding. Proofs cover request method and target URI and use freshness and unique identifiers; servers need appropriate nonce and replay handling.

The client protects the key and creates proofs for requests and server challenges. Servers validate token binding, endpoint, timing, and replay state. DPoP needs compatible clients and servers, does not sign arbitrary bodies, and cannot protect a client or key controlled by an attacker.

### Mutual-TLS certificate-bound access tokens

OAuth mutual TLS can bind a token to a client certificate. The authorization server issues the binding and the resource server checks the certificate on the protected-resource TLS connection. Clients, both servers, certificates, rotation, TLS termination, and proxies must share the same model.

This limits replay of a stolen token by a party that lacks the certificate's private key, but not replay by a compromised client or key holder. It requires mutual-TLS support and certificate lifecycle operations, may not fit browsers or shared TLS termination, and needs a token refresh plan for certificate rotation.

### Do not confuse context with proof

An IP address, device label, user-agent value, static claim, or network location is not a cryptographic proof that the token holder controls a key. Treat such information as context with the stability, privacy, and spoofing limits described in the session rules. Binding a token to a client key also does not prove which human is using the client or whether that subject may access the requested resource.

## Token tests

Test invalid claims, signatures, algorithms, expiry, revocation, rotation, replay, missing or mismatched keys, and unsupported required binding. Check that tokens and keys do not appear in logs, URLs, or errors.
