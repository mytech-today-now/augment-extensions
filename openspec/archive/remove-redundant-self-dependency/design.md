# Design

## Context

See proposal.md for the observed duplicate dependency. The runtime package is rooted at the repository's `package.json`; the packed GUI verifier already installs a tarball into an isolated consumer and reads its package metadata.

## Goals / Non-Goals

**Goals:** Remove only the runtime self-reference and lockfile entries that exist to satisfy it. Keep the version, `main`, `bin`, `files`, and CLI behavior unchanged. Make the packed consumer check reject a future self-reference.

**Non-Goals:** Change dependency versions, publish a release, or alter CLI commands and entry points.

## Decisions

- Use `npm uninstall @mytechtoday/augment-extensions --save` so npm updates both the manifest and lockfile. Hand-editing either file could leave package metadata inconsistent.
- Add a focused Jest check for the source manifest and lockfile, plus an assertion in `scripts/verify-gui-package.cjs` against the installed package's `dependencies` and `optionalDependencies`. The packed assertion uses the existing isolated tarball consumer; no new test framework or package is needed.
- Review the resulting diff and `npm ls` output before running the packed consumer. If npm changes unrelated lockfile entries, stop and inspect before proceeding.

## Risks / Trade-offs

- **npm may re-resolve unrelated lockfile entries** → Inspect the lockfile diff and retain only changes caused by removing the self-reference.
- **A future runtime import may rely on the older package** → Keep the regression check focused on package metadata and run the existing packed CLI consumer validation.
