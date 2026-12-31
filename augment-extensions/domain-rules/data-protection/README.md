# Privacy Engineering and Data Protection

Project-agnostic guidance for designing, reviewing, and governing personal-data processing across a product lifecycle. Canonical module ID: `domain-rules/data-protection`.

## Overview

Use this module to connect a stated purpose to data collection, use, sharing, access, retention, deletion, and incident readiness. It helps teams find privacy risks early, map where data and derived copies travel, ask whether each field is necessary, and record decisions for review.

The guidance is static. Linking, searching, showing, or browsing it does not contact a provider, execute an example, process real personal data, install dependencies, or change an external system. Examples contain fictional labels and are not compliance templates.

This module is not legal advice, a privacy impact assessment, a security standard, or an incident-response plan. Applicability depends on facts such as location, organizational roles, data type, purpose, contracts, and current law. Ask qualified privacy counsel or the accountable privacy owner to resolve legal questions. Do not treat a source or this module as proof of compliance.

## Module boundaries

- [`coding-standards/data-protection`](../../coding-standards/data-protection/README.md) focuses on implementation practices for classification, encryption, key management, tokenization, secure deletion, and logging. This module focuses on processing purpose, governance, data-subject workflows, third parties, transfers, and lifecycle decisions.
- [`domain-rules/security`](../security/README.md) covers broader security practices. Use it for security architecture and controls; this module connects privacy risks and processing choices to those controls.
- [`domain-rules/database`](../database/README.md) covers database design and operation. This module follows information across databases, backups, caches, analytics, logs, exports, vendors, and deletion paths.
- Existing legal, contractual, organizational, and product policies remain authoritative for the consuming project.

## Contents

- [Rules](#rules)
- [Examples](#examples)
- [Official sources](#official-sources)
- [Validation limits](#validation-limits)

## Installation and use

```sh
augx search privacy engineering
augx show domain-rules/data-protection
augx validate domain-rules/data-protection
augx link domain-rules/data-protection
augx list --linked
augx unlink domain-rules/data-protection
```

In `augx gui`, search for privacy engineering or data minimization, open the canonical module, and browse its README, rules, sources, and examples as static text. Linking only adds the selected guidance to the consuming project's existing Augx configuration.

## Rules

- [Purpose, ownership, and privacy by design](rules/01-purpose-ownership-and-privacy-by-design.md): define the purpose, owners, affected people, early review gates, safe defaults, and risk assessment.
- [Data inventory, purpose, and minimization](rules/02-data-inventory-purpose-and-minimization.md): map collection and copies, challenge unnecessary fields and precision, and assess reuse.
- [Classification, identifiability, and access](rules/03-classification-identifiability-and-access.md): classify contextually, limit access, handle sensitive data, and assess pseudonymization and anonymization claims.
- [Retention and defensible deletion](rules/04-retention-and-defensible-deletion.md): set project-approved retention triggers, manage holds and copies, and keep minimal deletion evidence.
- [Sharing, transfers, and data-subject requests](rules/05-sharing-transfers-and-data-subject-requests.md): review processors, subprocessors, locations, onward use, transfer questions, and rights workflows.
- [Breach readiness and coordination](rules/06-breach-readiness-and-coordination.md): prepare, detect, triage, contain, preserve evidence, escalate, communicate, recover, and learn.
- [Governance, evidence, and periodic review](rules/07-governance-evidence-and-periodic-review.md): distinguish obligations, record decisions, verify controls, and revisit changes without collecting unnecessary evidence.

## Examples

The [examples guide](examples/README.md) describes two short, fictional review worksheets. They contain synthetic identifiers and no personal records, credentials, live endpoints, or executable actions. Adapt the questions to local policy and obtain the required owner review.

## Official sources

The [source list](sources.md) records direct official references, topic and jurisdiction boundaries, and the date checked. It distinguishes binding law from voluntary frameworks and regulator guidance. Legal and regulatory material can change; verify the current primary source and obtain qualified advice before applying it to a project.

## Validation limits

`augx validate`, CLI discovery, scripted GUI checks, and installed-package verification check static files and local workflows. They do not determine legal applicability, assess an actual data flow, contact a provider, prove a consuming project's controls, or establish compliance. Examples are not executed.

## Character Count

Character Count: ~40,313 characters

The count includes every file in this module, including both manifests, documentation, rules, and examples. `module.json`, `metadata.json`, and this README must agree with the recursive count.

## Version

1.0.0. See [CHANGELOG.md](CHANGELOG.md) for this release.
