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

Each validation matrix entry SHALL use lockfile-based dependency installation and run distribution verification, CLI typechecking, the Jest inventory, and the Vitest inventory. The Vitest inventory SHALL enforce its configured coverage thresholds against an explicit CLI and executable workflow source inventory, separately from Jest coverage. Each main-branch release candidate SHALL be checked at its exact generated commit with the same matrix before publication.

#### Scenario: Maintained Node and operating-system matrix
- **WHEN** validation runs for a proposed change or release candidate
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

#### Scenario: Exact release candidate validation
- **WHEN** a main-branch commit has a versioned release candidate
- **THEN** all required checks run against that candidate commit before its tag or GitHub Release is created

### Requirement: Use one behavior-tested Vitest coverage inventory

The Vitest coverage configuration and report validator SHALL use the same explicit manifest of behavior-tested CLI and executable workflow sources, separately from Jest coverage.

#### Scenario: Complete declared coverage report
- **WHEN** the coverage gate runs with a supported provider
- **THEN** the report contains the same source paths declared by the shared manifest and measures each against the configured thresholds

### Requirement: Reject incomplete Vitest coverage inventories

The coverage gate SHALL reject reports that omit a declared source or include an undeclared source, and SHALL report coverage as unverified when it cannot validate the manifest.

#### Scenario: Missing or undeclared source
- **WHEN** the coverage report omits a manifest path or includes a path outside the manifest
- **THEN** the gate prints `Coverage gate did not run; release coverage is unverified.` and exits nonzero

### Requirement: Keep pull-request validation read-only

Pull request and non-main validation SHALL receive read-only repository contents permissions, require no provider credentials, mutate no Beads state, and publish neither npm packages nor GitHub Releases. Only the trusted main-branch release job SHALL receive the write permission needed to synchronize a validated release commit and publish its GitHub Release.

#### Scenario: Untrusted pull request
- **WHEN** an untrusted pull request runs the workflow
- **THEN** its checks require no provider secret and its repository token has no write permission

#### Scenario: Package publication remains intentional
- **WHEN** pull request validation completes successfully
- **THEN** no npm package or GitHub Release is published and no release-write permission is granted

#### Scenario: Main release permissions are isolated
- **WHEN** a validated main-branch candidate reaches release publication
- **THEN** only the trusted release job receives repository contents write permission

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

#### Scenario: Repository policy blocks a release write
- **WHEN** repository policy rejects the validated main fast-forward, tag, or GitHub Release write
- **THEN** release publication stops without bypassing or changing that policy

### Requirement: Create one ordered version for each new main-branch commit
The release process SHALL identify the latest published source boundary from the stable GitHub Release and npm publication histories, then create one unused stable semantic version for all unreleased main commits after that boundary. The candidate SHALL contain the newest unreleased source commit and all earlier unreleased commits. It SHALL preserve a valid higher stable version selected in the source tree, or otherwise increment the highest published stable version by one patch.

#### Scenario: npm source is newer than the GitHub Release source
- **WHEN** the latest npm package's `gitHead` is a descendant of the latest stable GitHub Release source and both are ancestors of main
- **THEN** the planner uses the npm `gitHead` as the boundary and excludes earlier commits from the candidate range

#### Scenario: GitHub Release source is newer than the npm source
- **WHEN** the latest stable GitHub Release source is a descendant of the latest npm package's `gitHead` and both are ancestors of main
- **THEN** the planner uses the GitHub Release source as the boundary

#### Scenario: Main push contains multiple commits
- **WHEN** a push adds multiple source commits to main after the selected published boundary
- **THEN** the workflow creates one ordered release candidate from the newest source commit and includes the entire unreleased range

#### Scenario: Documentation-only or report-only main commit
- **WHEN** an unreleased source commit changes only documentation or report files
- **THEN** the planner includes it in the grouped candidate regardless of changed paths or commit subject, and the candidate passes the same exact-commit validation and provenance checks

#### Scenario: Published source histories cannot be ordered
- **WHEN** the GitHub Release source and npm `gitHead` are not on the same main ancestry line, or either source is not an ancestor of main
- **THEN** planning fails before creating a candidate, tag, or release

#### Scenario: Routine compatible change
- **WHEN** the newest source commit does not select a higher valid stable version than the latest published version
- **THEN** its candidate uses the next unused patch version

#### Scenario: Invalid or incomplete push evidence
- **WHEN** the npm version or `gitHead` is missing or invalid, the published sources are not ordered on main, or the complete main range cannot be verified
- **THEN** planning stops before publishing a release

### Requirement: Keep release source and version metadata aligned
Each versioned candidate SHALL contain the source commit's content, the selected version in `VERSION` and synchronized npm metadata, an accurate changelog entry, and current README version links. Its GitHub tag SHALL resolve to that exact candidate commit.

#### Scenario: Versioned release candidate
- **WHEN** release preparation completes for a source commit
- **THEN** the candidate contains the source tree and synchronized version, changelog, and README metadata

#### Scenario: Main version synchronization
- **WHEN** the latest candidate has passed all required checks
- **THEN** the workflow advances main to that candidate only by a fast-forward update

### Requirement: Publish only validated and traceable release artifacts
The workflow SHALL publish a GitHub Release only after its exact candidate passes every required check. The release SHALL include the validated npm tarball, a SHA-256 checksum, and provenance identifying the candidate, source commit, and version. It SHALL NOT publish to the npm registry or deploy to an unconfigured environment.

#### Scenario: Successful validated release
- **WHEN** a release candidate and its packed artifact pass all required checks
- **THEN** the workflow creates the matching `v<version>` GitHub Release with that exact artifact and provenance

#### Scenario: Validation failure
- **WHEN** any required candidate check or package build fails
- **THEN** no tag or GitHub Release is created for that candidate

### Requirement: Make version allocation and publication retry-safe
Main-branch release work SHALL be serialized. Retries and duplicate event delivery SHALL reuse an existing candidate and complete at most one matching GitHub Release; an invalid version or conflicting tag or release SHALL stop publication without replacing existing remote data.

#### Scenario: Duplicate delivery or retry
- **WHEN** a release event is delivered again or a publication job is retried
- **THEN** the workflow reuses the matching versioned candidate and does not create a duplicate tag or release

#### Scenario: Conflicting tag
- **WHEN** the selected version tag already points to another commit
- **THEN** publication stops and the existing tag remains unchanged

#### Scenario: Concurrent main pushes
- **WHEN** multiple main-branch release runs are pending
- **THEN** release candidates are processed serially without version collisions
