# OWASP Secure Coding Standards

Canonical module ID: `coding-standards/owasp`.

## Overview

This project-agnostic coding standards module turns the OWASP Top 10:2025 awareness categories and relevant ASVS v5.0.0 requirements into practical implementation rules. It describes secure behavior, applicable boundaries, common unsafe patterns, and ways to verify code and configuration.

The official sources checked on 2026-12-31 identify Top 10:2025 as the current Top 10 release and ASVS 5.0.0 as the latest stable ASVS release. See [sources.md](sources.md) for source URLs, exact versions, access date, category coverage, and mapping basis. Recheck the official sources when updating this module because releases and identifiers can change.

## Scope and boundaries

- Start with the [rule index](rules/00-index.md) and select rules that match the system's actual trust boundaries and behavior.
- The consuming project's supported languages, frameworks, identity systems, cryptographic libraries, deployment settings, and security policy remain authoritative.
- The OWASP Top 10 is an awareness taxonomy. ASVS is a set of verifiable requirements. This module is not a certification, complete security program, scanner, compliance product, or proof that an application is secure.
- Examples are short and illustrative. They do not imply exhaustive support for a language, framework, or library.
- This module provides static guidance. It does not enforce controls, perform an assessment, or establish compliance.

Related modules have separate responsibilities: [general security guidance](../../domain-rules/security/README.md) covers broader security topics; [Data Protection Coding Standards](../data-protection/README.md) covers data handling and key lifecycle; [Access Control Coding Standards](../access-control/README.md) and [authorization domain guidance](../../domain-rules/access-control/README.md) cover policy models and lifecycle; and [OWASP ASVS Review Guidance](../../domain-rules/owasp-asvs/README.md) covers review scope and evidence. This module focuses on implementation rules and source mappings.

## Contents

### Rules

- [Index and coverage map](rules/00-index.md)
- [A01:2025 Broken Access Control](rules/01-access-control.md)
- [A02:2025 Security Misconfiguration](rules/02-secure-configuration.md)
- [A03:2025 Software Supply Chain Failures](rules/03-software-supply-chain.md)
- [A04:2025 Cryptographic Failures](rules/04-cryptography-and-secrets.md)
- [A05:2025 Injection](rules/05-injection-and-output.md)
- [A06:2025 Insecure Design](rules/06-secure-design.md)
- [A07:2025 Authentication Failures](rules/07-authentication-and-sessions.md)
- [A08:2025 Software or Data Integrity Failures](rules/08-integrity.md)
- [A09:2025 Security Logging and Alerting Failures](rules/09-security-logging-and-alerting.md)
- [A10:2025 Mishandling of Exceptional Conditions](rules/10-exceptional-conditions.md)

### Examples

- [Example guide](examples/README.md)
- [Secure boundary patterns](examples/secure-boundary-patterns.md)

## Usage and installation

The module contains static guidance. It adds no runtime dependency or security control.

```sh
augx search "OWASP secure coding"
augx show coding-standards/owasp
augx show coding-standards/owasp README.md
augx validate coding-standards/owasp
augx link coding-standards/owasp
augx list --linked
augx unlink coding-standards/owasp
```

In `augx gui`, search for OWASP, open module details, and browse its declared Markdown assets. Browsing displays text and does not execute examples or contact OWASP.

## Sources and limits

The rules paraphrase relevant security behaviors and link to official OWASP material. They do not reproduce substantial standard text or claim every ASVS requirement applies to every application. The Top 10 to ASVS links in [sources.md](sources.md) are this module's topical navigation map, not an OWASP-published crosswalk.

## Character Count

- Module version: 1.0.0
- OWASP sources checked: Top 10:2025 and ASVS v5.0.0
- Checked on: 2026-12-31
- Character Count: ~45,475 characters

See [CHANGELOG.md](CHANGELOG.md) for module changes and [sources.md](sources.md) for the dated source record.
