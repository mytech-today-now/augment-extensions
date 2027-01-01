# OWASP Vulnerable and Fixed Examples Specification

## Purpose

Provides source-backed, side-by-side application security examples that teach how specific trust-boundary failures arise and how context-appropriate controls change safe synthetic outcomes.

## Requirements

### Requirement: OWASP examples provide complete vulnerable-to-fixed comparisons

The module SHALL include SQL injection, OS command injection, broken object-level access control, and cross-site scripting examples with current OWASP category mappings, authoritative references, and safe synthetic verification cases.

#### Scenario: Reader compares an issue and its mitigation
- **WHEN** a reader opens any required issue example
- **THEN** it identifies the application context and trust boundary, marks the unsafe snippet as educational, explains the weakness, shows a fixed snippet and its limits, and gives a synthetic verification case with supporting primary references

#### Scenario: Reader checks current OWASP terminology
- **WHEN** a reader consults the module's OWASP mapping
- **THEN** SQL injection, OS command injection, and cross-site scripting are mapped to A05:2025 Injection, and broken object-level access control is mapped to A01:2025 Broken Access Control
- **AND** the module states its review date and explains that its examples are selective awareness guidance, not a complete Top 10 coverage claim

### Requirement: Examples remain static educational guidance

The module SHALL expose only static, clearly labeled educational content and SHALL NOT require a vulnerable service, live target, credentials, network access, destructive payload, or unsafe snippet execution.

#### Scenario: Reader browses or verifies examples
- **WHEN** the module is searched, validated, or browsed through Augx
- **THEN** its declared Markdown assets are displayed as static text and any verification uses only synthetic local cases without executing vulnerable code
