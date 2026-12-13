# Mirror Operation Recovery Specification

## Purpose

Provides durable recovery for mirror operations interrupted before their ownership metadata is committed, while preserving targets changed by users or other writers.

## Requirements

### Requirement: Mirror mutations have a durable recovery signal
The CLI SHALL persist enough prior and expected target state to recover an operation before it performs the first mirror target mutation. If that recovery signal cannot be persisted, the operation SHALL fail before changing mirror targets.

#### Scenario: Process stops during mirror materialization
- **WHEN** the process terminates after changing one or more mirror targets and before ownership metadata is committed
- **THEN** a durable operation journal remains under the project recovery directory and identifies the operation's module and affected targets

#### Scenario: Journal cannot be written
- **WHEN** the recovery directory or journal cannot be safely created or persisted
- **THEN** the CLI reports the affected recovery path and performs no mirror target mutation

### Requirement: Recovery is idempotent and ownership checked
Before a later mirror operation mutates targets, the CLI SHALL reconcile applicable incomplete journals. Recovery SHALL use the current mirror ownership records and journaled file states to distinguish an uncommitted operation from a completed one.

#### Scenario: Prior ownership still matches
- **WHEN** recovery finds an incomplete journal, current ownership still matches the journal's prior state, and every target is unchanged or matches the interrupted operation's expected output
- **THEN** recovery restores the prior target states, removes the journal after successful reconciliation, and permits the requested operation to proceed

#### Scenario: Ownership was committed before termination
- **WHEN** recovery finds that current mirror ownership matches the journal's completed state and targets still match the recorded operation output
- **THEN** recovery finalizes the journal without undoing the committed mirror operation

#### Scenario: Reconciliation is repeated
- **WHEN** recovery is run again after an earlier recovery stopped partway through restoring targets
- **THEN** targets already restored to their prior state remain unchanged and the remaining safe restorations complete without replacing user data

### Requirement: Recovery preserves changed targets and fails closed
The CLI SHALL preserve any target or ownership state that no longer matches either the journaled prior state or the operation's expected output, and SHALL identify the affected paths with safe next steps.

#### Scenario: Target was edited after interruption
- **WHEN** a target differs from both its journaled prior state and the interrupted operation's expected output
- **THEN** recovery leaves that target byte-for-byte unchanged, performs no recovery writes for the blocked transaction, retains the journal, and reports the target and recovery instructions

#### Scenario: Another operation changed ownership
- **WHEN** current mirror ownership matches neither the journal's prior nor completed state, or another module claims an affected target
- **THEN** recovery preserves all affected targets and ownership records, retains the journal, and reports the manifest and target paths to inspect
