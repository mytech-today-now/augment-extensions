# Spec Delta

## ADDED Requirements

### Requirement: Recover locks from confirmed dead owners
Coordination manifest writers MUST reclaim a lock only after validating its owner record and token and confirming through supported process-liveness checks that the same-host owner process is absent. Recovery MUST be exclusive across competing writers.

#### Scenario: Recover a confirmed dead owner
- **GIVEN** a coordination lock has a valid owner record and the same-host owner process is confirmed absent
- **WHEN** a writer attempts to update the coordination manifest
- **THEN** it safely reclaims that lock, acquires the exclusive lock, and applies its update to the latest manifest

#### Scenario: Concurrent writers attempt recovery
- **GIVEN** two writers observe the same confirmed dead lock owner
- **WHEN** both writers attempt to reclaim the lock
- **THEN** no more than one writer reclaims it and enters the manifest update at a time, and the other writer retries normal exclusive acquisition

### Requirement: Preserve ambiguous coordination locks
Coordination manifest writers MUST leave locks untouched when owner data or process liveness is ambiguous, recovery cannot be safely serialized, or the lock belongs to another host. They MUST report the affected lock path and safe recovery steps, and MUST NOT infer staleness from age.

#### Scenario: Live or unverifiable owner
- **GIVEN** a lock owner process is alive, its PID may have been reused, or the operating system cannot confirm that it is absent
- **WHEN** a writer reaches its bounded lock wait
- **THEN** it leaves the lock and manifest unchanged and reports the lock path with safe next steps

#### Scenario: Invalid or foreign owner record
- **GIVEN** a lock owner record is missing, invalid, or identifies a different host
- **WHEN** a writer reaches its bounded lock wait
- **THEN** it leaves the lock and manifest unchanged and explains how to verify the owner before manual recovery
