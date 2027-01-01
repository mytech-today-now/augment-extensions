# 10. Handle failures safely and predictably

**OWASP Top 10:** A10:2025 Mishandling of Exceptional Conditions  
**ASVS:** `v5.0.0-2.3.3`, `v5.0.0-2.4.1`, `v5.0.0-16.5.1`, `v5.0.0-16.5.2`, `v5.0.0-16.5.3`, `v5.0.0-16.5.4`

## Secure behavior

Define safe behavior for errors, timeouts, unavailable dependencies, malformed responses, and resource exhaustion. Fail closed when a failure prevents a trustworthy authorization, integrity, or policy decision. Keep user-facing errors generic while recording appropriate diagnostic context in protected logs. Do not return internal stack traces, queries, paths, secrets, or dependency response bodies to untrusted callers.

Use explicit timeouts and bounded retries with backoff where retries are safe. Avoid retrying non-idempotent operations without an idempotency mechanism. Release resources and roll back incomplete state changes. A last-resort exception handler should preserve a safe response and avoid hiding the failure from operators.

## Applies when

This rule applies to request handlers, asynchronous jobs, external service calls, database transactions, parsers, validation, and process-wide error handlers.

## Unsafe behavior

- Catching all exceptions and returning success, empty data, or an allow decision.
- Exposing raw exception messages or stack traces to users.
- Retrying forever or retrying non-idempotent work without protection from duplication.
- Continuing with a partial write after a transaction or integrity check fails.
- Treating a failed logging or policy dependency as if the required control succeeded.

## Verify

Inject expected failures at each external and persistence boundary. Confirm caller responses are generic, protected logs retain useful context, transactions roll back, and authorization or integrity uncertainty denies the operation. Verify timeout, retry, cancellation, and cleanup behavior under bounded test conditions. Confirm a final error handler does not turn failure into success.

For event selection and safe diagnostic content, see [09. Record security events without leaking protected data](09-security-logging-and-alerting.md).
