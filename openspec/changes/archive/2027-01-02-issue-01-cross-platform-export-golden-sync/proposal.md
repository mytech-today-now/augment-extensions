# Proposal

## Why

The four committed export goldens still carry version 3.10.16 while the root package is at 3.10.20, so the focused end-to-end export suite fails even though generated module content matches. Keeping the version derived from the package synchronized in all target goldens prevents this known release-validation failure from recurring.

## What Changes

- Add a direct assertion that every committed export golden banner matches the root package version.
- Keep full generated-content comparison strict and cover a non-banner content change in an isolated fixture.
- Refresh only the `augx-version` line in the four related export goldens.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. This change updates test fixtures and regression coverage; it does not change runtime behavior.

## Impact

Affected files are `tests/export-e2e.test.ts` and the four goldens under `tests/fixtures/cross-platform-e2e/goldens/`. Beads tracking is `bd-ucb8`, associated with report `pre-mortem-2027-01-01-20-13-38.html`, Issue 01. No runtime API, dependency, or external service changes are involved.
