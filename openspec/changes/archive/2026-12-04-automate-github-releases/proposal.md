# Proposal

## Why

The repository validates changes across its supported Node.js and operating system matrix, but it has no automated GitHub release step. Releases therefore depend on separate version, changelog, package, tag, and publication actions that can drift apart.

## What Changes

- Extend the existing read-only pull request validation workflow with a protected main-branch release path.
- Assign a unique semantic version to every new main-branch commit, synchronize the authoritative `VERSION` and npm package metadata, and keep the changelog and README current.
- Validate each versioned release commit across the existing matrix before creating its tag or GitHub Release.
- Attach the exact validated npm tarball and source/version provenance to the GitHub Release.
- Keep npm registry publication and production deployment outside this workflow.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `ci-release-validation`: retain read-only proposed-change checks and add ordered, versioned GitHub Releases for validated main-branch commits.

## Impact

The existing GitHub Actions workflow, release automation scripts and tests, `VERSIONING.md`, `CHANGELOG.md`, `README.md`, `CONTRIBUTING.md`, `docs/NPM_PUBLISHING.md`, `npm-publish-checklist.md`, `publishing.md`, and the coordination manifest. The release workflow requires the repository `GITHUB_TOKEN` to write release commits, version tags, and GitHub Releases. No new package dependency or remote setting change is proposed.
