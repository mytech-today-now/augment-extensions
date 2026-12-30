# Spec Delta

## ADDED Requirements

### Requirement: Factory Droid receives current linked rules through project hooks
Augx SHALL support project-scoped Droid context refresh only through documented `UserPromptSubmit` and `SessionStart` hook outputs, preserving unrelated `.factory/settings.json` fields and tracking the Augx-owned handlers for safe disablement.

#### Scenario: Droid receives relevant linked guidance before a prompt
- **GIVEN** Droid hooks are enabled for a trusted project with linked Augx modules
- **WHEN** `UserPromptSubmit` runs for a user prompt
- **THEN** Augx selects relevant current rules and returns them through Droid's `hookSpecificOutput.additionalContext`

#### Scenario: Droid restores selected guidance after resume or compaction
- **GIVEN** a Droid session has a saved Augx module selection
- **WHEN** `SessionStart` runs with source `resume` or `compact`
- **THEN** Augx reloads only the current files in the saved selection and returns them through the documented context output

#### Scenario: Droid setup preserves unrelated settings
- **GIVEN** `.factory/settings.json` contains unrelated settings or hooks
- **WHEN** a user sets up or disables Augx refresh for Droid
- **THEN** Augx changes only its owned hook handlers and preserves unrelated values and edited handlers

#### Scenario: Unsupported Droid lifecycle input fails safely
- **WHEN** Droid sends malformed input or an unsupported hook event
- **THEN** Augx emits no cached rule content and does not block the user's prompt

### Requirement: Context setup and disable preview before mutation
The context CLI SHALL show the project-scoped settings paths and exact Augx-owned hook entries for setup or disable. It MUST NOT write host settings unless the user passes `--yes`, and it MUST print the same preview before applying a `--yes` operation. The terminal GUI SHALL show the same preview and require a default-no confirmation.

#### Scenario: CLI setup previews without writing
- **WHEN** a user runs `augx context setup` without `--yes`
- **THEN** Augx prints the planned host paths and Augx-owned hook configuration and leaves all files unchanged

#### Scenario: CLI disable previews without writing
- **WHEN** a user runs `augx context disable` without `--yes`
- **THEN** Augx prints the Augx-owned entries selected for removal and leaves all files unchanged

#### Scenario: Apply an explicit context change
- **WHEN** a user runs setup or disable with `--yes`
- **THEN** Augx prints the preview before writing and preserves unrelated settings and edited handlers
