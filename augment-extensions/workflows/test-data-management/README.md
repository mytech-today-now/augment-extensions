# Test Data Management Workflow

Project-agnostic guidance for choosing, creating, isolating, transforming, validating, and retiring test data under the consuming project's policies.

## Overview

Use this workflow to plan a test-data lifecycle before data or supporting resources are created or imported. It covers ownership, source approval, synthetic fixtures, transformation and re-identification risk, environment boundaries, validation, cleanup, and evidence. The consuming project decides who may approve data use, which environments are allowed, and how information must be retained or deleted.

## When to Use This Module

Use these rules when a test creates, imports, transforms, stores, shares, or removes data or resources. Start before setup, including for temporary test databases, accounts, files, queues, snapshots, or service fixtures when those apply. If ownership, authority, target environment, or cleanup boundaries cannot be confirmed, stop and ask the responsible owner.

## Workflow

1. Identify the test purpose, data owner, classification, permitted source, target environment, applicable policy, and retention requirements.
2. Prefer synthetic data designed for the behavior being tested. Document its assumptions and how it can be reproduced.
3. Use approved source data only when the data owner and consuming project's policy authorize the purpose and handling. Minimize it and document permitted transformations.
4. Isolate the data and related resources with explicit targets, distinct identities, and test-owned identifiers where the project supports them.
5. Check that fixtures are useful for the intended behavior and that any transformation has been reviewed for residual disclosure risk.
6. Plan bounded cleanup before setup. After success or interruption, verify what was removed and record unresolved work for its owner.
7. Record decisions and evidence without copying sensitive records into reports, logs, or fixtures.

## Relationship to Test Generation

[Test Generation](../test-generation/README.md) maps requirements and risks to test cases and covers the fixture setup and isolation needed for an individual test. This workflow handles the broader data lifecycle, including authority, source selection, transformation, environment separation, validation, retention, and cleanup. Use both when a test plan needs detailed case design and lifecycle controls; this module does not replace test planning.

## Contents

### Rules

- [Rule index](rules/00-index.md) - Follow the lifecycle in order and select applicable rules.
- [Authority and environment](rules/01-authority-and-environment.md) - Confirm ownership, permitted purpose, source, target, and policy before data use.
- [Synthetic fixtures](rules/02-synthetic-fixtures.md) - Create useful, deterministic fixtures without real personal information or live secrets.
- [Approved sources and transformation](rules/03-approved-sources-and-transformation.md) - Minimize and control authorized source data; assess transformation and re-identification risk.
- [Isolation and controlled use](rules/04-isolation-and-controlled-use.md) - Keep data and resources within an explicit, approved test boundary.
- [Validation and disclosure](rules/05-validation-and-disclosure.md) - Check test usefulness and residual disclosure risk before use or sharing.
- [Cleanup and recovery](rules/06-cleanup-and-recovery.md) - Plan and verify bounded cleanup, including failure and interruption paths.
- [Review and reporting](rules/07-review-and-report.md) - Record approvals, checks, cleanup state, exceptions, evidence, and follow-up ownership.

### Example

The [synthetic fixture lifecycle record](examples/synthetic-fixture-lifecycle-record.md) demonstrates a record format with unmistakably fabricated values. It is not an executed test or approval for any real data use.

## Safety and Limits

Synthetic data is the default. Production data and production systems are out of scope unless the data owner, target owner, and consuming project's approval process explicitly authorize an exception with safeguards. Moving a production copy to a non-production system does not make the data synthetic or approved. This module does not select policy, grant access, run transformations, perform cleanup, certify anonymity, or prove that data is safe.

## Installation

Link the static guidance into a consuming project:

```sh
augx link workflows/test-data-management
```

Without Augx, read this README and the relevant rule files directly.

## Usage

Search, show, or browse the module with the existing CLI and GUI:

```sh
augx search "test data management"
augx show workflows/test-data-management README.md
augx gui
```

Replace example assumptions with the consuming project's confirmed owners, policy, target, tools, and approval decisions. Do not infer authorization from a module link or a successful test run.

## Version

Module version: 1.0.0.

## Character Count

~31,127 characters

The count includes `module.json` and every other module file, calculated with the repository's canonical recursive module character-count utility.
