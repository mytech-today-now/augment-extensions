# Flaky Test Workflow

Project-agnostic guidance for triaging intermittent test failures, capturing evidence, using a bounded quarantine when project policy permits it, and fixing confirmed causes.

## Overview

This workflow helps a team determine whether an intermittent result points to a flaky test, a product defect, an environment or infrastructure failure, resource contention, or an inconclusive investigation. Intermittency by itself does not show that a failure is harmless or limited to the test.

The consuming project remains authoritative for test definitions, owners, tools, evidence requirements, release policy, quarantine controls, review dates, and acceptance decisions. Adapt the guidance to those rules. It sets no universal attempt count, sample size, quarantine duration, retry policy, or pass threshold.

This is static guidance. Linking or browsing the module does not detect flaky tests, run tests, change CI or project configuration, enforce quarantine, approve a release, or prove that a test is stable.

## Relationship to adjacent workflows

[Test Strategy](../test-strategy/README.md) covers the broader testing portfolio, ownership, and evidence plan. [Quality Gates](../quality-gates/README.md) covers project-configured checks required before actions such as commit or export. This module focuses on suspected and confirmed intermittent test failures, their investigation, any temporary quarantine, and remediation. Use the consuming project's own process for gate and release decisions.

## Workflow

1. Preserve the initial failure and classify what is known, suspected, or inconclusive.
2. Gather controlled evidence with the revision, environment, execution conditions, inputs, outcomes, and safe artifacts.
3. Reproduce and investigate plausible causes without treating a diagnostic lead as a conclusion.
4. If local policy permits, quarantine only the narrow test with a visible failure, owner, tracking item, review or expiry point, and removal criteria.
5. Correct the demonstrated cause and verify the change under the consuming project's chosen stability criteria.
6. Review the evidence, remove quarantine when criteria are met, retain useful history, and watch for recurrence.

## Installation

Link the static guidance into a consuming project:

```sh
augx link workflows/flaky-test
```

## Usage

Search, inspect, or browse the module with Augx:

```sh
augx search "flaky test"
augx show workflows/flaky-test README.md
augx gui
```

Without Augx, read this README and the relevant rules directly. Linking provides guidance only.

## Contents

### Rules

- [Rules index](rules/00-index.md) - Workflow map and decision boundaries.
- [Confirm and classify](rules/01-confirm-and-classify.md) - Preserve failures, distinguish competing explanations, and record uncertainty.
- [Capture evidence and investigate](rules/02-capture-and-investigate.md) - Record reproducible context, protect artifacts, and test root-cause hypotheses.
- [Use bounded quarantine](rules/03-bound-quarantine.md) - Keep any permitted exception narrow, owned, visible, and scheduled for review or expiry.
- [Fix and close](rules/04-fix-and-close.md) - Correct demonstrated causes, verify against local criteria, remove quarantine, and monitor recurrence.

### Examples

- [Examples index](examples/README.md) - Explains the fictional and synthetic example.
- [Fictional intermittent test incident](examples/fictional-flaky-test-incident.md) - Shows evidence capture, uncertainty, a reviewed quarantine, root-cause investigation, permanent remediation, and closure.

## Version

Module version: 1.0.0.

## Character Count: 24,917

The count includes module.json and uses the repository's recursive module character-count helper.
