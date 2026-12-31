# workflows/ui-design-review Specification

## Purpose

Give reviewers a repeatable way to evaluate changed interfaces against user goals, the consuming product's design authority, applicable accessibility expectations, and observed behavior.

## Requirements

### Requirement: A review records scope and product authority

The workflow SHALL direct reviewers to identify the changed screen, component, route or journey, revision, intended behavior, requirements, platforms, and available evidence. It SHALL establish the consuming product's design-system sources, existing tokens and components, platform conventions, accessibility target, and review policy before judging the change.

#### Scenario: Review begins with incomplete product guidance
- **WHEN** a reviewer cannot find an applicable design source, accessibility target, or policy
- **THEN** the review records the missing source and treats affected advice as a recommendation until the project resolves its target
- **AND** the reviewer does not invent product requirements, tokens, platform behavior, or approval rules

### Requirement: A review compares the interface with user goals and established patterns

The workflow SHALL guide reviewers to compare relevant information grouping, navigation, hierarchy, typography, spacing, color, content density, and interaction with the product's established patterns and the change's intended user goals.

#### Scenario: Review a changed information screen
- **WHEN** a screen rearranges content or introduces a new interaction
- **THEN** the review identifies applicable product patterns and explains any observed mismatch or recommendation in relation to user goals
- **AND** personal preference alone is not reported as a defect

### Requirement: A review checks applicable accessibility and input paths

The workflow SHALL guide reviewers to assess applicable semantics and accessible names, keyboard operation, focus order and visibility, non-color cues, text resizing or zoom, contrast, reduced motion, and alternative input methods against the consuming project's adopted target.

#### Scenario: Review a control with an unavailable input path
- **WHEN** a reviewer can reproduce a control that cannot be reached or operated with an applicable input method
- **THEN** the finding records the tested path, observed behavior, relevant project requirement or target, and affected user task
- **AND** untested assistive technology or input paths remain explicitly unverified

### Requirement: A review covers relevant states and presentation variations

The workflow SHALL prompt reviewers to consider applicable loading, empty, error, recovery, success, and interruption states, as well as responsive layout, orientation, localization, and theme variation when relevant to the product and change.

#### Scenario: Review a journey with a failed action
- **WHEN** an action can fail or be interrupted
- **THEN** the review checks the applicable failure and recovery states and records any state or presentation variation that could change the result
- **AND** it labels uninspected states or variations as not verified

### Requirement: Findings distinguish defects, advice, risks, and questions

The workflow SHALL distinguish reproducible defects from design recommendations, risks, and unanswered questions. Each finding SHALL identify a specific artifact and state, an observed or reproducible fact, an applicable requirement or design-system reference when available, user impact, uncertainty, a focused correction, and a repeatable regression check.

#### Scenario: Record a concern without a controlling requirement
- **WHEN** a reviewer identifies a design concern but cannot find a governing product requirement
- **THEN** the record labels it as a recommendation, risk, or question and states the missing authority or evidence
- **AND** it does not assign unsupported severity or present preference as a requirement

### Requirement: Human validation and review claims remain evidence based

The workflow SHALL require qualified human validation for consequential findings and decisions reserved by local policy. It SHALL direct reviewers to state inspection limits and SHALL NOT claim accessibility conformance, usability research, device coverage, or browser coverage beyond collected evidence.

#### Scenario: Report a limited review
- **WHEN** a review uses only static inspection or a subset of available environments
- **THEN** the report names the evidence and untested paths and routes consequential decisions to the required human authority
- **AND** it does not imply certification, research, or broader platform coverage

### Requirement: UI review guidance remains static and uses generic module management

The module SHALL provide project-agnostic written guidance and an explicitly fictional example with synthetic artifacts and findings. It SHALL be discoverable, searchable, browsable, linkable, unlinkable, and packageable through existing manifest-driven Augx behavior without a UI-review-specific runtime branch.

#### Scenario: Browse the source or packaged module
- **WHEN** a user searches for the module or opens its declared guidance through Augx
- **THEN** the canonical module appears once and its README, rules, and synthetic example are available as static text
- **AND** module metadata is not exposed as guidance and browsing does not execute module content

#### Scenario: Link and unlink in a consuming project
- **WHEN** a user links and then unlinks the workflow through existing module controls
- **THEN** only this module's link is added or removed
- **AND** unrelated project configuration, module links, and user-authored files are preserved
