# 08. Verify integrity before trusting data or executable inputs

**OWASP Top 10:** A08:2025 Software or Data Integrity Failures  
**ASVS:** `v5.0.0-9.1.1`, `v5.0.0-9.1.2`, `v5.0.0-15.1.2`, `v5.0.0-15.2.4`, `v5.0.0-15.3.3`

## Secure behavior

Verify authenticity and integrity before accepting signed or MAC-protected tokens, updates, configuration, or other data whose source must be trusted. Pin allowed algorithms and key identifiers in trusted configuration. Reject invalid, expired, ambiguous, or unsupported values. Never select a verification algorithm based solely on an untrusted token header.

For update and build flows, verify the artifact against an expected trusted source and preserve provenance through deployment. For object binding, define the fields a caller may set and reject or ignore privileged properties such as owner, role, tenant, price, or approval state unless the trusted workflow explicitly authorizes the change.

## Applies when

This rule applies to signed tokens, webhooks, downloaded updates, serialized state, package and build artifacts, configuration imports, and request binding to persistent models.

## Unsafe behavior

- Accepting a token after disabling signature verification or allowing a caller-selected algorithm.
- Treating an unkeyed hash as proof of who produced data.
- Trusting a package or update because it came from an encrypted connection without verifying expected provenance.
- Binding an entire request body directly onto a privileged persistence model.
- Reprocessing stale or replayed messages where the operation is intended to be unique.

## Verify

Test invalid signatures, unexpected algorithms, unknown keys, expired and replayed messages, and altered payloads. Confirm artifact provenance is checked against trusted expectations. Send extra privileged fields during create and update operations and verify they cannot change protected properties. Review signature and key rotation paths.

For dependency inventory, registry, and build pipeline controls, see [03. Control software and build inputs](03-software-supply-chain.md).
