# 04. Use approved cryptography and protect secrets

**OWASP Top 10:** A04:2025 Cryptographic Failures  
**ASVS:** `v5.0.0-11.2.1`, `v5.0.0-11.3.2`, `v5.0.0-11.3.3`, `v5.0.0-13.3.1`, `v5.0.0-13.3.2`

## Secure behavior

Use maintained cryptographic libraries and algorithms approved for the application's purpose and policy. Prefer library-managed authenticated encryption for confidentiality and integrity. Use separate keys for separate purposes, and let vetted libraries generate nonces and other required parameters. Do not design a custom cipher, protocol, key derivation, or token format.

Generate secrets with a cryptographically secure random source. Store keys and credentials in a protected secret-management system, grant each service only the access it needs, and define rotation, revocation, backup, and incident response. Protect data in transit and at rest according to its classification and threat model. Never expose secrets through exceptions, telemetry, source control, or client bundles.

## Applies when

This rule applies to passwords, API credentials, session and signing keys, tokens, sensitive records, encrypted backups, and service-to-service connections. Select algorithms and parameters according to current organizational policy and trusted library guidance.

## Unsafe behavior

- Writing custom cryptographic primitives or disabling integrity checks to make decryption succeed.
- Reusing a key or nonce contrary to the selected library's documented requirements.
- Hardcoding secrets or placing long-lived credentials in client-side code.
- Treating encryption as a replacement for access control, data minimization, or key protection.
- Logging raw keys, tokens, passwords, or cryptographic failure details that expose protected data.

## Verify

Trace key creation, storage, access, use, rotation, and revocation. Check that approved libraries and modes are used and that integrity failures are rejected. Review data flows for plaintext exposure and verify authorization independently of encryption. Test secret rotation and denied access using non-production test credentials.

For data classification, retention, and key lifecycle procedures, see [Data Protection Coding Standards](../../data-protection/README.md).
