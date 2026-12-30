# Data Protection Coding Standards

Version 1.0.0 provides project-agnostic, cross-language guidance for handling sensitive data across its lifecycle. It connects data purpose and sensitivity to storage, network, key, token, retention, deletion, and diagnostic decisions.

## Overview

Use these rules during design, implementation, review, and incident response when software collects, stores, transforms, transmits, logs, or deletes data. The module does not set a company classification scheme, select a universal provider or algorithm, enforce controls, or establish regulatory compliance. The consuming project's approved policy, architecture, technologies, and supported versions remain authoritative.

The guidance treats backups, replicas, caches, queues, temporary files, analytics, traces, crash reports, and test data as possible copies with their own access and retention boundaries. Reviewers should verify actual configuration and evidence instead of inferring protection from a provider name, framework default, token format, delete response, or linked module.

## Installation

Link the module with the existing Augx workflow:

```bash
augx link coding-standards/data-protection
```

It can also be searched and inspected without linking:

```bash
augx search data-protection
augx show coding-standards/data-protection
augx gui
```

## Usage

1. Trace each data type by purpose, sensitivity, owners, trust boundary, and retention before selecting controls.
2. Apply the consuming project's own labels and requirements. If they are not defined, record the gap for the responsible owner instead of inventing policy.
3. Read the rules relevant to the data path and verify the actual runtime, storage, key, logging, and deletion boundaries.
4. Reassess copies and derived data, including backups, queues, logs, test fixtures, exports, and third-party processing.
5. Record unresolved provider limitations and avoid claims that exceed available evidence.

## Contents

- [Classification and handling](rules/01-classification-and-handling.md): purpose, minimization, trust boundaries, derived data, copies, and test data.
- [Encryption at rest](rules/02-encryption-at-rest.md): storage surfaces, protection boundaries, implementation choices, and review evidence.
- [Encryption in transit](rules/03-encryption-in-transit.md): secure transport, endpoint identity, intermediaries, and downgrade risks.
- [Key management](rules/04-key-management.md): key protection, access, rotation, recovery, revocation, and compromise response.
- [Tokenization and derived identifiers](rules/05-tokenization-and-derived-identifiers.md): differences between tokenization, encryption, hashing, and redaction.
- [Retention and secure deletion](rules/06-retention-and-secure-deletion.md): copies, holds, backup windows, provider limits, and evidence of sanitization.
- [Logging hygiene](rules/07-logging-hygiene.md): logs, traces, metrics, exceptions, crash reports, and debug output.
- [Examples](examples/README.md): fictional review scenarios with synthetic identifiers and values.
- [References](sources.md): authoritative transport, key-management, media-sanitization, and logging guidance.

## Relationship to other modules

This module provides general data lifecycle guidance. Language-specific modules remain authoritative for language APIs. Cloud and platform modules remain authoritative for provider-specific resource and identity behavior. General security and incident-response modules cover broader security practices and incident handling. Link only the guidance relevant to the consuming project.

## Source policy

Transport and service identity recommendations reference IETF RFCs. Key lifecycle and media sanitization references use NIST publications, including the current Revision 2 of SP 800-88. Logging guidance links to OWASP. See [sources.md](sources.md) for the scope and date checked. References do not imply compliance, and readers must confirm current project and provider documentation.

## Character count

Character Count: ~43,116

The count covers every file in this module, including metadata, documentation, rules, and examples. `module.json` and `metadata.json` must declare the same verified total.

## Changelog

See [CHANGELOG.md](CHANGELOG.md).
