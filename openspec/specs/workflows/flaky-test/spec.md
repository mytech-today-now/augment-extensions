# workflows/flaky-test Specification

## Purpose

Provides project-agnostic static guidance for classifying intermittent test failures, preserving and comparing evidence, using any locally permitted bounded quarantine, investigating root causes, verifying permanent fixes, and closing the loop.

## Requirements

### Requirement: Intermittent failures are classified without assuming they are harmless

The module SHALL help teams distinguish suspected test instability from intermittent product defects, environment or infrastructure failure, resource contention, and inconclusive evidence. It SHALL require teams to preserve the initial observation and represent uncertainty instead of inferring that a later pass proves safety.

#### Scenario: A failing test passes on a later run

- **WHEN** a test fails and subsequently passes under apparently similar conditions
- **THEN** the guidance retains the original failure, prompts a controlled comparison, and does not declare the failure harmless solely because of the later pass

#### Scenario: Available evidence cannot establish a cause

- **WHEN** observed outcomes or execution conditions do not distinguish test, product, environment, and resource explanations
- **THEN** the guidance records an inconclusive or suspected classification, evidence gaps, and a safe next investigation

### Requirement: Evidence is reproducible, scoped, and safe to share

The module SHALL guide teams to record test identity, revision, environment and dependency versions, execution mode and order, seeds or inputs where applicable, observed outcomes and attempt counts, and useful logs or artifacts. It SHALL require evidence gaps, substitute environments, and data handling limits to be stated without exposing secrets or personal data.

#### Scenario: Triage compares multiple executions

- **WHEN** a team repeats or varies an execution to investigate intermittent results
- **THEN** the record captures relevant conditions and each outcome, identifies changed or missing conditions, and limits conclusions to that evidence

#### Scenario: Logs or artifacts could contain sensitive data

- **WHEN** evidence includes logs, traces, screenshots, environment details, or external responses
- **THEN** the guidance directs teams to sanitize and protect it according to local access and retention policy

### Requirement: Root-cause investigation tests hypotheses

The module SHALL provide a practical diagnostic path for shared state, order dependence, concurrency, races, nondeterministic data, clocks or randomness, external dependencies, resource limits, isolation, fixtures, cleanup, timeouts, and unstable selectors. These SHALL be framed as possible leads, and conclusions SHALL be supported by evidence.

#### Scenario: A diagnostic lead appears plausible

- **WHEN** a team suspects a specific source of instability
- **THEN** the guidance prompts a controlled comparison that can support or weaken that hypothesis and records remaining uncertainty

#### Scenario: Evidence indicates an underlying cause

- **WHEN** investigation demonstrates a cause for the observed test instability
- **THEN** the guidance directs remediation toward that cause instead of merely suppressing the symptom

### Requirement: Quarantine is narrow, visible, owned, and bounded by local policy

The module SHALL describe quarantine only as a temporary exception allowed by the consuming project's policy. It SHALL require narrow test scope, a reason, owner, tracking item, review or expiry point, and removal criteria; preserve failure visibility and consuming-project release policy; and state that quarantine is neither a fix nor a pass. It SHALL discourage silent skips, blanket quarantine, indefinite quarantine, and retry-until-green practices without imposing universal durations.

#### Scenario: A project elects to quarantine a risky test

- **WHEN** local policy allows a confirmed or sufficiently concerning suspected test failure to be quarantined
- **THEN** the guidance requires a visible narrow record with an owner, tracking item, review or expiry point, removal criteria, and preserved failure status

#### Scenario: Quarantine has no owner or review point

- **WHEN** a proposed exception lacks ownership, tracking, failure visibility, or a review or expiry point
- **THEN** the guidance does not present it as adequately controlled and directs the team to the consuming project's escalation process

### Requirement: Permanent fixes address demonstrated causes

The module SHALL guide teams to correct evidenced causes and retain meaningful assertions. It SHALL not present retries or timeout increases alone as permanent fixes without evidence and a project-specific rationale.

#### Scenario: The proposed change only adds retries or time

- **WHEN** a proposed repair only adds retries or increases a timeout without evidence that it addresses the cause
- **THEN** the guidance does not characterize the change alone as a permanent fix

### Requirement: Verification and closure use local criteria

The module SHALL guide verification under project-selected conditions and stability criteria. It SHALL define closure as evidence review, quarantine removal when criteria are met, useful history, follow-up ownership, and recurrence monitoring, while distinguishing measured outcomes from guarantees.

#### Scenario: Project-selected criteria are met

- **WHEN** the authorized owner reviews evidence against the consuming project's criteria and those criteria are met
- **THEN** the guidance directs the owner to remove quarantine, preserve the investigation record, and monitor for recurrence without claiming a guarantee

### Requirement: The module complements adjacent static workflows

The module SHALL focus on flaky-test triage and remediation, leaving general testing portfolio guidance to Test Strategy and configured pre-action check policy to Quality Gates. It SHALL accurately describe itself as static guidance that does not detect tests, run checks, change project configuration, enforce quarantine, or approve releases.

#### Scenario: A project links or browses the module

- **WHEN** a project discovers, links, or browses the module
- **THEN** the guidance does not claim that these actions execute tests, alter CI or project policy, enforce quarantine, or approve a release
