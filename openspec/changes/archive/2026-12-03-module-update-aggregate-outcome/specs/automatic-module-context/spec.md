# Spec Delta

## ADDED Requirements

### Requirement: Routine module updates report aggregate outcomes
Routine bulk and targeted module updates SHALL return separate succeeded, unchanged, skipped, and failed records. A succeeded update SHALL represent a version change persisted to the project manifest. If any requested eligible module fails, the command SHALL preserve persisted successes, report partial completion, and exit with a nonzero status. Per-module failures SHALL use safe reason codes without exposing parser excerpts.

#### Scenario: A healthy update persists beside a failed module
- **GIVEN** a project has one module with a newer local source and another whose source is unavailable or invalid
- **WHEN** the user runs a routine update and the updated manifest is saved
- **THEN** the result reports only the saved version change as succeeded, keeps the failed record at its original version with a safe reason code, prints `Update partially completed; some modules were not changed.`, reports matching counters, and exits nonzero

#### Scenario: Every selected module fails
- **GIVEN** every selected unpinned module has an unavailable or invalid local source
- **WHEN** the user runs a routine update
- **THEN** the result contains no succeeded records, reports each failure with a safe reason code, leaves the manifest unchanged, and exits nonzero without printing a full-success message

#### Scenario: The final manifest save fails
- **GIVEN** one or more selected modules have valid updates but the atomic manifest save fails
- **WHEN** the user runs a routine update
- **THEN** the prior manifest remains unchanged, no candidate is reported as succeeded, each candidate is reported as failed with a configuration-save reason, and the command reports zero committed updates

#### Scenario: Selected modules are already at or ahead of source
- **GIVEN** selected unpinned modules are already at their source versions or have versions newer than their local sources
- **WHEN** the user runs a routine update
- **THEN** the result reports each module as unchanged, preserves manifest bytes, and exits successfully
