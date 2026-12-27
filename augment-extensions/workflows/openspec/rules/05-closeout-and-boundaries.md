# Closeout and Workflow Boundaries

## Archive only completed work

Archive only after implementation and required verification are complete, checklist items reflect evidence, unresolved criteria are handled, and repository review requirements are met. Use the consuming repository's supported archive process. When its OpenSpec CLI provides an `archive` command, use that command rather than moving directories by hand; it may also update the canonical source specifications.

After archive, verify the archived change and updated source specifications with the repository's documented validation. Then close corresponding issues with the required close reason and synchronize the task tracker if policy requires it. Beads synchronization and Git delivery are distinct operations; report each accurately.

In this repository the installed commands include:

```bash
openspec archive <change-name>
openspec validate --archived --strict --no-interactive
bd close <issue-id> --reason "Implemented and verified"
bd sync
```

If work is incomplete, do not archive it as complete. Keep the change active and report remaining tasks with their owner, dependency, and evidence needed to resume.

## Be precise about coordination

OpenSpec stores proposals, designs, deltas, tasks, and canonical specifications. Beads stores live tracked tasks when the repository requires it. `.augment/coordination.json` can record how those artifacts relate to rules, tasks, and affected files. Use only the synchronization and metadata behavior implemented by the consuming repository. Do not imply that writing an OpenSpec checklist creates, updates, closes, or synchronizes a Beads issue.

## Use complementary guidance for different responsibilities

- Use this module for change scope, requirement deltas, task planning, implementation gates, verification, and closeout.
- Use `workflows/decision-layer` when a project needs typed judgments, explicit policy, or decision-system runtime guidance.
- Use `workflows/agent-engineering` for agent responsibilities, harness contracts, bounded execution, graph design, and evaluation.

These modules may be linked together. Keep their responsibilities explicit and avoid copying their operational rules into an OpenSpec proposal unless the change itself modifies those capabilities.
