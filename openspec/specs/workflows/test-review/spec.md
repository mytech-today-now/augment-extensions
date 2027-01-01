# workflows/test-review Specification

## Purpose

Provides project-agnostic static guidance for reviewing specific existing or proposed tests against intended behavior and for reporting evidence-based quality findings.

## Requirements

### Requirement: Test review is scoped to requirements and behavior
The module SHALL help reviewers compare relevant tests with requirements, acceptance criteria, changed behavior, important branches, failure paths, and boundaries without requiring every concern in every review.

#### Scenario: A focused test change has limited scope
- **WHEN** a reviewer assesses tests for a small, isolated behavior change
- **THEN** the guidance permits a proportionate review and asks the reviewer to explain material omissions rather than inspect every possible test concern

#### Scenario: Coverage metrics are available
- **WHEN** a reviewer sees line or branch coverage percentages
- **THEN** the guidance treats them as limited context and does not equate a higher percentage with complete or effective tests

### Requirement: Assertions detect meaningful regressions
The module SHALL guide reviewers to assess whether assertions verify observable behavior and would fail when intended behavior regresses, while avoiding unnecessary coupling to implementation details.

#### Scenario: An assertion does not constrain behavior
- **WHEN** a test contains a tautological, vacuous, overly broad, or otherwise weak assertion
- **THEN** the guidance asks the reviewer to cite the evidence and recommend a stronger observable assertion when the gap matters

#### Scenario: An assertion checks internal structure
- **WHEN** a test asserts an implementation detail without a requirement for that detail
- **THEN** the guidance asks whether a behavior-level assertion would preserve useful confidence with less coupling

### Requirement: Flakiness concerns are distinguished from observed failures
The module SHALL help reviewers recognize plausible sources of nondeterminism and distinguish those risks from an intermittent failure that has actually been observed.

#### Scenario: A test has a timing assumption
- **WHEN** a reviewer finds arbitrary sleeps, uncontrolled concurrency, shared state, order dependence, or incomplete cleanup
- **THEN** the guidance describes the specific risk and its possible impact without claiming the test is flaky unless intermittent behavior is evidenced

#### Scenario: A test depends on an external condition
- **WHEN** a test relies on a network, service, environment setting, locale, timezone, or contended resource
- **THEN** the guidance asks the reviewer to assess control, isolation, cleanup, and recorded environment limits

### Requirement: Maintainability is reviewed in context
The module SHALL help reviewers assess test intent, setup and cleanup, isolation, boundaries, fixtures, substitutes, test data, duplication, snapshots, selectors, and implementation coupling in relation to future changes and confidence.

#### Scenario: A fixture is difficult to understand
- **WHEN** setup, shared state, a mock, fake, or fixture makes the tested behavior unclear or unrealistic
- **THEN** the guidance identifies the concrete maintainability or confidence cost and recommends a proportionate improvement

#### Scenario: A test uses brittle snapshots or selectors
- **WHEN** a snapshot or selector changes for reasons unrelated to intended behavior
- **THEN** the guidance explains the resulting review or maintenance burden and suggests a more stable assertion when useful

### Requirement: Findings are evidence-based and safely handled
The module SHALL guide reviewers to cite the relevant test and requirement or behavior, state concrete evidence and likely impact, offer a practical recommendation, label uncertainty, protect sensitive evidence, and follow the consuming project's terminology and disposition process.

#### Scenario: A reviewer reports a possible defect
- **WHEN** a test review identifies an observed weakness, plausible risk, or improvement suggestion
- **THEN** the record distinguishes those categories and avoids presenting an unverified risk or suggestion as an observed defect

#### Scenario: A finding includes sensitive evidence
- **WHEN** test material contains secrets, customer data, or private output
- **THEN** the guidance requires using approved handling and redacting sensitive details from review records and examples

#### Scenario: An AI agent drafts a finding
- **WHEN** an AI-generated review reports a finding or proposed disposition
- **THEN** it remains advisory until the consuming project's required human review is complete and does not claim approval authority

### Requirement: Test Review remains static and distinct from related workflows
The module SHALL evaluate the design and quality of specific tests as static guidance while preserving the consuming repository's authority and the separate purposes of Test Strategy, Code Review, and Quality Gates.

#### Scenario: A project uses several related workflows
- **WHEN** a reviewer needs portfolio selection, changed-code assessment, or configured pre-action checks in addition to test review
- **THEN** the guidance points respectively to Test Strategy, Code Review, or Quality Gates as complementary workflows without duplicating their purpose or establishing precedence

#### Scenario: A project links the module
- **WHEN** the module is linked or read in a consuming project
- **THEN** it does not run tests, review a repository automatically, enforce approvals, block commits, or change project policy
