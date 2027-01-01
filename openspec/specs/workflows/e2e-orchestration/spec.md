# workflows/e2e-orchestration Specification

## Purpose

Provides project-agnostic static guidance for selecting and maintaining isolated end-to-end browser and API tests, recording their evidence, and diagnosing unreliable runs.

## Requirements

### Requirement: End-to-end coverage is selected from critical journeys and risk
The module SHALL guide teams to select a small, purposeful set of end-to-end journeys from acceptance criteria, business impact, changed behavior, integration boundaries, and uncertainty. It SHALL distinguish behavior suited to unit, integration, contract, exploratory, or end-to-end evidence without requiring a universal test ratio.

#### Scenario: A project plans coverage for a critical workflow
- **WHEN** a team selects end-to-end scenarios for a change
- **THEN** the guidance asks it to identify the journey, expected user or system outcome, prerequisites, data, environment, owner, and failure evidence to collect

#### Scenario: Lower-level tests already cover individual branches
- **WHEN** a project has unit or integration tests for local rules and adapters
- **THEN** the guidance focuses end-to-end coverage on representative assembled workflows and distinct boundary risks instead of duplicating every branch

### Requirement: Browser scenarios assert observable outcomes
The module SHALL guide browser tests to use accessible roles and names or stable product contracts, synchronize on observable state, isolate browser sessions and data, cover relevant loading and failure states, and assert meaningful user-visible results.

#### Scenario: A browser flow loads asynchronously
- **WHEN** the page or action completes after asynchronous work
- **THEN** the guidance prefers a condition-based wait for the resulting state over a fixed delay

#### Scenario: A browser test checks an important journey
- **WHEN** a browser test submits or changes user data
- **THEN** the guidance requires assertions about the relevant visible result or recovery state and appropriate keyboard or responsive behavior when those are in scope

### Requirement: API scenarios verify meaningful application behavior
The module SHALL guide API end-to-end scenarios to check applicable request and response contracts, validation, authentication and authorization, status and error behavior, persistence, and idempotency across the intended runtime boundaries.

#### Scenario: An API request changes application state
- **WHEN** a test creates or changes a resource
- **THEN** the guidance requires a meaningful response assertion and verification of the resulting state through an appropriate boundary, followed by safe cleanup

#### Scenario: A test checks only service reachability
- **WHEN** a check verifies only that an endpoint responds
- **THEN** the guidance classifies it as a connectivity or health check unless it also proves an application behavior and expected outcome

### Requirement: Test data and environments are isolated and recoverable
The module SHALL guide teams to document environment configuration and preconditions, use synthetic non-sensitive data and isolated records or namespaces, protect credentials, clean up safely, and recover from interrupted runs. It SHALL distinguish dependency or configuration unavailability from a passing result.

#### Scenario: A run writes test data
- **WHEN** a test needs persistent state or external dependencies
- **THEN** the guidance requires an isolated authorized target, deterministic setup, unique test data, and cleanup or recovery steps

#### Scenario: A required dependency or setting is unavailable
- **WHEN** a test cannot start or finish because of missing configuration or an unavailable dependency
- **THEN** the guidance records an unavailable or failed precondition outcome and does not report a pass

### Requirement: Unreliable runs are diagnosed with evidence
The module SHALL guide teams to capture useful run conditions and safe diagnostic artifacts, classify failures using observable evidence, and treat retries as limited diagnostic or temporary containment controls rather than proof of reliability.

#### Scenario: A retry passes after a failure
- **WHEN** a test fails and a later attempt passes
- **THEN** the guidance preserves both outcomes and requires investigation of the original failure rather than labeling the test reliable from the retry alone

#### Scenario: A test is temporarily quarantined
- **WHEN** local policy permits quarantine or a skip
- **THEN** the guidance requires a visible reason, owner, tracking reference, review date or exit condition, and removal after the cause is corrected or coverage is retired

### Requirement: CI suites have ownership and lifecycle controls
The module SHALL guide teams to assign suite ownership, review stale coverage, manage runtime and reliability budgets, parallelize only when state is safe, protect retained artifacts, and choose gating, quarantine, or retirement according to local risk and release policy.

#### Scenario: A suite runs in CI
- **WHEN** a project configures end-to-end jobs in CI
- **THEN** the guidance asks it to record the trigger, environment, scope, shard or concurrency assumptions, useful sanitized artifacts, and accountable owner

#### Scenario: Failures have different likely sources
- **WHEN** a CI run fails
- **THEN** the guidance distinguishes product, test harness, environment, and infrastructure explanations using available evidence and records uncertainty where evidence is insufficient

### Requirement: E2E Orchestration is static and complementary
The module SHALL provide guidance and illustrative material without assuming a specific runner or changing the consuming project's tools, CI, release policy, or approval authority. It SHALL distinguish its purpose from broader portfolio strategy, individual test review, intermittent-failure investigation, and pre-action quality gates.

#### Scenario: A project links the module
- **WHEN** a project discovers, browses, or links the module
- **THEN** the existing generic module flows display its declared guidance without installing a runner, executing tests, connecting to a service, or adding a module-specific GUI path
