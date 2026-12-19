# Spec Delta

## ADDED Requirements

### Requirement: Multi-file lifecycle restore is recoverable
Before changing any target, lifecycle backup restore MUST retain durable recovery material for every existing target and record which targets were absent. If commit fails, it MUST restore all targets to their pre-restore contents and modes, or retain recovery material and clearly report partial recovery.

#### Scenario: A target replacement fails and compensation succeeds
- **GIVEN** every target has been captured before restore begins
- **WHEN** a staged replacement fails after one or more targets were replaced
- **THEN** all targets match their exact pre-restore contents and modes, newly created targets are removed, and restore reports the commit failure

#### Scenario: Compensation cannot restore every target
- **GIVEN** a staged replacement fails and a compensation write also fails
- **WHEN** restore reports the failure
- **THEN** it identifies partial recovery, retains all recovery material, and reports its location for manual recovery

#### Scenario: A successful multi-file restore completes
- **GIVEN** every staged entry passes checksum and path validation and all recovery material is prepared
- **WHEN** all target replacements succeed
- **THEN** all backup contents and modes are restored, `.augment/extensions.json` keeps its transaction semantics, and temporary recovery material is removed
