# CI Release Validation Specification

## Purpose

The workflow gives each proposed or pushed repository revision repeatable source and packed-package checks across the currently maintained Node.js LTS lines and supported Windows and Linux environments, making release regressions visible before publication.

## Requirements

### Requirement: Validate pull requests and pushes

The repository SHALL run release validation automatically for pull requests and pushed revisions without requiring a manual workflow invocation.

#### Scenario: Pull request validation
- **WHEN** a pull request is opened, synchronized, or reopened
- **THEN** the release-validation workflow runs for that revision

#### Scenario: Pushed revision validation
- **WHEN** a revision is pushed to the repository
- **THEN** the release-validation workflow runs for that revision

### Requirement: Cover source and packed-package checks

Each validation matrix entry SHALL use the lockfile-based dependency install and run distribution verification, CLI typechecking, the Jest inventory, and the Vitest inventory. The Vitest inventory SHALL enforce its configured coverage thresholds against an explicit CLI and executable workflow source inventory, separately from Jest coverage.

#### Scenario: Maintained Node and operating-system matrix
- **WHEN** validation runs
- **THEN** the checks cover Node.js 22, 24, and 26 on Windows and Linux

#### Scenario: Packed consumer inspection
- **WHEN** distribution verification checks the package tarball
- **THEN** a disposable consumer can run help and list commands, inspect representative module content, and find required module assets

#### Scenario: Distinct Jest and Vitest coverage inventories
- **WHEN** the release workflow runs both test inventories
- **THEN** Jest runs independently and the Vitest coverage report measures the configured CLI and executable workflow sources without combining Jest coverage data

#### Scenario: Threshold failure and recovery rehearsal
- **WHEN** the coverage rehearsal runs with an untested production source and with all fixture sources covered
- **THEN** the first run fails its thresholds, the second run passes, and the report includes the untested production source

### Requirement: Keep pull-request validation read-only

The workflow SHALL grant only read access to repository contents and SHALL NOT reference provider credentials, mutate Beads state, or publish packages.

#### Scenario: Untrusted pull request
- **WHEN** an untrusted pull request runs the workflow
- **THEN** its checks require no provider secret and its repository token has no write permission

#### Scenario: Package publication remains intentional
- **WHEN** release validation completes successfully
- **THEN** no package is published and no release credential is used

### Requirement: Report failed or incomplete validation honestly

Every required check SHALL fail the workflow when its command fails, and a setup failure that prevents required checks from running SHALL also fail the workflow with an explicit incomplete-validation message. A missing coverage provider, unsupported instrumentation, or absent or invalid coverage inventory SHALL fail with an explicit unverified-coverage message.

#### Scenario: A required test fails
- **WHEN** either test inventory reports a failure
- **THEN** the workflow status is nonzero and the failure remains visible in the check log

#### Scenario: Dependency installation prevents checks
- **WHEN** dependency installation fails before the required commands can run
- **THEN** the workflow prints `Release validation incomplete; required check did not run.` and exits nonzero

#### Scenario: Coverage evidence cannot be produced
- **WHEN** the coverage provider is missing, instrumentation is unsupported, or the report does not contain the configured production inventory
- **THEN** the gate prints `Coverage gate did not run; release coverage is unverified.` and exits nonzero

### Requirement: Keep enforcement separate from workflow behavior

Adding or running the workflow SHALL NOT change repository branch-protection or ruleset settings; administrators can require its stable aggregate status separately.

#### Scenario: Workflow is present without required-check configuration
- **WHEN** the workflow is added to the repository
- **THEN** branch protection remains unchanged and its enforcement state is reported separately
