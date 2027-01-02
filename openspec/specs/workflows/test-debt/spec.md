# workflows/test-debt Specification

## Purpose

Provides static, project-agnostic guidance for finding and prioritizing evidence-backed test debt, reducing it through bounded changes, and reviewing whether those changes improved confidence and feedback time.

## Requirements

### Requirement: Test debt is identified from evidence and recorded with its limits
The module SHALL guide teams to identify missing, brittle, flaky, slow, and other test-maintenance gaps, establish a baseline where possible, and distinguish observations from hypotheses.

#### Scenario: A team assesses a suspected coverage gap
- **WHEN** a team reviews an important behavior for test debt
- **THEN** it records concrete evidence and its limits, treats coverage percentage as a clue rather than proof, and does not treat missing measurements as proof that no debt exists

### Requirement: Test debt is classified and prioritized using local risk
The module SHALL guide teams to describe a candidate debt item and prioritize it using relevant impact, likelihood, change frequency, current protection, operational cost, evidence confidence, and remediation effort without requiring a universal score or threshold.

#### Scenario: A team compares backlog candidates
- **WHEN** evidence supports several possible test-debt items
- **THEN** the team can explain relative urgency using the consuming project's risk and priority process, and keeps uncertain estimates visible

#### Scenario: A project already has an issue process
- **WHEN** a team records a debt item for follow-up
- **THEN** the guidance allows use of the existing tracker and does not require a new database, numeric scoring model, or coverage target

### Requirement: Debt reduction preserves meaningful test signal
The module SHALL guide teams to remediate test debt with proportionate, behavior-focused changes and SHALL discourage hiding failures, weakening useful assertions, or trading meaningful protection for speed.

#### Scenario: A missing or brittle test is selected
- **WHEN** a team begins a bounded change to address missing coverage or test fragility
- **THEN** it identifies the observable contract, makes the smallest useful improvement, and uses stable behavior, deterministic setup, and isolated fixtures where appropriate

#### Scenario: An intermittent failure or slow suite is selected
- **WHEN** a team investigates a flaky test or slow feedback
- **THEN** it first gathers evidence, reproduces or profiles the behavior as applicable, and does not conceal it with unsupported timeouts, silent retries, disabled assertions, or untracked quarantine

### Requirement: Results are verified, reported, and revisited
The module SHALL guide teams to verify each remediation with relevant checks, compare with an available baseline, report unresolved evidence and uncertainty, and revisit debt as behavior and test evidence change.

#### Scenario: A remediation has been implemented
- **WHEN** a team reviews the result of a debt-reduction change
- **THEN** it records the checks and measurements actually completed, labels unavailable or inconclusive evidence, and does not claim that a passing suite proves the absence of test debt

#### Scenario: A debt item remains unresolved
- **WHEN** an item cannot be resolved in the current work
- **THEN** the guidance keeps its evidence, owner or follow-up path, and material uncertainty visible without implying that every item must be eliminated

### Requirement: Test Debt remains static and distinct from adjacent workflows
The module SHALL connect test-debt identification and backlog management to adjacent guidance while leaving test portfolio decisions, test drafting, individual test review, flaky-test diagnosis, performance-test design, and test-data lifecycle details to their respective modules.

#### Scenario: A debt item needs deeper specialized guidance
- **WHEN** a team needs detailed direction for a neighboring testing activity
- **THEN** the module points to the relevant complementary workflow and keeps its own focus on evidence-backed debt prioritization and improvement

#### Scenario: A project links or browses the module
- **WHEN** the module is discovered, linked, or browsed
- **THEN** it provides static guidance and does not run tests, configure CI, enforce policy, or approve a release
