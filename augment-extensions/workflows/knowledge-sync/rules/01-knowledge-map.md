# Establish the Knowledge Map

Build a small, evidence-backed map before deciding what to edit. The map describes the sources that matter to the current change. It is not a request to inventory every file in a large repository.

## 1. Read local authority and worktree guidance

Read the repository's agent instructions, documentation rules, ownership files, and relevant change or task records. Inspect the current branch, revision, and worktree state before proposing edits. Identify generated files, ignored local state, and user-authored changes that must be preserved. Follow the project's privacy and access rules when reviewing local or remote sources.

Do not initialize a tool, repair a missing setup, or change a linked module merely to make the inventory easier. Use only the tools and access already permitted by the project.

## 2. Find relevant source classes

For the current capability or process, look for the sources that actually exist:

- Requirements, specifications, API contracts, architecture notes, and durable decisions.
- User and operator documentation, runbooks, onboarding notes, and knowledge-base entries.
- Tests, configuration, schemas, examples, and code that can verify the behavior described in prose.
- Generated documents, their inputs, and the command or pipeline that owns their regeneration.
- Linked Augment modules, their versions, project-local copies, overrides, and any mirror or export records.
- Known owners or reviewers, and the documented process for approving a change.

Record each relevant source's location, kind, owner if known, revision or version, origin, and update method. Mark unknown ownership as unknown. A directory name, recent modification time, or search ranking does not establish authority.

## 3. Distinguish source from copy

Classify a record using project policy and repository evidence. Typical labels are canonical source, maintained derivative, generated output, summary, cache, local override, or unclassified. A generated file may be authoritative for its published interface while its generator input remains authoritative for edits. State both roles when needed.

Use a compact table suited to the consuming project:

```markdown
| Record | Kind | Authority evidence | Owner | Revision | Update method |
|---|---|---|---|---|---|
| `path/to/contract` | Canonical source | Named by project policy | API owner | Commit or version | Maintained directly |
| `path/to/reference` | Generated output | Header names its generator | Unknown | Current checkout | Run documented generator |
```

These paths and descriptions are placeholders. Replace them with evidence from the current project.

## 4. Keep the map proportional and safe

Include the sources that could confirm or contradict the change, plus the owner or generator needed for a safe update. Link to restricted material instead of copying it into the map. Do not put credentials, personal data, customer content, or large confidential excerpts in a handoff.

If no knowledge system is configured, state that the inventory is partial and use only the repository's existing records. Do not invent a new database, index, ownership model, or automatic scanner to fill the gap. Carry unresolved source identity or ownership into the reconciliation step.
