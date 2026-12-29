# workflows/experimentation Specification

## Purpose

Guides teams through controlled, evidence-aware comparisons of prompts, agent strategies, and rule sets while leaving execution authority and production safeguards to the consuming project.

## Requirements

### Requirement: Experiments start with a decision and falsifiable hypothesis
The module SHALL guide teams to define the decision, intended task population, baseline, candidate variants, expected benefit, and falsifiable hypothesis before collecting outcomes.

#### Scenario: Separate exploration from rollout evidence
- **WHEN** a team prepares an experiment intended to support rollout
- **THEN** its protocol distinguishes exploratory observations from the evidence and criteria required for the rollout decision

### Requirement: Variant and run conditions remain interpretable
The module SHALL guide teams to preserve exact variants and relevant run conditions, control assignment and input differences, and document retries, missing outcomes, and invalid runs.

#### Scenario: Compare controlled variants
- **WHEN** an experiment is designed and executed
- **THEN** it changes one material factor at a time when practical, records justified combinations, and preserves the prompt, strategy, rules, model, configuration, inputs, and run records needed to interpret the comparison

### Requirement: Evaluation uses predefined outcomes and bounded claims
The module SHALL guide teams to define a primary outcome, relevant guardrails, evaluation cases, review method, and decision criteria before examining results, and to interpret uncertainty and known study limitations.

#### Scenario: Review measured or qualitative results
- **WHEN** experiment outcomes are analyzed
- **THEN** the analysis considers relevant quality, correctness, task completion, safety, privacy, latency, cost, and reliability measures, and describes uncertainty, comparisons, selection, repeated review, and model or provider drift without treating a metric as proof by itself

### Requirement: Experiment operations preserve existing controls
The module SHALL direct teams to apply the consuming system's authorization, privacy, safety, consent, eligibility, and retention controls and to define stop, escalation, and rollback actions appropriate to the evaluation.

#### Scenario: Consider production exposure
- **WHEN** a proposed evaluation uses live users or production data
- **THEN** the team obtains the consuming system's authorization and required user protections, and the experiment cannot bypass existing controls

### Requirement: Decisions preserve evidence and handle inconclusive outcomes
The module SHALL guide teams to record protocol, variants, conditions, exclusions, observed outcomes, uncertainty, limitations, tradeoffs, and the rationale for a decision, including a decision to stop or gather more evidence.

#### Scenario: Results do not meet the predefined criteria
- **WHEN** results are insufficient, guardrails regress, or outcomes conflict
- **THEN** the team records an inconclusive or negative decision and does not declare a winner by changing success criteria after seeing results

### Requirement: Guidance remains static and examples remain synthetic
The module SHALL provide reusable written guidance without running experiments, authorizing exposure, collecting telemetry, or requiring a provider or external service, and SHALL label fabricated example data and outcomes as illustrative.

#### Scenario: Read the illustrative example
- **WHEN** a reader follows the module example from hypothesis to decision
- **THEN** all data and outcomes are explicitly illustrative and the example can be understood without network access, provider credentials, or real user data

### Requirement: Canonical guidance is discoverable and browsable
The module SHALL use the canonical ID `workflows/experimentation` and declare valid contained guidance assets for standard CLI and GUI discovery, browsing, linking, and packaged-consumer use.

#### Scenario: Use source or packaged module guidance
- **WHEN** a user searches for or opens the module in the source checkout or packaged consumer
- **THEN** the canonical module appears once and its README, rules, and illustrative example are available through existing `augx` and `augx gui` behavior
