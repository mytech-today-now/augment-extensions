# Spec Delta

## ADDED Requirements

### Requirement: Deterministic active module selection across prompts

For each user prompt, Augx SHALL merge the saved active selection with newly relevant linked modules only for a continuation. A topic change SHALL replace the selection, and a prompt with no relevant module SHALL clear it.

#### Scenario: Continuation keeps a prior module

- **GIVEN** a session has an active linked module selection
- **WHEN** the next prompt begins with a continuation cue and matches no new module
- **THEN** Augx refreshes the still-linked selection from current local rule sources

#### Scenario: Continuation adds another linked module

- **GIVEN** a session has an active linked module selection
- **WHEN** the next prompt begins with a continuation cue and matches another linked module
- **THEN** Augx includes both the saved selection and the newly matched module once each

#### Scenario: Topic change replaces the selection

- **GIVEN** a session has an active linked module selection
- **WHEN** the next prompt contains a topic-change cue and matches a different linked module
- **THEN** Augx includes the new selection and excludes the prior module and its rule content

#### Scenario: Unrelated prompt clears the selection

- **GIVEN** a session has an active linked module selection
- **WHEN** the next prompt matches no linked module and has no continuation cue
- **THEN** Augx injects no prior rule content and saves an empty active selection

### Requirement: Persisted selection matches injected rules

After refreshing a session with an available session ID, Augx SHALL persist only the linked module IDs and relative rule paths for rule files included in the final injected context.

If Augx cannot persist the refreshed active selection, it SHALL fail closed by injecting no selected rule files and SHALL attempt to clear the previous saved selection.

#### Scenario: Invalid or unreadable source is removed from active state

- **GIVEN** a saved module is unavailable, violates its linked version constraint, or a selected rule cannot be read
- **WHEN** the session refresh completes
- **THEN** Augx reports a diagnostic, injects no stale content for that source, and excludes it from the saved active selection

#### Scenario: Budget omissions are absent from saved state

- **GIVEN** one or more selected rule files exceed the host context budget
- **WHEN** the session refresh completes
- **THEN** omitted files are absent from injected context and saved active selection

#### Scenario: Compaction restores the current active paths

- **GIVEN** a session has a saved active selection and a selected rule source changes
- **WHEN** a supported host resumes after compaction
- **THEN** Augx reloads only the saved relative paths from current local sources and keeps the persisted selection aligned with the injected files

#### Scenario: Active selection cannot be saved

- **GIVEN** a session has a saved active selection
- **WHEN** Augx cannot write the refreshed selection
- **THEN** Augx injects no selected rule files, reports a diagnostic, and attempts to clear the prior saved selection
