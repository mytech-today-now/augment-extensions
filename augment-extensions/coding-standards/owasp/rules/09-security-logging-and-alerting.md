# 09. Record security events without leaking protected data

**OWASP Top 10:** A09:2025 Security Logging and Alerting Failures  
**ASVS:** `v5.0.0-16.1.1`, `v5.0.0-16.2.1`, `v5.0.0-16.3.1`, `v5.0.0-16.3.2`, `v5.0.0-16.3.3`, `v5.0.0-16.3.4`, `v5.0.0-16.4.1`, `v5.0.0-16.4.2`

## Secure behavior

Define which security-relevant events the application records, including authentication outcomes, authorization denials, administrative changes, validation or integrity failures, and unexpected security errors. Include enough consistent context to investigate, such as event type, time, service, outcome, and a privacy-safe correlation identifier.

Encode or structure untrusted values so they cannot forge log records or change their meaning. Exclude passwords, access tokens, secret keys, and unnecessary personal data. Restrict access to logs, protect them from unauthorized alteration or deletion, and define retention and alert routing with the system owner. Alert thresholds and response are operational decisions and should reflect risk and expected event volume.

## Applies when

This rule applies to application security events, audit records, security-relevant exceptions, and telemetry crossing into a logging or alerting system. Follow applicable privacy, retention, and incident response requirements.

## Unsafe behavior

- Logging request bodies or credentials wholesale to simplify debugging.
- Omitting failed authentication or authorization events needed to detect abuse.
- Concatenating raw user-controlled text into line-oriented logs.
- Treating successful log writes as proof that anyone monitors or responds to them.
- Allowing application users or a compromised service to alter protected audit history.

## Verify

Trigger representative successful and denied security events and confirm the intended fields are present. Search logs for secrets and unnecessary personal data. Test newline and delimiter inputs for log forging. Review access controls, integrity protections, retention, and alert ownership. Confirm failures in logging do not expose details or silently disable critical security behavior.

ASVS references here cover logging requirements. Alert delivery and operational response require a separate application and operations decision.
