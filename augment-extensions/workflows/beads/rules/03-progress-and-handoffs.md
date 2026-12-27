# Record Progress and Hand Off Work

## Keep durable task context current

Use the issue record for task context that must survive a chat, agent, or session change. Conversation notes can help during the current session, but they do not replace the shared task record. Keep static module guidance separate from the project's live issue state.

Use installed CLI help to confirm update and comment syntax. Common current patterns include:

```sh
bd update <issue-id> --status in_progress
bd comments add <issue-id> "Progress and next action"
bd show <issue-id>
```

Record concise facts another agent can verify:

- Work completed and the files or records changed.
- Exact checks run and their result, including failures and checks not run.
- New decisions, unresolved questions, and discovered blockers.
- The next safe action and any prerequisite or approval it needs.
- Whether the task record, local artifact, or remote state may be stale.

Do not write "done" when implementation, acceptance evidence, or required review is missing. If work stops early, leave the task in the repository's appropriate nonterminal state and state what remains.

## Close only with evidence

Before closing, re-read the issue's acceptance criteria and verify each one. The evidence should identify the actual command or observable result. Distinguish a source test from installed-package behavior, automated terminal prompts from a manual TTY session, and local work from state published to a remote.

Use the installed `bd close --help` and project policy for closure. Give a concise close reason that summarizes the completed outcome and evidence. A task status change is not proof that acceptance passed. Do not force closure past unresolved blockers or unfinished children unless the repository's explicit process authorizes that decision.

## Coordinate with other systems

Use OpenSpec for the change proposal, requirements, and implementation plan when the repository requires those artifacts. Use Beads for live task state and dependencies. OpenSpec checkboxes do not mutate Beads automatically. If `.augment/coordination.json` is used, update only the relationships and fields owned by its documented workflow, then inspect the diff for unrelated changes.

For agent contracts, delegation boundaries, execution loops, and general task graphs, read `workflows/agent-engineering`. For typed judgments and decision policy, read `workflows/decision-layer`. Keep Beads focused on live issue state. When a project uses a Beads MCP server, query the live tracker as its instructions require; never copy task IDs, current statuses, or dependency snapshots into static exports.
