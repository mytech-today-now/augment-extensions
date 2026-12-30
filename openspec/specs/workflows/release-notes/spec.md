# workflows/release-notes Specification

## Purpose

Guides maintainers and agents to draft accurate, concise release notes from verified project evidence while following local policy and leaving release decisions with authorized people.

## Requirements

### Requirement: Release scope and claims use verified evidence
The workflow SHALL establish the candidate range from sources present in the consuming project and connect each material claim to reviewed changes or another authoritative source.

#### Scenario: A change has traceable user impact
- **WHEN** a release-note draft describes a behavior change
- **THEN** the draft identifies the verified source evidence and omits claims unsupported by the reviewed change set

#### Scenario: Source evidence is unavailable or conflicts
- **WHEN** the candidate range or material change evidence cannot be established consistently
- **THEN** the workflow marks the affected claim unresolved and does not invent a replacement explanation

### Requirement: Version proposals follow consuming project policy
The workflow SHALL identify the project's authoritative version source and documented release policy before proposing a version classification, and SHALL use SemVer categories only when that project uses SemVer.

#### Scenario: Project documents SemVer policy
- **WHEN** a candidate changes public compatibility in a way covered by the project's SemVer policy
- **THEN** the workflow records a proposed category and its compatibility evidence without changing version files or release state

#### Scenario: Project does not use SemVer or lacks policy
- **WHEN** the project uses another version scheme or its applicable version policy is unavailable
- **THEN** the workflow follows the documented scheme or marks the proposal as needing owner input without inventing SemVer rules

### Requirement: Drafting remains separate from human release decisions
The workflow SHALL follow the consuming project's existing audience, tone, format, and contribution policy and SHALL distinguish drafting, approval, canonical changelog edits, artifact generation, tagging, publication, and deployment.

#### Scenario: Draft is ready for review
- **WHEN** a draft has complete evidence and required checks are recorded
- **THEN** it remains a draft until the authorized project owner approves the relevant decision and action

#### Scenario: A release action is not authorized
- **WHEN** an agent prepares or reviews release notes without explicit authority for a release action
- **THEN** it does not modify version or release state, create tags, publish, or deploy as a side effect

### Requirement: Canonical changelog and generated artifacts remain consistent
The workflow SHALL identify the canonical release record and relevant generated outputs from current project documentation and configuration, and SHALL treat exports as generated when the project defines them that way.

#### Scenario: A generated export is relevant
- **WHEN** a configured multi-tool export is part of the release evidence
- **THEN** the review verifies its source, scope, supported provenance, and consistency using the consuming project's documented preview and conflict behavior

#### Scenario: An output conflicts with canonical sources
- **WHEN** a generated output has drift, an ownership conflict, or unclear source provenance
- **THEN** the workflow preserves the output, records the conflict, and requests owner review before replacement

### Requirement: Missing evidence and unsafe claims block or limit a draft
The workflow SHALL report failed, unavailable, unclear, or conflicting evidence honestly and SHALL exclude secrets, personal information, internal-only details, unsupported claims, and checks that were not run.

#### Scenario: A required check fails or was not run
- **WHEN** a required check fails or there is no evidence that it ran
- **THEN** the draft records the actual outcome and remains blocked or explicitly unverified according to project policy

#### Scenario: A claim contains sensitive or private information
- **WHEN** source material contains secrets, personal information, internal-only details, or restricted disclosure content
- **THEN** the workflow omits it from public notes and follows the project's disclosure and attribution rules

### Requirement: Examples are static, fictional, and bounded
The module SHALL provide self-contained examples that illustrate both evidence-backed review and a blocked or insufficient-evidence outcome without presenting sample actions or approvals as real.

#### Scenario: Reader uses an example
- **WHEN** a reader follows a module example
- **THEN** fabricated values and outcomes are labeled illustrative and no example claims a real release, approval, check, or publication occurred

### Requirement: Canonical module guidance is discoverable and browsable
The module SHALL use the canonical ID `workflows/release-notes` and declare contained guidance files for standard Augx discovery, search, show, GUI browsing, linking, and packaged use.

#### Scenario: Source or packaged consumer opens the module
- **WHEN** a user searches for or selects the module in the source checkout or an installed Augx package
- **THEN** the canonical ID appears once and the declared README, rules, and examples are available through existing manifest-driven behavior
