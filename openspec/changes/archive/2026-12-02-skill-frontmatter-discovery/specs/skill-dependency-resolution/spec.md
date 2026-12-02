# Spec Delta

## MODIFIED Requirements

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

## ADDED Requirements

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
