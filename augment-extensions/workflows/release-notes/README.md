# Release Notes Workflow

## Overview

Project-agnostic guidance for drafting concise release notes and changelog entries from verified project evidence. Follow the consuming project's documented policy, canonical sources, audience, format, and contribution rules first.

This module is static guidance. It does not run a release generator, change versions, update a canonical changelog, replace generated exports, create tags, publish packages, or deploy services. A draft and a proposed version remain recommendations until the authorized owner accepts them.

## Contents

Start with the [rule index](rules/00-index.md), then use the rules for the work in scope:

- [01. Establish release evidence and scope](rules/01-evidence-and-scope.md)
- [02. Follow version policy](rules/02-version-policy.md)
- [03. Draft and review with the owner](rules/03-drafting-and-human-review.md)
- [04. Check changelogs and export artifacts](rules/04-changelog-and-export-artifacts.md)
- [Examples index](examples/README.md)
- [Successful evidence-backed review](examples/successful-release-review.md)
- [Blocked draft with conflicting evidence](examples/blocked-release-draft.md)

## Usage

1. Establish the exact candidate range and collect only evidence available in the consuming project.
2. Identify the authoritative version source, written version policy, existing release-note format, and required checks.
3. Prepare a structured review record and concise draft that follows the project's conventions.
4. Check only generated or exported artifacts that the current project configuration makes relevant.
5. Mark missing evidence, failed checks, conflicts, or missing owner decisions as blocked or unverified.
6. Leave approval, canonical changelog edits, artifact writes, version changes, tags, publication, and deployment to the project's authorized workflow.

The examples use fictional projects and fabricated results. They demonstrate review records only and do not describe real actions.

## Related guidance

- [Release Pipeline Workflow](../release-pipeline/README.md) covers release readiness, project version and changelog policy, approval gates, artifact integrity, and recovery. Use this module for claim-level evidence and draft review; keep the release pipeline's gates authoritative.
- [Cross-Platform Distribution Workflow](../cross-platform/README.md) covers Augx export and mirror mechanics. Use its current guidance with the consuming project's installed CLI and configuration when those artifacts matter.

These modules are complementary references, not required dependencies. A consuming project's rules and authorized owners take precedence over all generic guidance here.

## Installation and discovery

With an Augx CLI that contains this module, link its static guidance with:

```sh
augx link workflows/release-notes
```

Search, show, browse, and unlink through the standard manifest-driven commands:

```sh
augx search "release notes"
augx show workflows/release-notes README.md
augx gui
augx unlink workflows/release-notes
```

Linking does not install a release tool or authorize release actions. Read the consuming project's rules before applying any example or checklist.

## Boundaries

- Do not infer a release range, version policy, compatibility claim, test result, or approval from names, labels, generated summaries, or plausible expectations.
- Do not disclose secrets, personal data, internal-only details, or information restricted by a project's security disclosure policy.
- Do not treat a local note, an export preview, a passing check, or a version proposal as an approved or published release.
- Follow [the rule index](rules/00-index.md) when evidence is incomplete or conflicting.

## Character Count

Module version: 1.0.0. The manifest stores the recursive character count for the complete module. Recalculate it with the repository's Augx validation after changing any module file.
