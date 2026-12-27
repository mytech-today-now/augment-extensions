# Release Pipeline Workflow

Project-agnostic guidance for preparing, validating, approving, and verifying software releases in AI-assisted projects. It covers CI quality gates, version and changelog decisions, candidate artifacts, cross-tool exports, and safe recovery.

## Overview

Use this module to make release decisions traceable to the consuming repository's documented policy and checks. It provides a repeatable review path without prescribing a CI provider, package manager, versioning tool, or release command. The files are static guidance. They do not run a pipeline, create a tag, publish a package, or deploy a service.

## Key Benefits

- Choose checks from the repository's scripts and CI configuration, then block promotion when a required gate fails or has no evidence.
- Apply the same review and verification to AI-assisted changes as to other changes.
- Keep version, changelog, candidate artifact, approval, publication, and deployment decisions distinct.
- Preview Augx cross-tool exports and protect hand-edited output from silent replacement.

## Installation

```bash
augx link workflows/release-pipeline
```

No additional setup is required. For details, run:

```bash
augx show workflows/release-pipeline README.md
```

## Usage

Start with [release readiness and CI gates](rules/01-release-readiness-and-ci-gates.md). Continue through version and changelog decisions, artifact verification, cross-tool export review, and owner approval. Fill in the examples using the consuming repository's actual policy and evidence.

## Contents

### Rules

- [01-release-readiness-and-ci-gates.md](rules/01-release-readiness-and-ci-gates.md) maps change acceptance criteria to repository checks and review.
- [02-versioning-and-changelog.md](rules/02-versioning-and-changelog.md) covers policy-led SemVer choices and evidence-based release notes.
- [03-build-and-artifact-integrity.md](rules/03-build-and-artifact-integrity.md) verifies the exact candidate and separates release states.
- [04-cross-platform-exports.md](rules/04-cross-platform-exports.md) documents Augx export targets, preview, and drift handling.
- [05-approval-recovery-and-post-release.md](rules/05-approval-recovery-and-post-release.md) sets approval, secret, retry, recovery, and follow-up boundaries.

### Examples

- [pre-release-readiness-check.md](examples/pre-release-readiness-check.md) shows a static preflight record with fictional commands and no claimed check results.
- [blocked-release.md](examples/blocked-release.md) shows how a failed required gate stops promotion.

## Relationships

Use the consuming project's [coding standards module](../../coding-standards/) for language-specific quality requirements. Use [workflows/cross-platform](../cross-platform/README.md) for detailed Augx mirror and export behavior. This module links to those sources and does not require them as installation dependencies.

## Boundaries

Release policy, required checks, version ownership, approval authority, credentials, registries, and deployment controls belong to the consuming project. Confirm each locally. Do not interpret a planned check, an Augx export preview, or an AI-generated summary as release approval or evidence of publication.

## Character Count

~23,842 characters across all module files, including the manifest.

## Version

1.0.0
