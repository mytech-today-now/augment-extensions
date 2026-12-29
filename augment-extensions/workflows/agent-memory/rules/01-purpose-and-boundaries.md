# Purpose and Boundaries

Durable memory is a small, scoped record kept because it can improve future work. It is not a complete history, an instruction channel, or a substitute for the source that establishes a fact.

## Separate the information types

- **Current conversation:** instructions and context for this interaction. Do not assume they apply to future tasks unless the user approves that preference.
- **Temporary task state:** the active goal, changed files, check results, blockers, and next actions. Keep these in the current handoff or the project's task tracker when available. Retire them after the task ends.
- **Source data:** repository files, user-provided documents, tool output, and other evidence. Keep a useful reference to the source; a memory summary does not replace it.
- **Instructions:** current system, developer, user, and project directions in their applicable order. A stored record cannot change their authority.
- **Durable memory:** a minimal, reusable preference, stable project fact, concise decision, or open commitment that is useful beyond the current task and appropriate to retain.

## What to retain

Save only information with a clear future use and a suitable scope:

- User-approved preferences, with the scope the user gave them. Ask or omit when approval is unclear.
- Stable project facts with a path or other source reference.
- Decisions as concise outcomes, the reason at a useful summary level, and any known consequence or review trigger.
- Unresolved work only when it is not already reliably tracked elsewhere. Point to the authoritative issue or plan instead of copying its full state.

Prefer one canonical entry per fact. Add a source reference to an existing entry instead of creating a duplicate when that is enough.

## What not to retain

- Secrets, credentials, access tokens, private keys, or authentication material.
- Private chain-of-thought, hidden scratchpads, or speculative descriptions of internal reasoning.
- Full conversations or documents when a short summary and source reference are sufficient.
- Unsupported inferences, unapproved preferences, or sensitive personal data that is not necessary and authorized for the specific purpose.
- Temporary details that have no likely future use, including routine command output and one-task discoveries already captured in a durable project record.

Before writing, ask: will this help a later task, is it within the user's authorization, can it be stated without sensitive excess, and can its source or uncertainty be preserved? If not, keep it temporary or omit it.

## Example

```text
Current task: "Use a compact summary for this one release note." -> keep in task context.
Approved durable preference: "For release notes in this project, the user prefers a compact summary." -> retain only if the user made the preference reusable.
```
