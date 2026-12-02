# skill-dependency-resolution Specification

## Purpose

Defines safe, predictable loading of skills with dependencies, including bounded failure behavior and recovery when metadata contains an invalid graph.

## Requirements

### Requirement: Detect cyclic skill dependencies

The skill loader MUST detect a dependency already on the active resolution path before descending into it. Cycle failures MUST identify the cycle with a concise chain containing only validated skill identifiers.

#### Scenario: Skill depends on itself
- **WHEN** a skill declares itself as a dependency
- **THEN** loading fails with a cycle error before stack exhaustion
- **AND** the error identifies the skill in a bounded dependency chain

#### Scenario: Two skills depend on each other
- **WHEN** skill A depends on skill B and skill B depends on skill A
- **THEN** loading fails with a cycle error before stack exhaustion
- **AND** the error describes the cycle from A through B back to A

#### Scenario: Cycle contains an invalid display identifier
- **WHEN** cycle metadata contains an identifier outside the accepted safe identifier format
- **THEN** loading fails without including that raw identifier in the error chain

### Requirement: Bound dependency graph resolution

The skill loader MUST reject dependency graphs that exceed configured internal depth or visited-node limits before traversal can exhaust process resources. A failed graph MUST NOT leave a partial result in the skill cache.

#### Scenario: Dependency chain exceeds the depth limit
- **WHEN** an acyclic dependency chain exceeds the supported depth
- **THEN** loading fails with a deterministic bounded-resolution error before stack exhaustion
- **AND** no incomplete root result is cached

#### Scenario: Dependency graph exceeds the visit limit
- **WHEN** dependency traversal exceeds the supported number of node visits
- **THEN** loading fails with a deterministic bounded-resolution error
- **AND** no incomplete root result is cached

### Requirement: Preserve valid acyclic dependency behavior

The skill loader MUST accept valid acyclic graphs, preserve depth-first dependency order, and retain existing token-budget accounting. Reaching a shared dependency on separate completed branches MUST NOT be reported as a cycle.

#### Scenario: Load a leaf and a dependency chain
- **WHEN** a skill has no dependencies or has an acyclic dependency chain within the limits
- **THEN** loading succeeds with dependencies before their dependants
- **AND** total tokens equal the existing sum of skill and resolved dependency token budgets

#### Scenario: Load a diamond graph and independent roots
- **WHEN** two branches share an acyclic dependency and a batch also includes an independent root
- **THEN** loading succeeds without a false cycle
- **AND** dependency order and existing per-branch token accounting are preserved

#### Scenario: Retry after correcting a failed graph
- **WHEN** a cyclic skill is corrected and loaded again
- **THEN** the corrected graph loads successfully without clearing unrelated cache entries

### Requirement: Recover from skill injection load failures

The interactive skill menu MUST report dependency and file-loading failures without printing skill content or a raw stack, then return control to the selected skill's menu flow so the user can correct metadata and retry or return to browsing.

#### Scenario: Cycle stops GUI skill injection
- **WHEN** the user requests injection of a cyclic skill
- **THEN** the GUI prints `Skill injection stopped: cyclic dependency detected.` and any safe bounded cycle chain
- **AND** no partial injection content is printed or written
- **AND** the selected skill remains available for retry or return to browsing

#### Scenario: Skill file cannot be loaded
- **WHEN** a selected skill or dependency cannot be parsed or read during injection
- **THEN** the GUI prints a recoverable error without a raw stack
- **AND** the user can return to the skill menu
