# workflows/performance-testing Specification

## Purpose

Provides project-agnostic static guidance for safely planning load, stress, and soak tests, defining project-owned acceptance criteria, and deciding what the resulting evidence supports.

## ADDED Requirements

### Requirement: Performance questions select an appropriate test and scope

The module SHALL define load testing as exercising an agreed representative workload at expected and approved peak demand, stress testing as increasing demand beyond expected levels to study capacity limits and recovery, and soak testing as sustaining an agreed workload to detect degradation. It SHALL direct project teams to identify the question, scope, owner, and required approval.

#### Scenario: Select a test for a capacity question

- **WHEN** a team needs to understand behavior at expected peak demand or beyond it
- **THEN** the guidance distinguishes normal-load acceptance from controlled capacity discovery
- **AND** it requires the team to state the expected behavior beyond capacity and whether recovery is in scope

#### Scenario: Choose a soak test

- **WHEN** a team needs to detect degradation that may emerge over time
- **THEN** the guidance explains how a sustained workload can reveal resource growth, leaks, queue accumulation, or instability

### Requirement: Scenarios use reproducible evidence and project-owned criteria

The module SHALL guide teams to define measurable criteria from approved project SLOs, capacity objectives, risk limits, or explicit owner decisions. It SHALL help teams select relevant metrics and record scenario, workload, environment, revision, configuration, data, instrumentation, thresholds, controls, and comparison evidence without prescribing universal numeric targets.

#### Scenario: Define normal-load acceptance

- **WHEN** a team prepares a representative load scenario
- **THEN** the guidance covers relevant measures such as latency percentiles, throughput, errors, saturation, resource limits, and queue depth
- **AND** every acceptance threshold is traceable to a consuming-project decision

#### Scenario: Required evidence is missing

- **WHEN** a scenario lacks approved thresholds, valid instrumentation, or enough run conditions to interpret results
- **THEN** the guidance prevents the run from being reported as a pass

### Requirement: Test execution is explicitly authorized and bounded

The module SHALL default to an approved isolated non-production environment and SHALL require explicit authorization, ownership, load bounds, coordination, monitoring, and stop conditions before a test could affect production, shared infrastructure, third-party services, or other users. It SHALL cover cancellation, recovery, cleanup, approved test data, and relevant cost, quota, autoscaling, and dependency limits.

#### Scenario: A proposed run can affect shared services

- **WHEN** a test could affect production, shared infrastructure, an external service, or other users
- **THEN** the guidance requires explicit authorization and named ownership before execution
- **AND** it requires monitoring, load bounds, stop conditions, and a cancellation and recovery plan

#### Scenario: A stop condition is reached

- **WHEN** an abort limit or unsafe condition is observed
- **THEN** the guidance directs the team to stop load generation, follow the recovery plan, and record the disposition

### Requirement: Outcomes distinguish success, failure, uncertainty, and no run

The module SHALL distinguish pass, fail, inconclusive, and not-run dispositions. It SHALL define pass and fail from approved criteria, use inconclusive when evidence or comparison is unreliable, and use not-run when execution did not occur. Missing thresholds, invalid instrumentation, or incomparable conditions SHALL NOT be treated as a pass.

#### Scenario: Criteria and instrumentation support a decision

- **WHEN** valid measurements are available under the approved conditions
- **THEN** the guidance directs the team to compare each measure with its stated acceptance criterion
- **AND** the recorded disposition reflects the observed evidence

#### Scenario: Evidence cannot support a reliable decision

- **WHEN** required measurements or conditions are missing or invalid
- **THEN** the guidance identifies the result as inconclusive or not run as appropriate
- **AND** it does not claim acceptance or absence of regression

### Requirement: Regression decisions use comparable baseline evidence

The module SHALL require candidate and baseline comparisons to identify material differences in workload, metric definitions, environment, configuration, and data conditions. It SHALL address repeat runs, noise, measurement uncertainty, and environment drift, and SHALL distinguish absolute-threshold breaches from relevant changes against baseline.

#### Scenario: Candidate and baseline are materially comparable

- **WHEN** a team compares a candidate run with a baseline
- **THEN** the guidance requires material workload and measurement conditions to be consistent or their differences to be documented
- **AND** the report identifies supported absolute breaches and changes from baseline

#### Scenario: Comparison conditions are unreliable

- **WHEN** environment drift, measurement noise, or changed workload prevents a reliable comparison
- **THEN** the guidance requires an inconclusive comparison instead of a claim that no regression occurred

### Requirement: Guidance and examples remain static and safely discoverable

The module SHALL provide a useful README, organized rules, and clearly synthetic examples through its canonical `workflows/performance-testing` manifest. It SHALL be available through existing CLI and GUI discovery, search, metadata display, asset browsing, linking, unlinking, and packaged-consumer behavior without requiring a performance-specific GUI implementation or executing a workload.

#### Scenario: Browse the module in Augx GUI

- **WHEN** a user searches for load, stress, soak, or performance testing guidance
- **THEN** the module appears under the workflows category with accurate metadata and its declared readable assets
- **AND** generic link and unlink behavior preserves unrelated project configuration

#### Scenario: Read the synthetic decision record

- **WHEN** a reader opens an example or a packaged module asset
- **THEN** the example identifies invented values as synthetic and requires no credentials, external service, or runtime tool
- **AND** it distinguishes normal-load acceptance from stress capacity discovery
