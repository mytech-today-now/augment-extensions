# Migration Workflow

Project-agnostic guidance for planning and validating framework migrations, language or runtime upgrades, and AI coding-tool changes with explicit compatibility evidence and recovery gates.

## Overview

Use this workflow when a project will change a framework, language, runtime, or AI coding tool in a way that may alter application behavior, deployment, security, user workflows, or operations. Establish the current state and the intended target before editing. Treat version-specific behavior as a question to verify against the consuming project's pinned versions and authoritative documentation.

This is static guidance. Linking the module changes the normal Augx module selection only. It does not execute a migration, install tools, alter application or provider settings, or establish that a destination tool or framework is configured.

## Workflow

| Step | Rule | Purpose |
|---|---|---|
| 1 | [Scope and inventory](rules/01-scope-and-inventory.md) | Record source and target, constraints, owners, dependencies, affected systems, and success criteria. |
| 2 | [Compatibility and strategy](rules/02-compatibility-and-strategy.md) | Verify pinned versions, classify risks, compare rollout strategies, and preserve behavior deliberately. |
| 3 | [Phases and validation](rules/03-phases-and-validation.md) | Break work into gated phases and test each relevant source and target behavior. |
| 4 | [Cutover, recovery, and cleanup](rules/04-cutover-recovery-and-cleanup.md) | Prepare deployment, monitoring, reconciliation, approval, rollback, and delayed retirement. |
| 5 | [AI coding-tool migration](rules/05-ai-coding-tool-migration.md) | Map instructions, workflows, integrations, models, permissions, context, and credentials safely. |

Start with the [rule index](rules/00-index.md). Apply only checks relevant to the migration, and record why omitted checks do not apply.

## Contents

- [Rule index](rules/00-index.md)
- [Scope and inventory](rules/01-scope-and-inventory.md)
- [Compatibility and strategy](rules/02-compatibility-and-strategy.md)
- [Phases and validation](rules/03-phases-and-validation.md)
- [Cutover, recovery, and cleanup](rules/04-cutover-recovery-and-cleanup.md)
- [AI coding-tool migration](rules/05-ai-coding-tool-migration.md)
- [Synthetic examples](examples/README.md)
- [Official sources and review notes](sources.md)

## Synthetic examples

- [Cursor to Claude Code](examples/cursor-to-claude-code.md) shows an inventory and staged mapping plan while marking uncertain or non-equivalent behavior.
- [Next.js Pages Router to App Router](examples/nextjs-pages-to-app-router.md) shows a version-aware route-by-route plan and behavioral checks.
- [Examples index](examples/README.md) explains how to adapt either fictional scenario without copying its assumptions.

The examples are illustrative only. They do not describe an inspected production project, executed commands, real test outcomes, or a configured destination.

## Installation

From a project with Augx, link the static module:

```sh
augx link workflows/migration
```

Linking changes the normal Augx module selection. It does not execute a migration, install tools, change application or provider settings, or claim that a target is configured.

## Usage

Read the consuming repository's instructions, migration policy, supported-version range, and owner approval process first. Use the relevant rules to prepare a plan and evidence record before making changes. For version-sensitive details, consult the official references in [sources.md](sources.md) and select documentation that matches the consuming project's pinned release.

With Augx, find, inspect, link, or unlink this static module through the standard commands:

```sh
augx search migration
augx show workflows/migration README.md
augx gui
augx unlink workflows/migration
```

These commands are examples of the standard Augx workflow. No migration is performed by browsing or linking the module.

## Completion evidence

Do not report a migration as complete because the target builds or one smoke test passes. Record the source baseline, target version, phase gates, checks and results, unresolved risks, owner decisions, deployment evidence, reconciliation, and cleanup approval. Distinguish verified behavior from assumptions and unavailable evidence.

## Related guidance

- [Release Pipeline Workflow](../release-pipeline/README.md) covers project release readiness and publication gates.
- [Security Review Workflow](../security-review/README.md) covers threat modeling, secrets, dependencies, and AI-generated code.
- [Quality Gates Workflow](../quality-gates/README.md) covers selecting and recording project checks.

These modules are complementary. Follow the consuming project's rules and approval authority when guidance differs.

## Version

Module version: 1.0.0.

## Character Count

Character Count: 47,865 characters across all module files. This value is maintained in `augment.characterCount` in [module.json](module.json).
