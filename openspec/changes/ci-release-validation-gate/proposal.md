# Proposal

## Why

The current checkout and GitHub `main` have no active automated release-validation workflow. The package lifecycle builds the CLI, but lint, Jest, Vitest, and packed-consumer checks remain separate, so a change can reach the remote without this repository running the full validation set.

## What Changes

- Add a GitHub Actions workflow for pushes and pull requests with read-only repository permissions and pinned actions.
- Run the existing distribution verifier, an explicit CLI typecheck, and both Jest and Vitest inventories on Windows and Linux across maintained Node.js LTS lines.
- Keep the Jest and Vitest inventories separate by excluding the Vitest-only Beads-sync suite from Jest discovery.
- Refresh stale test fixtures and assertions that conflict with current contracts, including the Beads-sync snapshot format, supported GUI module types, package allowlist, current package version, native path normalization, sanitized diagnostics, optional local workspace files, and portable npm CLI discovery.
- Keep CI independent from package publication, Beads synchronization, provider credentials, and branch-protection configuration.
- Document the workflow, its npm-registry dependency for the disposable packed-consumer check, and the separate branch-enforcement step.

## Capabilities

### New Capabilities

- `ci-release-validation`: Reproducible, read-only repository checks that validate source and the packed package on supported platforms before release.

### Modified Capabilities

None.

## Impact

Adds one workflow under `.github/workflows/` and a short section in `docs/NPM_PUBLISHING.md`. Uses the existing `package-lock.json`, `verify:dist`, Jest, and Vitest scripts. No package version, dependency, publication, or branch-protection changes are included.
