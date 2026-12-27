# Inspect the Tracker and Create Actionable Issues

## Inspect before acting

Read the consuming repository's `AGENTS.md`, Beads guide, relevant OpenSpec change, and any task-tracking policy first. Check whether Beads is initialized for this project. Do not initialize, bootstrap, migrate, change the configured backend, or add a remote just to inspect work.

Use the installed CLI as the command authority:

```sh
bd version
bd --help
bd info --json
```

`bd info --json` and help are inspection aids. Check the effective configuration using the commands and paths documented for that version. Treat remote names, database paths, and credential settings as potentially sensitive. Do not paste secret values into a task or report.

Inspect current work before writing:

```sh
bd ready
bd list
bd show <issue-id>
bd dep list <issue-id>
```

Replace angle-bracket placeholders before running commands. `bd ready` is a useful view of work with no active blockers, not a complete issue inventory. Check details and dependency relationships before relying on a title or old handoff. If a Beads MCP service is configured, follow the project instructions for querying its live state.

## Create a task another agent can continue

Create one task for a concrete outcome. Before creating it, check for an existing issue that already represents the work. Follow the repository's configured issue prefix, allowed types, priority scale, and assignment convention. Do not impose this repository's `bd-` prefix on another project.

An actionable issue usually includes:

- A short title that names the outcome or action.
- Context and the user or system problem that motivates it.
- A bounded scope, including important exclusions.
- Acceptance criteria that can be checked independently.
- Required evidence, such as commands, artifact paths, or observable behavior.
- Priority, owner, and dependencies when the project uses them.
- Constraints and relevant source or specification links, without copied secrets.

For uncertain scope, investigate first and create a decision or research issue only when the repository's issue types and workflow support it. Split broad work into independently reviewable tasks. Avoid duplicating a full OpenSpec specification in every issue; link to the governing change and keep the Beads issue focused on execution.

If the installed command supports a dry run, inspect the preview before creating a task. Verify the resulting issue ID and full record before linking it to other work.

## Avoid weak or unsafe task records

Do not create issues whose title is only a component name, an unexplained error message, or "finish this". Do not guess acceptance evidence, ownership, priority, or a missing requirement. Ask for the missing decision or mark it unresolved in the task. Never add credentials, private keys, access tokens, unnecessary personal data, or sensitive customer information to a title, description, comment, label, example, or handoff.
