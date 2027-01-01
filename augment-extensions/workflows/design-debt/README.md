# Design Debt Workflow

## Overview

Use this workflow to find and reduce design debt and harmful product inconsistency without treating every difference as a defect. It guides a team from a bounded review through evidence-backed records, assessment and decisions, coordinated remediation, verification, and prevention.

Design debt is an evidenced mismatch with a current, applicable expectation that creates a supported user, accessibility, functional, maintenance, or delivery cost. A variation may instead be intentional, approved, required by a platform, part of an experiment, or a result of product evolution. Establish what the consuming project considers authoritative before drawing conclusions.

This is static guidance. It does not inspect a product, run a scanner, perform user research, set product policy, assign owners, approve an exception, create implementation work, or prove that a change is correct. Linking it makes the written guidance available according to Augx behavior; it does not install a design tool or runtime capability.

The consuming project remains authoritative for product goals, design sources, terminology, accessibility and privacy policy, implementation conventions, owners, severity terms, priority decisions, approval routes, and required checks. Follow those sources when they exist. Record gaps and uncertainty rather than filling them with assumptions.

## Start where you are

| Need | Start here |
|---|---|
| Plan a first audit | [Define scope and find debt](rules/01-define-scope-and-find-debt.md) |
| Record one suspected finding | [Record findings](rules/02-record-findings.md) and the [record template](examples/design-debt-record-template.md) |
| Classify or assess findings | [Classify and assess](rules/03-classify-and-assess.md) |
| Sequence work and make a disposition | [Prioritize and decide](rules/04-prioritize-and-decide.md) |
| Plan an approved change | [Plan and deliver remediation](rules/05-plan-and-deliver-remediation.md) |
| Review a fix or prevent recurrence | [Verify, close, and prevent](rules/06-verify-close-and-prevent.md) |

## Contents

### Rules

1. [Workflow index](rules/00-index.md) explains the lifecycle, entry points, evidence boundary, and agent behavior.
2. [Define scope and find debt](rules/01-define-scope-and-find-debt.md) establishes local sources, review boundaries, representative sampling, and intentional variation.
3. [Record findings](rules/02-record-findings.md) separates observation, interpretation, impact, evidence, unknowns, recommendations, and ownership.
4. [Classify and assess](rules/03-classify-and-assess.md) keeps risk dimensions and confidence visible without a universal score.
5. [Prioritize and decide](rules/04-prioritize-and-decide.md) sequences work using local goals and records authorized dispositions.
6. [Plan and deliver remediation](rules/05-plan-and-deliver-remediation.md) coordinates design and implementation sources, compatibility, migration, and recovery.
7. [Verify, close, and prevent](rules/06-verify-close-and-prevent.md) requires relevant evidence before closure and feeds learning into local practice.

## Installation

Link the static guidance in a consuming project:

```sh
augx link workflows/design-debt
```

## Usage

Read the rule that applies to the current work. Search, display, and browse the files with the existing CLI and GUI:

```sh
augx search "design debt"
augx show workflows/design-debt README.md
augx show workflows/design-debt rules/04-prioritize-and-decide.md
augx gui
```

Unlink the guidance using the consuming project's normal Augx process:

```sh
augx unlink workflows/design-debt
```

Linking and unlinking manage static guidance. They do not create a product audit, link a finding to a tracker automatically, install tools, or change project policy.

## Examples

The [record template](examples/design-debt-record-template.md) can be adapted to the local issue or decision system. Two synthetic examples contrast a supported mismatch with an intentional responsive variation. They are fictional teaching material, not product findings, user research, analytics, customer statements, or approval records. See [the examples guide](examples/README.md) before reusing them.

## Related workflows

Use other guidance when a finding crosses boundaries. A design-debt record may link to a design-system decision, accessibility assessment, interaction specification, product issue, implementation change, or review result. Each remains owned by the consuming project's established process. This module does not replace design critique, design-system governance, accessibility guidance, or technical-debt tracking.

## Version

Module version: 1.0.0.

## Character Count

The complete module contains ~43,244 characters. The canonical recursive count, including `module.json` and this README, is maintained in `augment.characterCount` in [module.json](module.json).
