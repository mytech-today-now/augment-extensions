# Secrets Hygiene Workflow

Project-agnostic guidance for tracking credentials through inventory, recurring detection, exposure response, revocation or rotation, removal, verification, and recurrence prevention.

## Overview

Use this workflow to connect a possible credential finding to an owned decision and evidence-backed disposition. It helps engineering, security, operations, and service owners define the relevant scope, combine detection and prevention checks, protect evidence, coordinate dependent services, invalidate exposed credentials, remove inappropriate copies, and improve coverage.

Adapt the workflow to the consuming organization's authorization, credential inventory, incident process, service ownership, change controls, storage facilities, privacy rules, and record retention. This module does not create policy, set response deadlines, determine legal duties, or grant authority.

## Scope and limits

This is static guidance. Augx does not scan repositories, inspect secret stores, detect live credentials, enforce CI gates, revoke or rotate credentials, rewrite Git history, or verify an environment. A scanner result supports a claim only about its configured scope and observed result. A clean result does not prove that a credential is absent from other paths, history, artifacts, systems, or copies.

Keep candidate values out of logs, issues, reports, examples, screenshots, chat, and AI prompts. If a candidate may be live, treat it as compromised until assessed through the approved process. Use only authorized information sources and established incident and recovery procedures.

## Complementary guidance

- [Security Review Workflow](../security-review/README.md) covers security checks during software change review, including secret-scanning evidence.
- [Incident Response Workflow](../incident-response/README.md) covers general coordination, containment, evidence, escalation, and recovery.
- [Data Protection Coding Standards](../../coding-standards/data-protection/README.md) covers safe handling of keys, sensitive data, logs, and storage in implementation.
- [Vulnerability Management Workflow](../vulnerability-management/README.md) covers software and asset vulnerability findings. Credential exposure uses this module's credential-specific lifecycle.

Use complementary guidance where needed without treating one workflow as proof that another control is configured or effective.

## Lifecycle

1. **Scope and assign ownership.** Identify credential types, repositories, services, environments, owners, trust boundaries, approved sources, and local handling policy.
2. **Detect and prevent.** Combine configured source scanning, local checks, pre-commit checks, CI gates, periodic review, and relevant build or deployment artifact checks.
3. **Triage safely.** Distinguish suspected from confirmed exposure, correlate duplicates, assess whether a credential may be live, and preserve only the minimum safe evidence.
4. **Contain and rotate.** An authorized owner chooses revocation, disablement, replacement, or rotation. Plan dependent service changes, validate the replacement, and verify that the old credential is rejected.
5. **Remove and store appropriately.** Remove inappropriate copies from source, configuration, documentation, tests, logs, build inputs, artifacts, and other known locations. Use approved storage and scoped delivery.
6. **Verify and prevent recurrence.** Check the relevant paths and artifacts, record coverage limits, and assign owned remediation for missed paths or weak gates.
7. **Record and improve.** Document safe metadata, decisions, actions, and evidence references without recording credential values.

## Contents

### Rules

- [Rule index](rules/00-index.md) - Lifecycle map, role boundaries, and response principles.
- [Scope, owners, and inventory](rules/01-scope-owners-inventory.md) - Credential classes, locations, boundaries, owners, and authorized sources.
- [Continuous detection and prevention](rules/02-continuous-detection-prevention.md) - Layered checks, coverage, duplicates, false positives, baselines, and exclusions.
- [Triage and exposure response](rules/03-triage-exposure-response.md) - Safe classification, incident escalation, and minimum evidence.
- [Containment, revocation, and rotation](rules/04-containment-revocation-rotation.md) - Authorized action, dependencies, rollout, validation, and invalidation.
- [Elimination, storage, and history](rules/05-elimination-storage-history.md) - Inappropriate copies, approved delivery, environment variables, and Git history limits.
- [Verification and recurrence prevention](rules/06-verification-recurrence.md) - Bounded evidence, coverage, exceptions, and follow-up.
- [Records and reporting](rules/07-records-and-reporting.md) - Secret-free records, access, retention, and honest reporting.

### Examples

- [Examples guide](examples/README.md) explains the synthetic-only boundary.
- [Exposure record template](examples/credential-exposure-record-template.md) offers adaptable fields without a credential-value field.
- [Synthetic credential lifecycle](examples/synthetic-secret-lifecycle.md) illustrates triage, replacement, cleanup, and bounded verification.

All copied examples must remain synthetic. The placeholder `EXAMPLE_ONLY_NOT_A_SECRET` is deliberately nonfunctional. Never replace it with a real credential.

## Installation

Link the optional static guidance from a project that has Augx installed:

```sh
augx link workflows/secrets-hygiene
```

## Usage

Search for a lifecycle topic or display the module content from the CLI:

```sh
augx search "secret rotation"
augx show workflows/secrets-hygiene README.md
augx show workflows/secrets-hygiene rules/00-index.md
```

Run `augx gui` to search or browse workflow modules, read the manifest-declared guides, and manage the link through the existing workflow controls. Browsing and linking expose static text only. They do not install or run a scanner and do not contact a credential provider.

## Version

1.0.0.

## Character Count

The complete module contains ~38,942 characters. The recursive count includes this README and `module.json`; its canonical value is maintained in `augment.characterCount` in [module.json](module.json).
