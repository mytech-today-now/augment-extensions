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

The interactive skill menu MUST report dependency and file-loading failures without printing skill content or a raw stack, then return control to the selected skill's menu flow so the user can correct metadata and retry or return to browsing. Returning after a failure MUST retain the current category and selected skill as the menu defaults when they remain available.

#### Scenario: Cycle stops GUI skill injection
- **WHEN** the user requests injection of a cyclic skill
- **THEN** the GUI prints `Skill injection stopped: cyclic dependency detected.` and any safe bounded cycle chain
- **AND** no partial injection content is printed or written
- **AND** the selected skill remains available for retry or return to browsing

#### Scenario: Skill file cannot be loaded
- **WHEN** a selected skill or dependency cannot be parsed or read during injection
- **THEN** the GUI prints a recoverable error without a raw stack
- **AND** the user can return to the skill menu

#### Scenario: Return after skill validation failure
- **WHEN** validation fails for a selected skill and the user returns to browsing
- **THEN** the current category and selected skill remain the menu defaults if they are still available

### Requirement: Parse skill frontmatter across supported line endings
The skill parser MUST accept LF and CRLF frontmatter delimiter lines in any combination, accept one leading UTF-8 BOM as an encoding marker, and preserve all body text after the closing delimiter.

#### Scenario: Equivalent line endings and leading BOM
- **WHEN** equivalent skill files use LF, CRLF, mixed delimiter endings, or one leading UTF-8 BOM
- **THEN** they produce identical metadata and body text, including when the body has no final newline

#### Scenario: Missing frontmatter delimiters
- **WHEN** a skill file lacks an opening or closing frontmatter delimiter
- **THEN** parsing reports a missing-frontmatter error and does not infer metadata from the body

#### Scenario: Invalid YAML frontmatter
- **WHEN** a skill file has delimiters but invalid YAML
- **THEN** parsing reports an invalid-YAML error distinct from missing frontmatter

### Requirement: Report skipped skill files safely
Skill discovery MUST keep valid skills available when another file is skipped and expose the skipped count with a safe relative path and error category for each file, without including skill body or YAML excerpts. File read failures MUST remain distinguishable from syntax failures.

#### Scenario: Mixed valid and invalid skills
- **WHEN** discovery finds valid LF and CRLF skills alongside a malformed skill
- **THEN** both valid skills remain selectable and the malformed file is reported with a safe relative path and category

#### Scenario: Every discovered skill is rejected
- **WHEN** skill files exist but all fail to parse or read
- **THEN** the user is told that files were rejected and is not told that no skill files exist
- **AND** the user can inspect the reported relative paths or run skill validation for details

#### Scenario: Skill file cannot be read
- **WHEN** a discovered skill file raises an unexpected read error
- **THEN** discovery reports a read-error category without exposing the raw error or file contents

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

### Requirement: Validate skill metadata runtime shapes
The skill parser MUST validate the YAML root and all known metadata fields before exposing a skill to discovery or loading. It MUST preserve unknown extension fields and MUST NOT coerce invalid values.

#### Scenario: YAML root is not a mapping
- **WHEN** frontmatter parses to null, an array, or a scalar
- **THEN** the skill is rejected with a safe metadata shape diagnostic

#### Scenario: Required and optional fields have invalid types
- **WHEN** a required field has the wrong type, or a present optional field has a type outside its declared contract
- **THEN** the skill is rejected before it is exposed to callers

#### Scenario: Budget and identifier arrays have invalid shapes
- **WHEN** `tokenBudget` is not a finite integer from 500 through 10000, or `dependencies`, `tags`, or `replaces` is present but is not an array of non-empty identifier strings
- **THEN** the skill is rejected before token arithmetic or dependency traversal

#### Scenario: Valid metadata and extension fields
- **WHEN** metadata uses a supported category, a valid semantic version including a prerelease, a valid token budget, valid optional fields, and unknown extension fields
- **THEN** parsing preserves the metadata fields and content, including unknown extension fields, without changing command tokenization or absent optional values

### Requirement: Report invalid metadata before injection
Skill loading and injection MUST stop when the requested skill or a referenced dependency has invalid runtime metadata, and MUST report safe field names with expected types without exposing YAML, skill content, or command environment values.

#### Scenario: Requested skill has invalid metadata
- **WHEN** injection selects a skill whose metadata fails runtime validation
- **THEN** injection reports `Skill metadata is invalid; injection was not started.` with actionable safe field details and emits no skill content
- **AND** the interactive flow remains available to correct the metadata and retry or return to browsing

#### Scenario: Referenced dependency has invalid metadata
- **WHEN** dependency resolution reaches a skill whose metadata fails runtime validation
- **THEN** loading stops before using its budget or dependencies and does not inject a partial result
