# Data Protection Lifecycle Workflow

Project-agnostic guidance for classifying information under an approved local scheme, mapping its lifecycle, selecting safeguards, checking evidence, and coordinating a response to a suspected data leak.

## Overview

Use this workflow when a project introduces or changes a data use, collection point, transformation, storage location, recipient, provider, or deletion path. It gives teams a sequence for making and recording decisions. It does not set a universal classification scheme, define legal obligations, enforce controls, monitor data flows, or provide an incident-response service.

The consuming organization supplies the approved purposes, classification labels, handling requirements, data owners, decision authority, operational controls, escalation route, and records process. When an owner or approved scheme is missing, record the gap and ask an authorized person to decide. Do not invent a label or treat the gap as approval.

## Workflow at a glance

1. **Assign ownership and classify.** Confirm an accountable data owner and approved purpose. Inventory the information and apply the consuming organization's scheme, including context, derived data, and copies.
2. **Map and minimize.** Trace collection through transformation, storage, sharing, logs, backups, analysis, and deletion. Remove fields, detail, access, or copies that are not needed for the approved purpose.
3. **Select safeguards.** Tie each control to policy, sensitivity, purpose, threat, trust boundary, and operational capability. Record the owner, exception decision, and residual risk.
4. **Verify and review.** Compare intended design with observed behavior. Keep evidence scoped and sufficient for the claim. Record failed, partial, or unavailable checks and reassess when the system or policy changes.
5. **Coordinate suspected leaks.** If information may still be exposed, an authorized operator should use an available, proportionate containment control and contact the organization's incident authority. Do not wait for a worksheet to be complete.

## Installation

From a consuming project, link the static guidance:

```sh
augx link workflows/data-protection
```

Remove it later with `augx unlink workflows/data-protection`. Linking and unlinking only manage guidance in the project's Augx configuration.

## Usage

Start with [the workflow index](rules/00-index.md). For ordinary changes, confirm ownership and classification before mapping flows and selecting safeguards. If information may still be exposed, use [the suspected-leak handoff](rules/05-suspected-data-leaks.md) immediately and follow the organization's incident process.

Discover and browse the module with Augx:

```sh
augx search "data classification"
augx show workflows/data-protection
augx show workflows/data-protection rules/00-index.md
augx gui
```

The terminal GUI reads the README, rules, and examples as static text.

## Roles and handoffs

Assign roles using local names and authority. A project may combine roles, but the decision owner and the person collecting evidence should be clear.

- **Data owner or purpose owner:** confirms the approved use, classification scheme, handling requirements, and acceptable residual risk.
- **System or service owner:** explains the data path, technical boundaries, copies, and operating controls.
- **Control operator:** performs only changes they are authorized and able to make, including urgent containment.
- **Reviewer:** checks the evidence and states what it does and does not establish.
- **Security, privacy, legal, and incident authorities:** receive escalations through the organization's established process and make decisions within their assigned authority.

The workflow record is a decision aid, not a substitute for the organization's system of record. Put detailed evidence in an approved location and reference it only when local handling rules permit.

## Contents

### Rules

- [00. Workflow index](rules/00-index.md): entry points, decisions, roles, outputs, and safe stops.
- [01. Ownership and classification](rules/01-ownership-and-classification.md): identify decision owners, purpose, information types, and the approved local classification scheme.
- [02. Purpose, minimization, and flows](rules/02-purpose-minimization-and-flows.md): map uses and copies, challenge necessity, and account for AI-related surfaces when present.
- [03. Control selection and exceptions](rules/03-control-selection-and-exceptions.md): connect safeguards to local policy and record exceptions and residual risk.
- [04. Control verification and review](rules/04-control-verification-and-review.md): define evidence, check design and observed behavior, and revisit changed conditions.
- [05. Suspected data leaks](rules/05-suspected-data-leaks.md): contain through authorized controls, scope affected data, preserve evidence, escalate, and recover.

### Examples

- [Examples guide](examples/README.md): safe use of the synthetic scenario and review worksheet.
- [Data protection review template](examples/data-protection-review-template.md): a concise record for ownership, classification, flows, controls, evidence, gaps, and handoffs.
- [Synthetic support data leak](examples/synthetic-support-data-leak.md): fabricated example from classification through control checks and suspected exposure.

## Relationship to other modules

This workflow coordinates decisions and evidence. It does not duplicate implementation instructions or general incident handling.

- `coding-standards/data-protection` gives implementation-level guidance for classification and handling, encryption, key management, tokenization, retention, deletion, and logging.
- `domain-rules/data-protection` covers broader privacy engineering and governance topics, including purpose, sharing, rights workflows, and breach readiness.
- `workflows/incident-response` provides the general incident lifecycle. Use it with the data-specific scoping and handoffs in this module when a leak is suspected.

These modules are optional companions. Linking this workflow does not enforce their recommendations or create a dependency on their installation.

## Use and validation limits

The worksheets and scenario contain fabricated values. Adapt them to local handling rules and do not paste secrets, credentials, raw customer records, or unnecessary personal data into them. If evidence is sensitive, retain it in the approved system and record only a permitted reference.

CLI validation, GUI browsing, and package checks establish that static files can be found and read. They do not assess a consuming system, prove a control works, determine legal applicability, contact a provider, or establish compliance.

## Version

Module version: 1.0.0.

## Character Count

The complete module contains ~36,110 characters. The canonical count across all module files is maintained in `augment.characterCount` in [module.json](module.json).
