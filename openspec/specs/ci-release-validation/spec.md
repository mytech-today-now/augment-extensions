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

Each validation matrix entry SHALL use the lockfile-based dependency install and run distribution verification, CLI typechecking, the Jest inventory, and the Vitest inventory.

#### Scenario: Maintained Node and operating-system matrix
- **WHEN** validation runs
- **THEN** the checks cover Node.js 22, 24, and 26 on Windows and Linux

#### Scenario: Packed consumer inspection
- **WHEN** distribution verification checks the package tarball
- **THEN** a disposable consumer can run help and list commands, inspect representative module content, and find required module assets

### Requirement: Keep pull-request validation read-only

The workflow SHALL grant only read access to repository contents and SHALL NOT reference provider credentials, mutate Beads state, or publish packages.

#### Scenario: Untrusted pull request
- **WHEN** an untrusted pull request runs the workflow
- **THEN** its checks require no provider secret and its repository token has no write permission

#### Scenario: Package publication remains intentional
- **WHEN** release validation completes successfully
- **THEN** no package is published and no release credential is used

### Requirement: Report failed or incomplete validation honestly

Every required check SHALL fail the workflow when its command fails, and a setup failure that prevents required checks from running SHALL also fail the workflow with an explicit incomplete-validation message.

#### Scenario: A required test fails
- **WHEN** either test inventory reports a failure
- **THEN** the workflow status is nonzero and the failure remains visible in the check log

#### Scenario: Dependency installation prevents checks
- **WHEN** dependency installation fails before the required commands can run
- **THEN** the workflow prints `Release validation incomplete; required check did not run.` and exits nonzero

### Requirement: Keep enforcement separate from workflow behavior

Adding or running the workflow SHALL NOT change repository branch-protection or ruleset settings; administrators can require its stable aggregate status separately.

#### Scenario: Workflow is present without required-check configuration
- **WHEN** the workflow is added to the repository
- **THEN** branch protection remains unchanged and its enforcement state is reported separately
