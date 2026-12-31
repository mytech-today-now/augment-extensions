# workflows/accessibility-design Specification

## Purpose

Give teams a repeatable way to include accessibility and inclusion in product discovery, requirements, design, implementation handoff, and review while keeping project policy and conformance decisions with the adopting project.

## Requirements

### Requirement: Keep project accessibility authority explicit

The accessibility-design module SHALL direct teams to identify the adopting project's applicable policy, standard and version, conformance target when one applies, platforms, owners, and review process. It SHALL make missing or conflicting decisions visible to the responsible project owner and SHALL NOT choose a universal target or claim conformance.

#### Scenario: Project target is not documented

- **GIVEN** the project has not identified an applicable accessibility standard or target
- **WHEN** a team starts a design change using the module
- **THEN** the workflow records the missing decision, names the responsible owner, and avoids presenting a module default as project policy

### Requirement: Include people and contexts in early discovery

The module SHALL help teams identify affected people, goals, tasks, environments, and access needs before implementation choices harden. It SHALL encourage appropriate involvement of disabled people, respect the adopting project's research and privacy practices, and distinguish sourced findings from assumptions and examples.

#### Scenario: Accessibility evidence is incomplete

- **GIVEN** the team has a product goal but little evidence about affected people or access needs
- **WHEN** the team records discovery inputs
- **THEN** known evidence, assumptions, unanswered questions, and a proportionate plan for learning from affected people remain distinguishable

### Requirement: Translate needs into design requirements and acceptance criteria

The module SHALL help teams express relevant access needs as specific requirements and observable acceptance criteria during discovery and design. Its guidance SHALL cover applicable structure and reading order, names and labels, keyboard and focus, contrast and non-color cues, text adjustment and reflow, motion and sensory presentation, cognitive load, forms and recovery, media alternatives, localization, and platform conventions without prescribing a universal implementation.

#### Scenario: A design choice affects access to a core task

- **GIVEN** a design exploration changes content structure, interaction, presentation, or input for a core task
- **WHEN** the team compares design options
- **THEN** it records affected needs, the selected behavior, applicable project requirements, and an observable acceptance criterion or an unresolved owner decision

### Requirement: Preserve accessibility decisions in handoff

The module SHALL guide teams to carry relevant requirements, content needs, component choices, accessible states, alternatives, acceptance criteria, owners, and planned verification into design specifications and implementation handoff.

#### Scenario: Design is handed to implementation

- **GIVEN** a design has approved and unresolved accessibility decisions
- **WHEN** implementation work is planned
- **THEN** the handoff keeps each decision traceable to its source or owner and makes the expected states and verification method available to implementers and reviewers

### Requirement: Plan proportionate review throughout delivery

The module SHALL treat accessibility review as ongoing work during design and implementation. It SHALL distinguish planned checks from observed evidence, record environments and limitations when known, and carry unresolved issues forward with an owner and next step.

#### Scenario: A planned check has not been performed

- **GIVEN** a review plan names a keyboard, assistive technology, content, or visual check
- **WHEN** the team reports progress before that check occurs
- **THEN** the check remains planned or unverified and is not described as a result or conformance finding

### Requirement: Reference accessibility sources accurately

When the module cites WCAG success criteria, it SHALL identify the WCAG version and the criterion number and title accurately, point to a W3C source, preserve applicable scope and exceptions, and distinguish the normative criterion from informative supporting guidance. It SHALL identify WCAG as web content guidance rather than silently applying it to every platform.

#### Scenario: A WCAG criterion informs a web design decision

- **GIVEN** the module names a WCAG criterion as a reference for a web content design decision
- **WHEN** a reader follows the citation
- **THEN** the cited W3C material identifies the same version and criterion and the module directs the project to confirm applicability and policy
