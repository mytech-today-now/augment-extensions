# Spec Delta

## Purpose

Provide a repeatable way to apply and review an adopting project's brand guidance across human-created and AI-generated interface and content work while preserving local authority, accessibility, localization, and approval requirements.

## ADDED Requirements

### Requirement: Establish authoritative brand sources and decision owners

The workflow SHALL direct contributors to find the consuming project's current brand sources, responsible owners, applicable policies, and approval routes. It SHALL treat missing or conflicting sources as unresolved project decisions and SHALL NOT invent brand policy or a universal precedence rule.

#### Scenario: Brand sources or owners are missing
- **WHEN** a contributor cannot identify the current source or responsible decision owner for a material brand choice
- **THEN** the contributor records the gap and asks the appropriate project owner before presenting an invented choice as policy

#### Scenario: Applicable sources conflict
- **WHEN** brand guidance conflicts with another project requirement or with another brand source
- **THEN** the contributor records the affected sources and impact, follows any documented project conflict process, and escalates an unresolved material decision to its owner

### Requirement: Apply voice and tone from documented project guidance

The workflow SHALL guide contributors to apply documented voice and tone for the relevant audience, purpose, channel, and content type. It SHALL distinguish approved rules from examples, preferences, and assumptions, and SHALL NOT invent brand traits or claims.

#### Scenario: A content brief lacks voice guidance
- **WHEN** a contributor prepares content for a context whose approved voice or tone is not documented
- **THEN** the contributor records the missing decision, asks the responsible owner when material, and avoids treating a sample or personal preference as approved policy

#### Scenario: Tone varies by audience or channel
- **WHEN** the project documents different tone choices for audiences, channels, or situations
- **THEN** the contributor applies the documented choice for the current context while retaining the approved brand voice and factual meaning

### Requirement: Apply visual identity within product and content constraints

The workflow SHALL guide contributors to use documented visual identity and the consuming project's design system for applicable interfaces and content. It SHALL preserve accessibility, inclusive presentation, responsive behavior, localization, legal requirements, and platform constraints, and SHALL NOT prescribe a universal palette or type system.

#### Scenario: Visual brand guidance conflicts with an applicable requirement
- **WHEN** a visual choice conflicts with an applicable accessibility, localization, legal, usability, or platform requirement
- **THEN** the contributor does not sacrifice that requirement for visual similarity and records and escalates the conflict under the consuming project's process

#### Scenario: A brand asset or token is not documented
- **WHEN** the needed logo, color, type, imagery, or design-system choice has no verified project source
- **THEN** the contributor records the unknown and requests the project decision or an approved alternative instead of creating a new rule

### Requirement: Prepare AI-assisted work from approved context

The workflow SHALL guide teams to brief AI-assisted work with the applicable project sources, audience, purpose, channel, constraints, acceptance criteria, and permitted material. It SHALL treat model output as a candidate that must be checked against those sources and SHALL NOT treat generation as approval or evidence of compliance.

#### Scenario: An AI draft includes unsupported brand claims
- **WHEN** a review finds a claim, visual choice, or brand rule in AI output that is not supported by the brief or approved sources
- **THEN** the reviewer verifies, removes, qualifies, or escalates it before the work can be approved

#### Scenario: The approved source cannot be provided to an AI system
- **WHEN** privacy, licensing, access, or project policy prevents providing a source to the selected AI system
- **THEN** the team uses an authorized description or review path and records the limitation without bypassing the restriction

### Requirement: Review human-created and AI-generated work with traceable criteria

The workflow SHALL provide applicable, evidence-based review criteria for both human-created and AI-generated work. It SHALL direct reviewers to distinguish observed mismatches from preferences, identify the artifact and relevant source, and state what was checked and what remains unknown.

#### Scenario: A review finds a possible mismatch without a controlling rule
- **WHEN** a reviewer observes a difference but cannot find an applicable project requirement
- **THEN** the review labels the item as a recommendation, assumption, or question and identifies the missing authority instead of calling it a policy violation

#### Scenario: A review covers only part of an artifact
- **WHEN** only selected screens, assets, channels, or content have been reviewed
- **THEN** the review names the inspected scope and leaves the unreviewed areas explicitly unverified

### Requirement: Record decisions, exceptions, and approval status

The workflow SHALL guide teams to record the applicable source, artifact or revision, review evidence, unresolved questions, exception rationale, responsible owner, and decision status when useful to the project. It SHALL distinguish proposed work from owner-approved work and preserve any approval gates required by local policy.

#### Scenario: An exception is proposed
- **WHEN** a contributor proposes an exception to documented brand guidance
- **THEN** the record identifies the affected rule, reason, alternatives, impact, owner, and pending or approved status according to the project's process

#### Scenario: Work is changed after approval
- **WHEN** approved work changes in a way that affects a reviewed brand decision
- **THEN** the team identifies the changed revision and repeats the review or approval steps required by the consuming project

### Requirement: Keep brand guidance and review records current

The workflow SHALL direct maintainers to revisit local references, ownership, approval routes, and linked guidance when project brand sources or governance change. It SHALL preserve historical decisions as records rather than silently treating them as current policy.

#### Scenario: A source or owner changes
- **WHEN** a project changes its brand source, ownership, or approval process
- **THEN** the maintainer checks affected guidance and active records, updates the local references, and communicates unresolved migration work to the responsible owner

### Requirement: Keep the module static, project-agnostic, and manifest-discoverable

The module SHALL provide written guidance and clearly fictional examples only. It SHALL NOT inspect a consuming project, enforce brand policy at runtime, guarantee compliant output, or replace required human review. It SHALL be discoverable through its canonical manifest and generic Augx module behavior.

#### Scenario: A project links or browses the module
- **WHEN** a contributor links or browses `workflows/brand-consistency`
- **THEN** Augx provides declared static guidance and examples without claiming that project policy was inspected or enforced

#### Scenario: An example is reused
- **WHEN** a contributor adapts a module example
- **THEN** the contributor treats it as fictional illustration, replaces placeholders with verified project information, and follows the consuming project's approval process
