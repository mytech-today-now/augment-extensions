# Design

## Context

See [proposal.md](proposal.md) for the release gap this change addresses. The planner already reads stable GitHub Releases, source tags, and main history, then builds and validates exact candidate commits. The npm registry provides the published package version and its source `gitHead` without credentials.

## Goals / Non-Goals

**Goals:**

- Skip source history already represented by either publication channel.
- Build one candidate for the remaining contiguous main range.
- Preserve fail-closed source ancestry and publication checks.

**Non-Goals:**

- Publishing packages to npm.
- Changing the six-platform validation matrix, tag format, or artifact set.
- Rewriting existing GitHub tags or releases.

## Decisions

- Fetch the package's `latest` metadata from the public npm registry during planning. Validate its stable SemVer version and full Git commit SHA before using it.
- Require the npm `gitHead` and the latest GitHub release source to be ancestors of `origin/main`. Select the descendant as the source boundary; fail if the histories are incomparable.
- Use the greater published SemVer version for version allocation, while including local candidate tags in reserved-version checks. From the selected boundary, collect all non-release source commits and use the newest one as the single candidate source.
- Resume an existing unpublished candidate tag before planning a new candidate. This preserves the current retry path and avoids replacing remote release data.
- Keep an existing README release summary when it already names the selected version; the prepared 3.10.5 summary describes the complete grouped change range.

## Risks / Trade-offs

- [npm registry unavailable] -> Planning fails before release writes; a later scheduled or manual workflow run can retry.
- [npm `gitHead` is absent or unrelated] -> Planning fails closed and reports the baseline evidence problem instead of guessing a range.
- [Several main commits share one version] -> Release history is shorter, but the one candidate's source and provenance identify the complete source range.

## Migration Plan

Merge the planner and policy update to main. The main workflow plans and validates the grouped candidate, then publishes it using the existing guarded fast-forward, tag, and release steps. No tag migration or deletion is required.
