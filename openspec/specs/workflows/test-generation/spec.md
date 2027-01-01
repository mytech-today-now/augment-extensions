# workflows/test-generation Specification

## Purpose

Provides static, project-agnostic guidance for turning requirements and risks into observable unit, integration, and property-based tests, then reporting the coverage and evidence those tests actually provide.

## Requirements

### Requirement: Test plans trace requirements and risks to observable cases
The module SHALL guide agents to translate every acceptance criterion and material risk into one or more observable scenarios, define coverage goals before writing tests, and record the scenario, test level, assertion or oracle, expected result, and any gap.

#### Scenario: A change has acceptance criteria and material risks
- **WHEN** an agent plans tests for a change
- **THEN** the plan maps each criterion and risk to observable cases and states why any material concern is not covered

#### Scenario: Important branches or boundaries exist
- **WHEN** behavior includes branches, state transitions, boundary values, or failure conditions
- **THEN** the coverage goals identify representative scenarios for them before test implementation begins

### Requirement: Unit tests establish isolated observable behavior
The module SHALL guide agents to use unit tests for isolated logic and to assert meaningful inputs, outputs, state changes, or effects without unnecessary dependence on incidental implementation details.

#### Scenario: A behavior can be proven in isolation
- **WHEN** a function or small component has a clear observable contract
- **THEN** the guidance selects a focused unit case with a specific action, assertion, and expected result

#### Scenario: A unit assertion is weak or brittle
- **WHEN** a proposed assertion only checks execution, duplicates another case, or depends on an unrelated implementation detail
- **THEN** the guidance asks for a behavior-level assertion that would detect a relevant regression

### Requirement: Integration tests exercise important boundaries and contracts
The module SHALL guide agents to use integration tests when interactions between components or external boundaries matter, including representative success, failure, and contract cases that lower-level tests cannot establish.

#### Scenario: A change crosses an important component boundary
- **WHEN** correctness depends on wiring, serialization, persistence, configuration, or a dependency contract
- **THEN** the plan names the boundary, the real or substituted participants, the scenario, and the observable expected result

#### Scenario: A boundary failure is material
- **WHEN** malformed input, dependency failure, or a rejected operation can affect the behavior
- **THEN** the plan includes a representative failure path and checks the contract visible at that boundary

### Requirement: Property-based tests verify scoped invariants reproducibly
The module SHALL guide agents to use property-based testing when broad input exploration can validate a meaningful invariant or relationship, and to define the domain, generator, oracle, invalid cases when relevant, execution bounds, and reproducibility details.

#### Scenario: A useful invariant applies across an input domain
- **WHEN** a behavior has a property that should hold across many valid generated inputs
- **THEN** the test plan states the bounded domain, generator constraints, invariant or oracle, and relevant invalid-input cases

#### Scenario: A generated case finds a failure
- **WHEN** a property-based test reports a failing input
- **THEN** the guidance records a seed or minimized counterexample when the project tool supports it so the case can be reproduced

#### Scenario: No suitable property-testing tool is configured
- **WHEN** the consuming project has no property-based testing tool or policy for adding one
- **THEN** the guidance uses established project tools and does not add a dependency solely to adopt property-based testing

### Requirement: Generated tests use safe data and deterministic isolation
The module SHALL guide agents to keep tests behavior-focused, independently runnable, isolated, deterministic where practical, and explicit about setup, action, expected result, data safety, side effects, and cleanup.

#### Scenario: A test uses sensitive or external state
- **WHEN** a test needs data or could affect a real service, account, file, or other external state
- **THEN** the guidance uses synthetic or approved data, a safe isolated target, explicit authorization where required, and cleanup or containment

#### Scenario: Time, randomness, concurrency, or shared state affects outcomes
- **WHEN** these conditions are relevant to a test
- **THEN** the guidance controls or records them and checks that fixtures and temporary resources are isolated and cleaned up

### Requirement: Coverage evidence is reviewed and reported honestly
The module SHALL guide agents to review planned coverage against requirements after writing tests, use coverage metrics as gap-finding evidence rather than proof of quality, follow local thresholds, and distinguish passed, failed, skipped, unavailable, and unverified checks.

#### Scenario: Coverage metrics or thresholds are available
- **WHEN** an agent reviews line, branch, mutation, or other coverage evidence
- **THEN** the guidance follows repository-defined thresholds, does not invent a universal target or weaken a configured one, and records material gaps

#### Scenario: A planned check did not run or could not establish behavior
- **WHEN** a check is skipped, unavailable, or does not exercise the claimed boundary
- **THEN** the report states that limitation and does not describe the behavior as verified or the check as passed

### Requirement: Test Generation stays static and distinct from adjacent workflows
The module SHALL provide project-agnostic guidance for planning and drafting tests while leaving project tools, policies, strategy ownership, test review decisions, execution, and release approval to their respective owners.

#### Scenario: A project uses adjacent testing workflows
- **WHEN** an agent also needs portfolio selection or ownership, review of existing tests, or configured pre-action checks
- **THEN** the guidance points to Test Strategy and Quality Gates where relevant, follows the consuming project's test-review process, and keeps each purpose distinct

#### Scenario: A project links or browses the module
- **WHEN** the module is linked, shown, or browsed
- **THEN** it does not claim to run tests, generate test code automatically, add tools, configure CI, enforce coverage, or approve a release
