# Spec Delta

## MODIFIED Requirements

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
