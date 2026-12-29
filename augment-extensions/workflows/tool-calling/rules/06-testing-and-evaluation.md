# Testing and Evaluation

Test the complete observable call lifecycle, including negative cases and recovery. A prompt-only demonstration or schema-validation unit test cannot establish that the trusted dispatcher enforces policy.

## Cover contract and policy boundaries

Use contract tests for valid calls, missing and unexpected fields, invalid types and formats, out-of-range values, malformed encodings, oversized payloads, and stale or unknown tool definitions. Assert that invalid proposals never reach a handler.

```text
case: schema_valid = true, trusted_policy_allows = false
expect: outcome = denied, handler_calls = 0, side_effects = 0
```

Test authorization separately from schema validity. Include permitted and denied principals, objects, tenants, capabilities, and policy changes. Verify that model-provided role names, approvals, tool definitions, or capability claims cannot alter trusted context. Assert that denied calls produce no side effect.

## Exercise execution and recovery

Use deterministic mocks or local fakes to test:

- Dependency unavailable, transient failure, permanent failure, timeout before dispatch, and timeout after dispatch.
- Cancellation before and during execution, including the case where an external effect may continue.
- Retries, backoff policy, repeated proposals, idempotency-key reuse, concurrency bounds, and deadline enforcement.
- Partial effects, crash or restart between steps, reconciliation, compensation, and uncertain outcomes.
- Bounded tool output and malicious instruction-like content returned as data.

For command, path, network, and deserialization boundaries, test the controls that apply to the actual tool. Include inputs representing shell metacharacters, traversal attempts, disallowed destinations or redirects, malformed serialized values, excessive nesting, and symlink or ownership changes where relevant. Use an isolated fixture and harmless synthetic data. Do not send probes to real services or use destructive commands as tests.

## Verify telemetry and completion claims

Test that structured records correlate the call lifecycle and distinguish requested, denied, failed, timed out, cancelled, uncertain, executed, and verified states as applicable. Put sentinel secrets in synthetic arguments and output, then assert they are absent from logs, public errors, and later model input unless a documented policy explicitly permits a protected field. Test log encoding against control characters and oversized strings.

Require an independent assertion for any claim marked verified. A test that sees a mocked success response must not pass a check intended to prove a persisted or externally visible state change.

## Separate evidence levels

Contract tests prove behavior of the tested code and fixtures. Integration tests prove that the selected components interact as exercised. Evaluation cases can measure observable selection, recovery, and policy outcomes across representative inputs. None alone proves production safety, current provider behavior, production policy configuration, infrastructure isolation, or deployment correctness. Record those evidence boundaries in the review.
