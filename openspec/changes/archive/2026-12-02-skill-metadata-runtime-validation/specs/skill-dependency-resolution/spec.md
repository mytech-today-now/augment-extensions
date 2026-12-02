# Spec Delta

## ADDED Requirements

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
