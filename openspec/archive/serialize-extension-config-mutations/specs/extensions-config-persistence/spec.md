# Spec Delta

## Purpose

Defines safe persistence for `.augment/extensions.json` when multiple Augx commands mutate linked-module state at the same time or a save fails.

## ADDED Requirements

### Requirement: Serialize extension configuration mutations
Augx operations that read and modify `.augment/extensions.json` MUST acquire a shared cross-process lock before reading, apply the mutation to the latest valid configuration, and hold the lock through atomic persistence or guarded rollback.

#### Scenario: Independent links complete concurrently
- **GIVEN** two Augx processes link different modules in the same project
- **WHEN** both link operations complete
- **THEN** the resulting configuration contains both module records

#### Scenario: Link overlaps with unlink or update
- **GIVEN** a link operation overlaps an unlink or module update in the same project
- **WHEN** both operations complete
- **THEN** the resulting configuration is equivalent to a valid serial execution of both operations

#### Scenario: Pin applies to the latest configuration
- **GIVEN** a pin operation overlaps another configuration mutation
- **WHEN** both operations complete
- **THEN** the pin and the other operation's unrelated changes are present

### Requirement: Preserve valid configuration on lock or persistence failure
Augx MUST validate the candidate configuration before replacement and MUST leave the previous valid bytes unchanged when it cannot acquire the lock or atomically persist a mutation.

#### Scenario: Lock acquisition times out
- **GIVEN** another process holds the extension configuration lock beyond the bounded wait
- **WHEN** a command times out waiting for the lock
- **THEN** it performs no configuration mutation and reports the affected path and safe recovery steps without a raw exception stack

#### Scenario: Temporary write or replacement fails
- **GIVEN** `.augment/extensions.json` contains valid JSON
- **WHEN** writing or atomically replacing a candidate fails
- **THEN** the original bytes remain unchanged and parse as valid JSON

### Requirement: Preserve unrelated extension configuration data
Configuration mutations MUST preserve valid keys and values outside the fields they intentionally change, including unknown root and module fields.

#### Scenario: A mutation updates a configuration with extension data
- **GIVEN** the configuration contains unrelated settings and unknown fields
- **WHEN** a linked-module operation changes one module record
- **THEN** all unrelated fields retain their prior values
