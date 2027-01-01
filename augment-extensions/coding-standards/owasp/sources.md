# OWASP Sources and Mappings

Source check date: 2026-12-31

## Versions checked

- **OWASP Top 10:2025** is the latest released Top 10 shown by the official [OWASP Top 10 site](https://top10.owasp.org/2025/) on the check date. OWASP presents it as an awareness document for developers and web application security.
- **OWASP ASVS v5.0.0** is the latest stable ASVS release shown by the official [ASVS downloads page](https://asvs.owasp.org/downloads/) and [ASVS v5.0.0 release](https://github.com/OWASP/ASVS/releases/tag/v5.0.0_release) on the check date. The selected immutable source is tag `v5.0.0_release`. The moving `master` branch is bleeding edge and is not used for these mappings.
- ASVS references use the version-qualified format `v<version>-<chapter>.<section>.<requirement>`, with a lowercase `v`, for example `v5.0.0-1.2.4`. Requirement identifiers can change between releases, so the version is part of every reference.

## Primary sources

| Source | URL | Use |
|---|---|---|
| OWASP Top 10:2025 overview | [top10.owasp.org/2025](https://top10.owasp.org/2025/) | Current category names and awareness-taxonomy scope. |
| A01:2025 Broken Access Control | [official category](https://top10.owasp.org/2025/A01_2025-Broken_Access_Control/) | Category description and implementation context. |
| A02:2025 Security Misconfiguration | [official category](https://top10.owasp.org/2025/A02_2025-Security_Misconfiguration/) | Category description and implementation context. |
| A03:2025 Software Supply Chain Failures | [official category](https://top10.owasp.org/2025/A03_2025-Software_Supply_Chain_Failures/) | Category description and implementation context. |
| A04:2025 Cryptographic Failures | [official category](https://top10.owasp.org/2025/A04_2025-Cryptographic_Failures/) | Category description and implementation context. |
| A05:2025 Injection | [official category](https://top10.owasp.org/2025/A05_2025-Injection/) | Category description and implementation context. |
| A06:2025 Insecure Design | [official category](https://top10.owasp.org/2025/A06_2025-Insecure_Design/) | Category description and implementation context. |
| A07:2025 Authentication Failures | [official category](https://top10.owasp.org/2025/A07_2025-Authentication_Failures/) | Category description and implementation context. |
| A08:2025 Software or Data Integrity Failures | [official category](https://top10.owasp.org/2025/A08_2025-Software_or_Data_Integrity_Failures/) | Category description and implementation context. |
| A09:2025 Security Logging and Alerting Failures | [official category](https://top10.owasp.org/2025/A09_2025-Security_Logging_and_Alerting_Failures/) | Category description and implementation context. |
| A10:2025 Mishandling of Exceptional Conditions | [official category](https://top10.owasp.org/2025/A10_2025-Mishandling_of_Exceptional_Conditions/) | Category description and implementation context. |
| ASVS project | [asvs.owasp.org](https://asvs.owasp.org/) | Project purpose, release links, and identifier guidance. |
| ASVS downloads | [asvs.owasp.org/downloads](https://asvs.owasp.org/downloads/) | Current stable release and English release materials. |
| ASVS 5.0.0 release | [GitHub release tag](https://github.com/OWASP/ASVS/releases/tag/v5.0.0_release) | Immutable stable-release identity and release materials. |
| ASVS 5.0.0 requirements | [tagged English JSON](https://raw.githubusercontent.com/OWASP/ASVS/v5.0.0_release/5.0/docs_en/OWASP_Application_Security_Verification_Standard_5.0.0_en.json) | Requirement identifiers and descriptions used to check mappings. |
| ASVS identifier format | [v5.0.0 introduction](https://github.com/OWASP/ASVS/blob/v5.0.0_release/5.0/en/0x03-What-is-the-ASVS.md) | Version-qualified requirement reference format. |

ASVS source content is licensed under [CC BY-SA 4.0](https://github.com/OWASP/ASVS/tree/v5.0.0_release). This module uses original wording and links to the standard rather than reproducing substantial requirement text.

## Mapping basis and limits

Each rule's ASVS references were selected by comparing the rule's secure implementation behavior with the identifier and description in the tagged v5.0.0 English requirements JSON. The OWASP Top 10 categories are mapped to relevant implementation topics for navigation. OWASP does not publish this module's category-to-requirement mapping. A requirement may support more than one category, and no claim is made that every requirement maps to every category. A missing direct mapping is not filled with an unrelated requirement merely to make a table look complete.

The Top 10 is an awareness taxonomy. ASVS provides verifiable requirements. Neither standard nor this module is a certification, a complete security program, or proof that an application is secure. The consuming project's selected scope and policy remain authoritative.

## Top 10 coverage and ASVS mapping

| Top 10:2025 category | Rule | Version-qualified ASVS references | Mapping basis |
|---|---|---|---|
| A01 Broken Access Control | [01](rules/01-access-control.md) | `v5.0.0-8.2.1`, `v5.0.0-8.2.2`, `v5.0.0-8.2.3` | Function, data-item, and field authorization at trusted boundaries. |
| A02 Security Misconfiguration | [02](rules/02-secure-configuration.md) | `v5.0.0-13.2.2`, `v5.0.0-13.2.4`, `v5.0.0-13.2.6`, `v5.0.0-13.3.1`, `v5.0.0-15.2.3` | Least privilege, outbound allowlists, bounded connections, secret handling, and removal of unneeded production functionality. |
| A03 Software Supply Chain Failures | [03](rules/03-software-supply-chain.md) | `v5.0.0-15.1.2`, `v5.0.0-15.2.1`, `v5.0.0-15.2.4`, `v5.0.0-15.2.5` | Component inventory, remediation, trusted sources, dependency confusion, and containment of risky components. |
| A04 Cryptographic Failures | [04](rules/04-cryptography-and-secrets.md) | `v5.0.0-11.2.1`, `v5.0.0-11.3.2`, `v5.0.0-11.3.3`, `v5.0.0-13.3.1`, `v5.0.0-13.3.2` | Vetted primitives, approved modes, integrity protection, secret management, and least-privilege secret access. |
| A05 Injection | [05](rules/05-injection-and-output.md) | `v5.0.0-1.2.1`, `v5.0.0-1.2.2`, `v5.0.0-1.2.4`, `v5.0.0-1.2.5`, `v5.0.0-1.3.1`, `v5.0.0-1.3.6`, `v5.0.0-1.3.7`, `v5.0.0-1.5.2` | Contextual output handling, structured query and process boundaries, sanitization where rendering is required, SSRF, templates, and deserialization. |
| A06 Insecure Design | [06](rules/06-secure-design.md) | `v5.0.0-2.2.1`, `v5.0.0-2.2.2`, `v5.0.0-2.3.1`, `v5.0.0-2.3.2`, `v5.0.0-2.3.3`, `v5.0.0-2.3.4`, `v5.0.0-2.4.1` | Trusted validation, ordered flows, business limits, atomicity, concurrency, and anti-automation. |
| A07 Authentication Failures | [07](rules/07-authentication-and-sessions.md) | `v5.0.0-6.3.1`, `v5.0.0-6.3.3`, `v5.0.0-6.3.4`, `v5.0.0-6.3.8`, `v5.0.0-7.2.3` | Credential-attack defenses, authentication strength, consistent paths, enumeration resistance, and unpredictable session tokens. |
| A08 Software or Data Integrity Failures | [08](rules/08-integrity.md) | `v5.0.0-9.1.1`, `v5.0.0-9.1.2`, `v5.0.0-15.1.2`, `v5.0.0-15.2.4`, `v5.0.0-15.3.3` | Token integrity and algorithm restrictions, component provenance, trusted package sources, and mass-assignment controls. |
| A09 Security Logging and Alerting Failures | [09](rules/09-security-logging-and-alerting.md) | `v5.0.0-16.1.1`, `v5.0.0-16.2.1`, `v5.0.0-16.3.1`, `v5.0.0-16.3.2`, `v5.0.0-16.3.3`, `v5.0.0-16.3.4`, `v5.0.0-16.4.1`, `v5.0.0-16.4.2` | Security event coverage, useful metadata, safe encoding, and log protection. Alert routing remains an application and operations decision. |
| A10 Mishandling of Exceptional Conditions | [10](rules/10-exceptional-conditions.md) | `v5.0.0-2.3.3`, `v5.0.0-2.4.1`, `v5.0.0-16.5.1`, `v5.0.0-16.5.2`, `v5.0.0-16.5.3`, `v5.0.0-16.5.4` | Atomic operations, bounded resource use, safe errors, external failure behavior, and fail-secure exception handling. |

The complete list of identifiers in the selected release was checked against the tagged source. The deterministic test inventory is `cli/src/commands/__tests__/fixtures/owasp-asvs-5.0.0-identifiers.json`; tests verify every rule reference exists there and every mapping is version-qualified.
