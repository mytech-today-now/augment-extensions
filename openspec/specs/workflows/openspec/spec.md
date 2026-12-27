# workflows/openspec Specification

## Purpose

Provide a reusable workflow module that guides teams from a scoped change proposal through specifications, implementation, verification, and repository-supported closeout.

## Requirements

### Requirement: Change proposals establish a reviewable scope

The module SHALL guide authors to state the problem, intended outcome, scope, constraints, assumptions, and observable acceptance criteria before implementation begins.

#### Scenario: Review a proposed change
- **GIVEN** a proposed change is ready for review
- **WHEN** a maintainer reads its proposal
- **THEN** the proposal identifies the problem, desired outcome, included and excluded scope, constraints, and measurable acceptance criteria

### Requirement: Delta specifications describe changed behavior

The module SHALL guide authors to create capability-scoped OpenSpec deltas using the repository's supported file layout, requirement headings, normative language, and testable scenarios.

#### Scenario: Describe a new or changed capability
- **GIVEN** an accepted proposal requires a new or changed behavior
- **WHEN** its specification delta is drafted
- **THEN** new behavior uses ADDED requirements, changed behavior uses complete MODIFIED requirements, and removed behavior states its reason and migration path
- **AND** each requirement has at least one scenario with a trigger and observable outcome

### Requirement: Tasks trace to approved artifacts and repository tracking

The module SHALL guide authors to derive ordered, actionable tasks from accepted proposal criteria and specification scenarios, and to keep required Beads and coordination records aligned without implying automatic issue creation.

#### Scenario: Break an accepted change into work
- **GIVEN** the proposal and specification deltas are accepted
- **WHEN** the implementation plan is prepared
- **THEN** tasks are ordered by dependencies, name concrete outputs and verification evidence, and map to Beads issues when repository policy requires task tracking
- **AND** the plan does not claim OpenSpec automatically creates or updates Beads issues

### Requirement: Implementation follows explicit alignment gates

The module SHALL guide implementers to check the approved proposal, deltas, and tasks before work and at meaningful milestones, and to pause for review when implementation requires a scope or contract change.

#### Scenario: Implementation reveals a contract mismatch
- **GIVEN** implementation evidence conflicts with an accepted requirement or exceeds approved scope
- **WHEN** the mismatch is discovered
- **THEN** dependent implementation pauses while the relevant proposal, delta, and task updates are reviewed and accepted

### Requirement: Verification reports evidence and remaining gaps

The module SHALL guide verification against acceptance criteria and specification scenarios and require accurate records of commands, results, unrun checks, unresolved work, and limits on what was verified.

#### Scenario: A required check was not completed
- **GIVEN** a change has a required check that could not be run or did not pass
- **WHEN** completion status is reported
- **THEN** the check is identified as unrun or failed with its reason and the affected acceptance criterion remains incomplete or unverified

### Requirement: Completion uses repository-supported closeout

The module SHALL guide authors to archive a completed OpenSpec change and close tracked work only after required implementation, verification, and repository closeout gates are satisfied.

#### Scenario: Close a verified change
- **GIVEN** all required acceptance criteria and checks have evidence and tracked work is complete
- **WHEN** repository closeout is performed
- **THEN** the change is archived through the repository-supported process and its Beads and coordination state is synchronized as required

### Requirement: Workflow responsibilities remain distinct

The module SHALL focus on specification and change lifecycle guidance, use Beads as the task source when repository policy requires it, and leave decision policy and agent architecture to their dedicated workflows.

#### Scenario: Select complementary workflow guidance
- **GIVEN** a task needs spec-driven planning and also needs decision policy or agent architecture guidance
- **WHEN** workflow modules are selected
- **THEN** OpenSpec guidance covers proposal, specification, tasks, implementation gates, verification, and closeout
- **AND** decision-layer or agent-engineering responsibilities remain with their respective modules

### Requirement: The canonical module is available through Augx

The module SHALL use the canonical ID `workflows/openspec` and provide discoverable, browsable static documentation through the existing module and GUI pathways.

#### Scenario: Find and browse the workflow module
- **GIVEN** the repository or installed package contains the valid module manifest and declared assets
- **WHEN** a user searches, opens module details, and selects its README, rules, or example in `augx gui`
- **THEN** the canonical module and its static text assets are available under `workflows/openspec`

#### Scenario: Keep one canonical module identity
- **GIVEN** the repository contains the OpenSpec workflow module
- **WHEN** module discovery and catalogs are checked
- **THEN** the module is listed once under `workflows/openspec`
- **AND** no `workflows/spec-driven` alias or duplicate module is introduced
