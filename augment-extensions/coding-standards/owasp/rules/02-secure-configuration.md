# 02. Make configuration explicit and restrictive

**OWASP Top 10:** A02:2025 Security Misconfiguration  
**ASVS:** `v5.0.0-13.2.2`, `v5.0.0-13.2.4`, `v5.0.0-13.2.6`, `v5.0.0-13.3.1`, `v5.0.0-15.2.3`

## Secure behavior

Define production configuration explicitly and validate required values at startup. Choose restrictive defaults for permissions, network exposure, feature flags, and error behavior. Run each service with only the permissions it needs. Limit outbound connections to required destinations and set connection, response, and operation timeouts. Bound retries and concurrent work.

Keep secrets in an approved secret store or protected runtime injection mechanism. Do not commit them, put them in source-controlled defaults, or include them in diagnostics. Disable debug endpoints, sample accounts, test routes, and unused functionality in production. Configuration changes must be reviewable and scoped to the intended environment.

## Applies when

This rule applies to application startup, deployment manifests, framework and middleware settings, network clients, feature flags, service identities, and production-only behavior. A platform may provide defaults, but the application should verify the assumptions it relies on.

## Unsafe behavior

- Treating a missing security-sensitive setting as permission to continue with a permissive default.
- Running with administrator or shared service credentials for convenience.
- Making unrestricted server-side requests or leaving network clients without timeouts.
- Leaving debug, setup, sample, or diagnostic routes available without an explicit production need.
- Storing credentials in source, logs, images, or generated artifacts.

## Verify

Review the effective production configuration, not only example files. Start with missing or malformed required values and confirm the service fails safely. Inspect runtime service permissions and outbound destinations. Exercise timeout and retry behavior. Search build outputs and logs for secret values, and confirm unused routes and debug modes are disabled.

For data classification, storage, retention, and key lifecycle details, see [Data Protection Coding Standards](../../data-protection/README.md).
