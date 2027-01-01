# workflows/test-strategy Specification

## Purpose

Provides project-agnostic static guidance for choosing and owning a risk-based testing portfolio and for assessing the evidence that portfolio produces.

## Requirements

### Requirement: Testing choices are risk-based and project-specific
The module SHALL help a project connect requirements, changed behavior, architecture boundaries, failure impact, uncertainty, and local policy to useful testing evidence without imposing a universal test ratio or fixed test portfolio.

#### Scenario: A change has limited affected behavior
- **WHEN** an agent plans testing for a change with a small, isolated behavior surface
- **THEN** the guidance permits a focused evidence plan and requires rationale for applicable risks rather than every test type

#### Scenario: A high-impact boundary changes
- **WHEN** a change affects a high-impact integration boundary or introduces material uncertainty
- **THEN** the guidance prompts the project to map those risks to suitable evidence and record assumptions and gaps

### Requirement: The five test types have distinct purposes and limits
The module SHALL describe the purpose, strengths, limits, and suitable uses of unit, integration, end-to-end, contract, and exploratory testing while explaining that project terminology and boundaries can vary.

#### Scenario: An agent compares evidence options
- **WHEN** an agent considers test types for a behavior or risk
- **THEN** the guidance helps it select complementary evidence without asserting that each change needs all five types

#### Scenario: A cross-cutting concern applies
- **WHEN** accessibility, security, performance, regression, or acceptance evidence is relevant
- **THEN** the guidance relates it to selected test activities without making it a mandatory layer for every change

### Requirement: Testing lifecycle ownership is explicit
The module SHALL distinguish people or roles that perform testing work from those accountable for decisions across planning, design, implementation, execution, review, triage, acceptance, and maintenance, including appropriate AI agent contributions.

#### Scenario: A project adopts the guidance
- **WHEN** a project records its test strategy
- **THEN** it identifies actual owners for the relevant work and decisions and follows its own review and approval policy

#### Scenario: An AI agent contributes test work
- **WHEN** an AI agent proposes a strategy, drafts tests, or summarizes recorded results
- **THEN** it reports only work and evidence that occurred and does not claim human exploratory testing or independent release approval

### Requirement: Test data and environments are handled safely
The module SHALL guide projects to use appropriate isolated environments and representative synthetic data, protect secrets and sensitive data, identify evidence limits from mocks and simulations, and require explicit authorization for potentially external or harmful test effects.

#### Scenario: A test could affect external state
- **WHEN** a test could create destructive, costly, external, or irreversible effects
- **THEN** the guidance requires explicit authorization before execution and favors an isolated disposable target

#### Scenario: A test substitutes a dependency
- **WHEN** evidence comes from a mock, fake, simulator, or other substitute
- **THEN** the strategy records the substitution and limits claims to what that evidence demonstrates

### Requirement: Evidence is recorded and revisited
The module SHALL guide projects to distinguish passed, failed, skipped, unavailable, and unverified evidence using local vocabulary where defined, tie claims to their scope and environment, and revisit evidence that may be stale.

#### Scenario: A check did not complete
- **WHEN** a planned check was skipped, unavailable, or not verified
- **THEN** the evidence record identifies that outcome and does not present it as a pass

#### Scenario: A later change affects earlier evidence
- **WHEN** subsequent edits, failures, or new risks change what earlier results cover
- **THEN** the strategy identifies stale evidence and selects applicable rechecks

### Requirement: Test Strategy remains distinct from Quality Gates
The module SHALL define test portfolio selection, rationale, ownership, and lifecycle as static guidance and direct configured pre-action check policy to the separate Quality Gates guidance.

#### Scenario: A project links Test Strategy
- **WHEN** a project links or reads the module
- **THEN** linking provides guidance only and does not install tools, run checks, configure enforcement, or approve a release
