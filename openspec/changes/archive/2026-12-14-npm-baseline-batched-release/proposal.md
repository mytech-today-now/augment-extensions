# Proposal

## Why

The latest stable GitHub Release can lag behind the source already published to npm. Planning every commit since that older GitHub tag can recreate releases for work already published to npm and can make release validation exceed the six-hour job limit. The release planner should use the newest published source boundary and produce one release for the changes after it.

## What Changes

- Compare the latest stable GitHub Release source with the latest stable npm package's `gitHead`, and use the newer ancestor of main as the release boundary.
- Plan one candidate at the newest unreleased main source commit, preserving the current source version when it is higher than the published baseline.
- Keep exact-candidate validation, release artifact provenance, conflict checks, and retry behavior.
- Preserve a curated README summary when its version and changelog link already match the candidate.
- Update the release policy documentation and regression coverage.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `ci-release-validation`: select the newest published source boundary and plan one candidate for the entire unreleased main range.

## Impact

Changes the release planner, its tests, release workflow documentation, versioning guidance, and the `ci-release-validation` specification. The planner will make a read-only request to the public npm registry during main release planning. It does not publish to npm.
