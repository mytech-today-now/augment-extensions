# Represent Dependencies and Choose Ready Work

## Use edges for real blockers

Create a blocking edge only when one task cannot safely start or finish before another outcome exists. Avoid adding edges merely because tasks are related or owned by the same person. Use the repository's documented non-blocking relationship types for context when available.

Current upstream Beads documents this form:

```sh
bd dep add <dependent-issue-id> <blocker-issue-id> --type blocks
```

The first ID is the task that waits. The second ID is the task that blocks it. Verify this argument order and accepted dependency types with `bd dep add --help` for the installed version. Do not infer direction from a task title or from an old JSONL snapshot.

Before adding an edge:

1. Show both issue records and confirm the IDs identify the intended tasks.
2. Confirm the prerequisite is necessary and its completion can be observed.
3. Check for a reverse path or cycle in the existing graph.
4. Add one edge, then inspect the result with `bd dep list` or `bd dep tree`.
5. If the relationship was wrong, use the installed command's documented removal operation and verify the graph again.

Break larger work into ordered, independently checkable tasks. Keep tasks that can proceed independently unblocked so another agent can pick them up. A task with no blocker is not automatically valuable or authorized; check its scope and current status.

## Select and claim work

Use the current `bd ready` behavior to find tasks with no active blocking dependencies. Then inspect the selected issue, its blockers, parent or related issues, and recent comments. A generic list of open issues is not equivalent to ready work.

Follow the project's claim and assignment rules. If the installed version offers an atomic claim command and the project uses it, follow its help and verify the result. Otherwise avoid racing another worker: check current assignment and status, use the project-approved claim method, and record your ownership before starting.

After a blocker closes, re-read the dependent issue and its acceptance criteria. Do not assume that a changed ready queue proves the downstream task is still needed or fully specified.

## Handle uncertain edges truthfully

If an issue ID cannot be found, confirm the project prefix and repository routing before retrying. Do not create a guessed replacement issue or suppress an unresolved dependency warning. If the blocker is stale, missing, or no longer required, preserve the evidence and ask the owner or follow the documented repair path. Never edit generated dependency fields in an export to make a task appear ready.
