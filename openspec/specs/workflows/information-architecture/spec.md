# workflows/information-architecture Specification

## Purpose

Guide teams from goals, user tasks, content, and constraints to an evidence-aware information structure that can be reviewed, validated, handed to design and development, and maintained.

## Requirements

### Requirement: Frame information architecture work with evidence and ownership

The workflow SHALL guide teams to record intended outcomes, relevant user groups, tasks and information needs, project constraints, existing evidence, decision owners, and unresolved questions. It SHALL distinguish verified evidence from assumptions.

#### Scenario: A key need is not covered by existing evidence
- **WHEN** existing research does not answer a relevant user task or information need
- **THEN** the team records it as an assumption or unresolved question with its source and decision owner
- **AND** the team does not present it as verified evidence

### Requirement: Inventory content with fields selected for the decision

The workflow SHALL guide teams to identify relevant content and page types, then select useful fields for labels, owners, status, relationships, duplication, and lifecycle without requiring fields that do not support the current decisions.

#### Scenario: An inventory field does not help the current decision
- **WHEN** a team records content for a bounded structure decision
- **THEN** it keeps fields that support that decision and leaves irrelevant fields out
- **AND** it still records material ownership, duplication, relationship, or lifecycle gaps when those affect the structure

### Requirement: Model concepts and labels in language people can understand

The workflow SHALL help teams record domain concepts, categories, taxonomies, synonyms, ambiguous terms, and language needs. It SHALL consider inclusive, understandable labels and SHALL NOT assume internal organizational structure is the right user-facing navigation.

#### Scenario: An internal term is ambiguous to users
- **WHEN** a label has multiple meanings or reflects internal organization language
- **THEN** the team records the competing meanings and user-relevant wording to evaluate
- **AND** it does not adopt the internal label as the navigation choice without rationale

### Requirement: Propose a structure that supports identified tasks

The workflow SHALL guide teams to document relevant hierarchy, groupings, navigation levels, relationships, important content placement, and routes or identifiers when useful, then map identified tasks to their expected destinations.

#### Scenario: A task has no clear destination
- **WHEN** a proposed structure is mapped against an identified user task
- **THEN** the task is linked to a content destination or recorded as an unresolved structure gap
- **AND** the team does not claim task coverage from an unlabeled or missing destination

### Requirement: Record alternatives and decision status

The workflow SHALL provide a way to compare candidate structures and record rationale, tradeoffs, assumptions, risks, unresolved questions, and the responsible decision owner. It SHALL distinguish a proposal from an approved decision.

#### Scenario: No authorized owner has approved the proposal
- **WHEN** a candidate structure has not received its required owner decision
- **THEN** its record identifies it as proposed or unresolved
- **AND** it does not present the structure as approved

### Requirement: Choose pre-UI validation methods for the question

The workflow SHALL help teams select an appropriate method for the question and stage, including open or closed card sorting for grouping or terminology, tree testing for hierarchy findability, and task-based first-click or navigation walkthroughs where relevant.

#### Scenario: The team needs evidence about hierarchy findability
- **WHEN** the main question is whether people can locate content in a proposed hierarchy
- **THEN** the workflow identifies tree testing or another justified task-based method as a candidate
- **AND** it does not treat a card sort alone as proof that the hierarchy is findable

### Requirement: Plan validation tasks and measures before interpreting results

The workflow SHALL guide teams to define neutral task prompts and observable measures before collecting or interpreting validation evidence. It SHALL encourage representative participant recruitment when feasible, privacy protection, and method-specific limitations without imposing universal success thresholds.

#### Scenario: A validation plan has no predefined measures
- **WHEN** a team is preparing a validation activity
- **THEN** the plan states the task prompts and observable measures before results are reviewed
- **AND** it records recruitment and privacy constraints without inventing a universal pass threshold

### Requirement: Report validation evidence and its limits honestly

The workflow SHALL guide teams to record method, participants or other evidence sources, observed results, scope, and limitations. It SHALL identify synthetic, small, unavailable, or otherwise limited evidence and SHALL NOT invent participant findings or claim usability without supporting evidence.

#### Scenario: No representative participant evidence is available
- **WHEN** a proposed structure has only synthetic, internal, or no validation evidence
- **THEN** the handoff labels that evidence and its limits explicitly
- **AND** it does not claim that real users can find or understand the structure

### Requirement: Prepare handoff artifacts and revisit triggers

The workflow SHALL help teams prepare the useful combination of content inventory, taxonomy, sitemap or tree, navigation model, term definitions, task-to-content mapping, decision record, validation findings, and open questions. It SHALL identify triggers to revisit the structure as content, user needs, or product scope changes.

#### Scenario: Product scope or content changes materially
- **WHEN** a change makes a documented user task, content relationship, label, or destination outdated
- **THEN** the maintenance plan names the owner and a review trigger
- **AND** the previous decision and evidence remain distinguishable from the new proposal

### Requirement: Keep guidance static and its discipline boundaries clear

The module SHALL provide static guidance and clearly illustrative examples without running research, implementing product UI, or enforcing decisions. It SHALL explain relevant handoffs to interaction design, visual design, content design, and implementation, and SHALL NOT claim that information architecture alone proves usability or accessibility.

#### Scenario: A team links the module to a project
- **WHEN** a consuming team links or browses the module
- **THEN** it receives only static instructions and illustrative artifacts
- **AND** product-specific evidence, policy, authority, and accessibility decisions remain with the consuming project

### Requirement: Declare contained guidance for generic module discovery

The module SHALL use the canonical ID `workflows/information-architecture`, declare all module files in `files`, and expose only contained readable guidance through `guiAssets`, excluding `module.json`.

#### Scenario: Source and packaged consumers browse the module
- **WHEN** the source CLI or installed package discovers the module through its manifest
- **THEN** the canonical ID, relevant search terms, README, rules, and examples are available through generic discovery and static browsing
- **AND** undeclared paths and `module.json` are not offered as guidance assets
