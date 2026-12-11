# Spec Delta

## ADDED Requirements

### Requirement: Routine module updates refresh recorded copy mirrors
After a module version is persisted, a routine update SHALL refresh only its Augx-recorded copy-mode targets and update their ownership digests. Symlink entries SHALL retain their existing behavior. A module at its source version SHALL allow targeted mirror retries without rewriting the module manifest. Hand-edited copy targets SHALL remain untouched and be reported with their exact path and a safe relink action. Any mirror refresh failure SHALL make the command exit nonzero.

#### Scenario: A committed update refreshes recorded copies only
- **GIVEN** an eligible module has a newer local source and recorded copy-mode and symlink mirrors
- **WHEN** the module version is persisted successfully
- **THEN** Augx refreshes only recorded copy-mode targets, updates their recorded digests, and leaves symlink targets and records unchanged

#### Scenario: A hand-edited copy target is not overwritten
- **GIVEN** a module has a recorded copy target whose content differs from its recorded digest
- **WHEN** the module update is persisted and mirror refresh is attempted
- **THEN** the target bytes remain unchanged, the aggregate outcome identifies the exact target and a safe relink action, and the command exits nonzero

#### Scenario: A targeted update retries a failed mirror refresh
- **GIVEN** a module version is already current and an earlier mirror refresh failed
- **WHEN** the user runs a targeted update after resolving the target conflict
- **THEN** Augx retries the recorded copy mirror, reports the refreshed target, leaves the module manifest bytes unchanged, and exits successfully

#### Scenario: An already-current copy mirror is unchanged
- **GIVEN** a selected module is at its source version and every recorded copy target matches current source content
- **WHEN** the user runs a routine update
- **THEN** the result reports the mirror targets as unchanged, preserves module manifest bytes, and exits successfully
