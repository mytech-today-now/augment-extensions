# OpenSpec Workflow

- **Version:** 1.0.0
- **Type:** Workflow

## Overview

Guidance for taking a software change from a reviewable proposal through approved specifications, ordered implementation work, evidence-based verification, and repository-supported closeout.

## Scope

Use this module to structure change artifacts and to keep implementation aligned with them. The consuming repository's OpenSpec schema, project context, requirements, commands, approval rules, and verification tools remain authoritative.

This module does not make product or architecture decisions for a team. Use `workflows/decision-layer` for typed decision policy and `workflows/agent-engineering` for agent contracts, harnesses, execution loops, and graphs. Use a repository's task tracker for live task state when its policy requires one.

## Lifecycle

1. Inspect the repository, its active changes, source specifications, project rules, and worktree before drafting.
2. Propose the problem, outcome, scope, constraints, and measurable acceptance criteria.
3. Specify new or changed behavior with testable requirements and scenarios.
4. Derive ordered tasks and implementation gates from accepted artifacts.
5. Implement only within the agreed scope, then verify each acceptance criterion and scenario.
6. Report complete, incomplete, failed, and unverified work accurately. Archive and close tracked work only through the repository's supported process.

## Contents

- [Change lifecycle and decision gates](rules/01-change-lifecycle.md)
- [Proposal and delta specification authoring](rules/02-proposals-and-specs.md)
- [Task breakdown, Beads, and coordination](rules/03-tasks-and-tracking.md)
- [Implementation gates and verification](rules/04-implementation-gates-and-verification.md)
- [Closeout and workflow boundaries](rules/05-closeout-and-boundaries.md)
- [Worked example](examples/workspace-alert-preferences.md)

## Installation

Link the static guidance from a checkout or installed package that contains the module:

```bash
augx link workflows/openspec
```

Linking provides static guidance. It does not install or execute OpenSpec.

## Usage

Read the lifecycle rules and example that match the current phase:

```bash
augx show workflows/openspec README.md
augx show workflows/openspec rules/01-change-lifecycle.md
```

When the consuming project has the OpenSpec CLI, use its configured schema and generated artifact instructions. This repository's current CLI supports this sequence:

```bash
openspec new change <change-name>
openspec status --change <change-name>
openspec instructions proposal --change <change-name>
openspec validate <change-name> --type change --strict --no-interactive
openspec archive <change-name>
```

Use `openspec status` and `openspec instructions` to determine the next required artifact rather than assuming every schema has the same artifact sequence. The archive command updates canonical specifications and chooses the configured archive location. Do not manually move a change when the repository provides an archive command.

If the CLI is unavailable, do not install tools or invent a schema. Read the repository's OpenSpec configuration and project instructions, create only the documented artifact paths and formats, and run the repository's documented validation and closeout steps.

## Character Count

The manifest's `augment.characterCount` covers the complete module tree. Run `augx validate workflows/openspec` after changing module files and update the count with the repository's character-count helper.
