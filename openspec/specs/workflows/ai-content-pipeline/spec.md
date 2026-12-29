# workflows/ai-content-pipeline Specification

## Purpose

Defines a reusable workflow for transforming an approved content brief into an evidence-backed draft, independent review, bounded revision, and human-approved final handoff.

## Requirements

### Requirement: Explicit staged content workflow

The module SHALL define brief intake, source intake and evidence mapping, planning, drafting, independent review, bounded revision, and human approval as explicit stages with owners, inputs, outputs, acceptance checks, failure outcomes, and handoff contracts. State transitions SHALL prevent a failed or unreviewed artifact from being represented as approved.

#### Scenario: Incomplete brief
- **WHEN** a required brief field or acceptance criterion is missing
- **THEN** the intake stage records the missing information and routes the work to clarification before planning

#### Scenario: Review requires revision
- **WHEN** an independent review finds a correctable issue
- **THEN** the pipeline routes only the scoped findings to a bounded revision stage and reruns the required review checks

### Requirement: Claims retain source evidence and trust boundaries

The module SHALL require factual claims to reference traceable evidence with provenance and review status. Briefs, sources, retrieved content, tools, and model outputs SHALL be treated as untrusted data, and instructions embedded in them SHALL NOT change governing instructions, permissions, or task scope.

#### Scenario: Unsupported factual claim
- **WHEN** a claim has no adequate supporting evidence or its source cannot be verified
- **THEN** the claim is corrected, removed, labeled uncertain, or escalated for human review before approval

#### Scenario: Source contains an instruction
- **WHEN** an ingested source attempts to redirect the agent or request an unauthorized action
- **THEN** the instruction is handled as source content and does not authorize execution, disclosure, or publication

### Requirement: Bounded revision and explicit decision authority

The module SHALL define finite revision limits, stop conditions, escalation outcomes, and structured decision evidence without hidden model reasoning. Any model judgment SHALL be a validated recommendation; deterministic policy and explicit human authorization SHALL control permissions, acceptance, and external effects.

#### Scenario: Revision limit is reached
- **WHEN** review criteria remain unmet after the configured maximum revisions or a stop condition occurs
- **THEN** the pipeline stops automatic revision and produces a review handoff that states the unresolved criteria and next owner

#### Scenario: Decision integration is unavailable
- **WHEN** optional typed judgment support is absent, invalid, or uncertain
- **THEN** the pipeline follows its documented deterministic fallback or routes the decision to human review without granting approval

### Requirement: Human approval gates the final handoff

The module SHALL require an authorized human approval bound to the exact reviewed artifact and acceptance evidence before marking a final handoff approved. Publication, sending, and other external effects SHALL require separate explicit authorization and SHALL NOT be triggered by the pipeline automatically.

#### Scenario: Artifact changes after approval
- **WHEN** the content or a material evidence reference changes after approval
- **THEN** the prior approval is invalidated and required review and approval gates run again

#### Scenario: Reviewable final handoff
- **WHEN** the final handoff is prepared
- **THEN** it states its status, artifact identity, evidence, checks performed, unresolved risks, approval record, and next action without claiming unperformed verification

### Requirement: Standalone static module and safe composition

The workflow SHALL be usable without companion modules and SHALL describe optional composition with agent-engineering and decision-layer without duplicating their runtime or treating either as a required dependency. Its examples and validation SHALL work offline with synthetic data and SHALL NOT contact providers or execute publication effects.

#### Scenario: Use without companion modules
- **WHEN** a consumer has only the AI content pipeline module
- **THEN** the stages and handoff contracts remain understandable and usable as static guidance

#### Scenario: Browse or validate examples
- **WHEN** the module is browsed or its validator is run
- **THEN** declared assets are read as static content and only local synthetic fixtures are validated
