# Spec Delta

## MODIFIED Requirements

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
