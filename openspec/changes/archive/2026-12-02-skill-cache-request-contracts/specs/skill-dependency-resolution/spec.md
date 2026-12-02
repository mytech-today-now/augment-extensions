# Spec Delta

## ADDED Requirements

### Requirement: Apply each request's skill loading constraints

The skill loader MUST apply the current request's token limit and dependency-resolution setting on every load, including when a result for the skill was loaded earlier.

#### Scenario: Cached graph exceeds a lower token limit
- **WHEN** a skill graph is cached under a higher token limit and a later request sets a lower limit than the graph total
- **THEN** the later request fails with `Skill exceeds the requested context budget; choose a smaller skill or raise the limit.`
- **AND** the selected limit remains unchanged

#### Scenario: Cached graph is requested without dependencies
- **WHEN** a skill is loaded with dependencies and a later request disables dependency resolution
- **THEN** the later result contains no dependencies and counts only the requested skill's tokens

### Requirement: Isolate and refresh cached skill sources

The skill loader MUST identify cached results by their resolved project and skill source, and MUST invalidate results when any source in the resolved graph changes.

#### Scenario: Same skill identifier exists in separate projects
- **WHEN** the same skill identifier is loaded from two project roots in one process
- **THEN** each result contains the skill source from its requested project

#### Scenario: A skill source changes after loading
- **WHEN** a skill or one of its resolved dependencies changes after a successful load
- **THEN** the next cached request reflects the changed source and dependency graph

### Requirement: Keep failed and caller-modified results out of later loads

The skill loader MUST NOT reuse incomplete results after read or dependency-graph failures, and caller changes to a returned result MUST NOT affect a later load.

#### Scenario: Resolution fails after reading part of a graph
- **WHEN** a source read fails or dependency resolution throws before the graph completes
- **THEN** no partial graph is reusable by a later request

#### Scenario: Caller modifies a loaded result
- **WHEN** a caller changes returned skill metadata, content, or dependency objects
- **THEN** a later cached request returns the original source values and graph

#### Scenario: Cache is disabled for a request
- **WHEN** a load request disables caching
- **THEN** the loader resolves the current sources without reading or writing a cached result

### Requirement: Recover from context budget failures in skill injection

Interactive skill injection MUST report context budget failures with explicit user-controlled recovery guidance and return to the skill menu flow.

#### Scenario: GUI injection exceeds the context budget
- **WHEN** the selected skill graph exceeds the injection context limit
- **THEN** the GUI displays `Skill exceeds the requested context budget; choose a smaller skill or raise the limit.`
- **AND** it does not print or write injection content
- **AND** the user can return to browsing or retry injection
