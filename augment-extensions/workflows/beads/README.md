# Beads Workflow

Reusable guidance for using Beads as durable task and dependency state across agents and work sessions.

## Overview

### Purpose and boundaries

Beads records live issues, progress, and dependency relationships in the consuming project's configured task store. This module teaches agents how to inspect and use that store safely. Its examples use placeholders and do not contain a real task snapshot.

The module provides static guidance only. Linking it does not install Beads, initialize or change a consuming project, create or execute tasks, connect a remote, or synchronize task data.

Keep the related systems distinct:

- Beads is the source for live issue and dependency state.
- OpenSpec records proposed and specified change behavior. It does not automatically create or update Beads issues.
- `.augment/coordination.json` records only relationships supported by the consuming project's Augx workflow.
- `workflows/agent-engineering` covers agent roles, contracts, execution loops, and general task graphs.
- `workflows/decision-layer` covers typed judgments and decision policy.

## Installation

Linking installs only the static guidance into the consuming project's configured module links. It does not install Beads or change the task tracker. From a project using an Augx package that contains this module:

```sh
augx link workflows/beads
augx search beads
augx list
augx show workflows/beads
augx show workflows/beads README.md
```

The terminal manager can also search `Beads`, inspect this README and the declared rules and examples, and manage the module link through its generic controls. Unlinking uses `augx unlink workflows/beads`.

## Usage

1. Read the consuming repository's task instructions and configuration. Check the installed CLI version and its help before using commands.
2. Inspect current issues and dependencies. Confirm that a task is still needed and actionable before claiming or creating work.
3. Write tasks with context, scope, acceptance evidence, priority, and ownership that fit the repository's conventions.
4. Add only verified dependency edges. The current documented `bd dep add` form takes the dependent issue first and its blocker second. Verify this against the installed CLI.
5. Record progress and handoff evidence in the task tracker. Close an issue only when its acceptance evidence exists.
6. Use the project's configured storage and remote workflow. Keep Beads synchronization separate from Git operations on source files.

Start with [inspection and issue authoring](rules/01-inspect-and-create.md), then read the rules for [dependency ordering](rules/02-dependencies-and-ready-work.md), [progress and handoffs](rules/03-progress-and-handoffs.md), and [synchronization, recovery, and privacy](rules/04-sync-recovery-and-privacy.md). The [task refinement example](examples/creating-and-refining-tasks.md) and [dependency handoff example](examples/dependency-and-handoff.md) are review exercises with placeholders. [Sources](sources.md) lists the current upstream references checked for the command semantics in this guide.

## Contents

- [Inspection and issue authoring](rules/01-inspect-and-create.md)
- [Dependencies and ready work](rules/02-dependencies-and-ready-work.md)
- [Progress and agent handoffs](rules/03-progress-and-handoffs.md)
- [Synchronization, recovery, and privacy](rules/04-sync-recovery-and-privacy.md)
- [Create and refine a task](examples/creating-and-refining-tasks.md)
- [Represent a dependency and prepare a handoff](examples/dependency-and-handoff.md)
- [Upstream sources](sources.md)

## Supported assumptions and limits

Beads command names and flags, storage backends, issue prefixes, synchronization, and conflict handling can differ by version and project configuration. The examples show current upstream patterns, not a compatibility guarantee. Run `bd version`, `bd --help`, and the relevant subcommand's help, then follow the repository's own instructions. Do not assume `bd sync` exists or means the same thing across versions.

This module has no Beads runtime, service, scheduler, provider integration, or database code. It does not replace project-specific recovery procedures or permission to modify live task data.

## Version

Module version: 1.0.0.

## Character Count

The module contains 23,655 characters across all files. This count is maintained in `augment.characterCount` in [module.json](module.json).
