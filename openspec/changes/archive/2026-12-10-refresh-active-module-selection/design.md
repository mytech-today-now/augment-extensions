# Design

## Context

`refreshContextForHost` selects linked modules on every user prompt. It already saves session-scoped module IDs and relative rule paths, reloads current files, and applies a per-host context budget. The saved selection is currently used only for an unmatched prompt recognized as a continuation, and it is written before current rule reads and budget filtering finish.

## Goals / Non-Goals

**Goals:**

- Make continuation, topic-change, and fresh-topic selection transitions deterministic.
- Keep the prior active selection during a continuation and merge newly matched linked selections without duplicates.
- Persist only rule paths present in the final injected context.

**Non-Goals:**

- Change host hook registration, supported hosts, module linking, version pins, or static export and mirror behavior.
- Store prompt text or rule content in session state.
- Add model-based relevance classification or external dependencies.

## Decisions

1. **Use explicit prompt cues for transitions.** Normalize prompt text before matching. A topic-change cue takes precedence anywhere in the prompt: `new topic`, `different task`, `switch to`, `switch topics`, `switch context`, `start a new task`, `separate question`, `unrelated question`, `moving on`, or `instead`. A continuation cue is recognized at the start of the prompt: `continue`, `please continue`, `keep going`, `go ahead`, `proceed`, `do that`, `implement it`, `make the change`, `finish it`, `carry on`, `also`, `and`, `then`, `yes`, `ok`, or `okay`. Prompts with neither cue are evaluated as a fresh selection. This preserves predictable behavior without saving conversation text.
2. **Merge only on a continuation.** Merge the previous saved selection with modules selected from the current prompt by canonical ID. For a module selected as individual files, union and deduplicate its relative paths. A selection for all rules takes precedence over a file subset while it is being loaded. Explicit unresolved module or rule-path diagnostics retain the existing fail-closed behavior and do not restore prior selection. Fresh prompts and topic changes use only current prompt matches.
3. **Derive saved state from rendered rules.** Load current selected sources and render within the existing host budget first. Convert only included rules into saved module IDs and relative file paths, then write that selection for prompt and resume events. This keeps compaction recovery aligned with what was injected, including after read failures or budget omissions.
4. **Fail safely when state cannot be updated.** Keep the existing atomic write. If it fails, report `SESSION_STATE_WRITE_FAILED`, try to remove the previous session selection so it cannot restore an obsolete active set, and include a second safe diagnostic if removal also fails. Do not inject selected rules for a refresh that could not be persisted. Re-render diagnostics within the same context budget.

## Risks / Trade-offs

- **Prompt cues can miss or misclassify ambiguous transitions.** Keep the cue lists small, deterministic, and covered by explicit continuation, topic-change, and unrelated-prompt tests.
- **Budget filtering can reduce the set restored after compaction.** Persist only paths included by the renderer so resumed context matches the last successful injection.
- **A host may not invoke hooks as expected.** Unit and synthetic hook tests verify Augx output only; live host activation and provider behavior remain outside local test evidence.
