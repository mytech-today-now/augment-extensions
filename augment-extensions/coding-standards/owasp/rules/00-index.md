# OWASP Secure Coding Rules Index

Use these rules as implementation guidance. The coverage map points from each OWASP Top 10:2025 category to an actionable rule and relevant ASVS v5.0.0 requirements. See [sources.md](../sources.md) for the dated source record, official links, and mapping basis.

## Coverage

| Top 10:2025 category | Rule | ASVS v5.0.0 references |
|---|---|---|
| A01 Broken Access Control | [01 Access Control](01-access-control.md) | `v5.0.0-8.2.1`, `v5.0.0-8.2.2`, `v5.0.0-8.2.3` |
| A02 Security Misconfiguration | [02 Secure Configuration](02-secure-configuration.md) | `v5.0.0-13.2.2`, `v5.0.0-13.2.4`, `v5.0.0-13.2.6`, `v5.0.0-13.3.1`, `v5.0.0-15.2.3` |
| A03 Software Supply Chain Failures | [03 Software Supply Chain](03-software-supply-chain.md) | `v5.0.0-15.1.2`, `v5.0.0-15.2.1`, `v5.0.0-15.2.4`, `v5.0.0-15.2.5` |
| A04 Cryptographic Failures | [04 Cryptography and Secrets](04-cryptography-and-secrets.md) | `v5.0.0-11.2.1`, `v5.0.0-11.3.2`, `v5.0.0-11.3.3`, `v5.0.0-13.3.1`, `v5.0.0-13.3.2` |
| A05 Injection | [05 Injection and Output](05-injection-and-output.md) | `v5.0.0-1.2.1`, `v5.0.0-1.2.2`, `v5.0.0-1.2.4`, `v5.0.0-1.2.5`, `v5.0.0-1.3.1`, `v5.0.0-1.3.6`, `v5.0.0-1.3.7`, `v5.0.0-1.5.2` |
| A06 Insecure Design | [06 Secure Design](06-secure-design.md) | `v5.0.0-2.2.1`, `v5.0.0-2.2.2`, `v5.0.0-2.3.1`, `v5.0.0-2.3.2`, `v5.0.0-2.3.3`, `v5.0.0-2.3.4`, `v5.0.0-2.4.1` |
| A07 Authentication Failures | [07 Authentication and Sessions](07-authentication-and-sessions.md) | `v5.0.0-6.3.1`, `v5.0.0-6.3.3`, `v5.0.0-6.3.4`, `v5.0.0-6.3.8`, `v5.0.0-7.2.3` |
| A08 Software or Data Integrity Failures | [08 Integrity](08-integrity.md) | `v5.0.0-9.1.1`, `v5.0.0-9.1.2`, `v5.0.0-15.1.2`, `v5.0.0-15.2.4`, `v5.0.0-15.3.3` |
| A09 Security Logging and Alerting Failures | [09 Security Logging and Alerting](09-security-logging-and-alerting.md) | `v5.0.0-16.1.1`, `v5.0.0-16.2.1`, `v5.0.0-16.3.1`, `v5.0.0-16.3.2`, `v5.0.0-16.3.3`, `v5.0.0-16.3.4`, `v5.0.0-16.4.1`, `v5.0.0-16.4.2` |
| A10 Mishandling of Exceptional Conditions | [10 Exceptional Conditions](10-exceptional-conditions.md) | `v5.0.0-2.3.3`, `v5.0.0-2.4.1`, `v5.0.0-16.5.1`, `v5.0.0-16.5.2`, `v5.0.0-16.5.3`, `v5.0.0-16.5.4` |

## Apply the guidance

1. Trace user and system data across trusted boundaries, code paths, dependencies, configuration, and storage before selecting a rule.
2. Follow the relevant rule's secure behavior and boundary. Keep technology choices and policy aligned with the consuming project.
3. Verify implementation and failure paths. The presence of a library, setting, test, or policy file alone does not prove intended behavior.
4. Recheck official sources before updating a release or requirement mapping. This coverage table is a navigation aid, not an OWASP-published crosswalk.

Related responsibilities remain in [general security guidance](../../../domain-rules/security/README.md), [Data Protection Coding Standards](../../data-protection/README.md), [Access Control Coding Standards](../../access-control/README.md), [authorization domain guidance](../../../domain-rules/access-control/README.md), and [OWASP ASVS Review Guidance](../../../domain-rules/owasp-asvs/README.md). These links do not make this module an assessment or certification.
