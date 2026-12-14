# Mirror Unlink Specification

## Purpose

Makes mirror cleanup during module unlink safe to retry after filesystem or manifest failures, including when several modules are removed as one collection.

## Requirements

### Requirement: Unlink commits linked and mirror state together
The CLI SHALL preflight all tracked targets before mutation and SHALL either complete unlink or report a recoverable failure while retaining the linked-module record and mirror ownership state.

#### Scenario: A tracked target cannot be removed
- **WHEN** filesystem cleanup fails for a single module or any member of a collection
- **THEN** the linked-module configuration and mirror ownership records remain unchanged, removed targets are restored when possible, and any incomplete rollback is described with recovery instructions

#### Scenario: Coordination persistence fails
- **WHEN** mirror ownership persistence fails after target cleanup
- **THEN** unlink does not commit the linked-module configuration and restores cleaned targets when possible

#### Scenario: Linked-module configuration persistence fails
- **WHEN** writing the shortened linked-module configuration fails after mirror ownership persistence
- **THEN** unlink restores the previous mirror ownership records and cleaned targets when possible, while preserving the original linked-module configuration

#### Scenario: Collection cleanup fails at a later member
- **WHEN** cleanup fails at any collection member after earlier members were processed
- **THEN** all earlier target changes are rolled back when possible and no collection member is removed from the linked-module configuration

### Requirement: Hand-edited mirror targets remain user-owned after unlink
The CLI SHALL leave hand-edited tracked targets untouched, release their mirror ownership, and complete the module unlink with a warning that identifies the retained targets.

#### Scenario: A tracked copy has user edits
- **WHEN** unlink finds that a tracked copy no longer matches its recorded digest
- **THEN** the target remains untouched, the module is unlinked, its ownership entry is removed from the coordination manifest, and a warning identifies the target

#### Scenario: A tracked symlink no longer points to its recorded source
- **WHEN** unlink finds that a tracked symlink has been replaced or redirected
- **THEN** the target remains untouched, the module is unlinked, its ownership entry is removed from the coordination manifest, and a warning identifies the target
