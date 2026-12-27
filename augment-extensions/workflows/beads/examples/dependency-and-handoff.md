# Example: Add a Dependency and Prepare a Handoff

This review example uses placeholders and synthetic task descriptions. It has no live IDs or status snapshot. Do not run it without inspecting the consuming project's current issues and the installed `bd` help.

## Represent an actual blocker

Suppose one task adds a small parser change and a second task adds tests that depend on the parser contract. If the tests cannot be completed until the parser contract exists, the test task depends on the parser task:

```text
<test-task-id> depends on <parser-task-id>
```

Current upstream Beads uses the blocked issue first and its blocker second:

```sh
bd dep add <test-task-id> <parser-task-id> --type blocks
bd dep tree <test-task-id>
bd ready
```

Check both issue records before adding the edge. Verify its direction after the command. The placeholders make these commands incomplete until the project-specific issue IDs have been inspected and substituted.

## Leave a durable handoff

After working on the parser task, add a comment using facts another agent can verify:

```text
Completed: parser validation for the agreed input contract.
Evidence: focused synthetic-input check passed; one platform check was not run.
Files: <reviewed-project-relative-paths>
Remaining: downstream tests still need to run against the real project harness.
Next action: inspect the acceptance criteria, run the focused harness, and report the result.
```

Keep task state in Beads, requirements in the project's OpenSpec artifacts when used, and supported relationships in its coordination manifest. Do not put credentials, unnecessary personal data, or copied task snapshots in the handoff. Close the issue only after its own acceptance evidence is complete. The downstream agent should re-read the live issue and dependency graph rather than relying on this static example.
