# Task Breakdown, Beads, and Coordination

Derive work from accepted proposal criteria and specification scenarios. Keep a distinction between an OpenSpec plan, the repository's live issue tracker, and any manifest that records their relationships.

## Build an ordered task list

For each acceptance criterion and important scenario:

1. Name the concrete output and its prerequisite tasks.
2. Put required foundations before the work that depends on them.
3. State the evidence that will show the task is complete.
4. Keep each task small enough to review and finish, and identify the owner or handoff when the project uses one.

Put tests and documentation beside the implementation work they validate. Add a final integration task only for checks that span multiple groups. Mark checklist items complete only when their stated evidence exists.

## Use the repository task tracker

When repository policy requires Beads, create and update issues with the installed native `bd` CLI. Use the required issue ID prefix, dependencies, status, and progress comments. Follow the project's Beads guide for exact syntax and lifecycle.

OpenSpec does not automatically create or update Beads issues unless a repository has explicitly implemented that behavior. A checkbox in `tasks.md` does not prove the matching issue exists or is closed. Link tasks to issues using repository-supported fields, comments, or coordination records.

In a repository that follows the native Beads convention, task state is changed through the CLI:

```bash
bd create "Implement the preference" --type task --priority 2
bd update <issue-id> --status in_progress
bd comments add <issue-id> "Persistence check passed"
bd close <issue-id> --reason "Implemented and verified"
bd sync
```

Use `bd dep add` when one task blocks another, following the exact argument order in the repository's Beads guide.

In this repository, native embedded Dolt is authoritative, `.beads/issues.jsonl` is a generated compatibility export, and `bd sync` exchanges Dolt history through its configured Git remote reference. Do not edit the JSONL export by hand. Ordinary Git pushes publish repository files separately from Beads history.

## Keep coordination records accurate

If the project uses `.augment/coordination.json`, record the relationships it owns: specification, task, applicable rules, and affected files. Use documented synchronization commands when appropriate. In an Augx checkout, `augx sync beads` reads the Beads export and `augx sync openspec` refreshes OpenSpec relationships.

Review the resulting coordination diff. A repository-wide sync may add historical task records or refresh unrelated stale entries. Do not claim a synchronization succeeded unless its command completed, and do not silently discard unrelated local records to make the diff smaller.

```bash
augx sync beads
augx sync openspec
```

## Keep live task questions live

When a project declares a Beads MCP service, use it for current task state according to that project's instructions. Static module exports should not copy issue IDs, statuses, or dependency snapshots that can become stale.
