# workflows/design-critique Specification

## Purpose

Provide a project-agnostic facilitated process for preparing, conducting, documenting, and following up on design critiques that produce actionable feedback grounded in the supplied artifact, project goals, and available evidence.

## ADDED Requirements

### Requirement: Establish a bounded purpose and shared context

The workflow SHALL guide the facilitator and participants to identify the artifact and revision, the decision or learning the session should support, intended users and relevant needs, project goals and constraints, applicable design sources, and questions in scope. It SHALL separate known requirements, assumptions, and preferences, record material context gaps, and leave product authority and terminology with the consuming project.

#### Scenario: A critique begins with missing context

- **WHEN** the artifact, goal, governing requirement, design source, or decision owner is unclear
- **THEN** the preparation record names the gap and how it limits the critique
- **AND** participants do not invent requirements, policy, or approval authority

### Requirement: Prepare inclusive participants and usable evidence

The workflow SHALL describe facilitator, presenter or design owner, and participant responsibilities without requiring a particular team structure. It SHALL provide a concise preparation checklist for the artifact, context, available evidence, constraints, agenda, access needs, and expected decision or follow-up. It SHALL set respectful norms that direct critique toward the work and its effects rather than the creator.

#### Scenario: Participants need different ways to contribute

- **WHEN** the facilitator prepares a session with varied access needs, roles, or familiarity
- **THEN** the preparation accounts for participation needs and shares enough context for considered feedback
- **AND** it does not assume a single format or team arrangement is suitable for every session

### Requirement: Facilitate evidence-centered discussion

The workflow SHALL provide an adaptable sequence for framing the session, orienting participants, collecting observations, discussing possible impact, asking clarifying questions, and identifying next steps. It SHALL guide facilitators to reduce anchoring, groupthink, domination by a few voices, premature solutioneering, and preference-only comments. It SHALL distinguish a preference from a defect or requirement and SHALL NOT require consensus.

#### Scenario: A participant offers a vague opinion

- **WHEN** a participant says an element feels confusing or should be more prominent without supporting detail
- **THEN** the facilitator prompts for the observed element, relevant goal, plausible impact, and a question or recommendation that can be examined
- **AND** the comment remains a preference or hypothesis until evidence or project authority supports a stronger claim

### Requirement: Record proportionate and actionable findings

The workflow SHALL teach participants to distinguish direct observation, interpretation, impact, question, recommendation, and unresolved assumption. A finding SHALL identify the artifact location or affected element, supporting evidence, relevant user or project goal, expected impact, and a proportionate next step. Priority, confidence, owner, status, and severity SHALL be recorded only when the consuming project has a suitable convention or the session explicitly agrees to use one.

#### Scenario: A finding relies on an assumption

- **WHEN** participants cannot verify an interpretation or its impact from available evidence
- **THEN** the finding labels the assumption and records a focused question, validation activity, or other appropriate next step
- **AND** it does not present an unsupported impact, severity, or score as fact

### Requirement: Synthesize, decide, and follow up transparently

The workflow SHALL explain how to combine duplicate comments without discarding distinct evidence, record disagreement and unanswered questions, distinguish decisions from suggestions, and assign follow-up only with an accountable owner and a clear outcome. It SHALL guide teams to revisit findings against a later revision and record what was checked and what remains unresolved. It SHALL leave decision rights with the consuming project.

#### Scenario: Participants disagree and an owner makes a decision

- **WHEN** the session includes differing recommendations and an authorized project owner chooses a next step
- **THEN** the record preserves the relevant disagreement, the decision and its owner, and any suggestion not adopted
- **AND** it assigns follow-up only when an owner and observable outcome are known

#### Scenario: A later revision is reviewed

- **WHEN** a team revisits a finding against a revised artifact
- **THEN** the record identifies the revision and evidence checked against the agreed outcome
- **AND** it keeps remaining uncertainty or unverified user impact visible

### Requirement: Keep the guidance static and complementary

The module SHALL state that its content is static guidance. It SHALL NOT claim to run a critique, inspect an artifact, conduct research, decide product policy, enforce standards, or prove usability, accessibility, or visual quality. It SHALL describe adjacent workflows as complementary and avoid replacing their discipline-specific guidance.

#### Scenario: A project links or browses the module

- **WHEN** an agent or project links or browses the module
- **THEN** the consumer receives written process guidance and illustrative artifacts only
- **AND** the consuming project remains authoritative for requirements, design sources, roles, terminology, severity conventions, and evidence

### Requirement: Declare contained guidance for generic discovery

The module SHALL use the canonical ID `workflows/design-critique`, declare all distributable module files in `files`, and expose only existing, contained readable guidance through `guiAssets`, excluding `module.json`.

#### Scenario: Source and packaged consumers discover and browse the module

- **WHEN** source CLI or installed package commands discover the module through its manifest
- **THEN** the canonical ID, relevant search terms, details, validation, README, rules, and examples are available through generic module behavior
- **AND** the GUI offers only declared contained guidance assets
