# Documentation Workflow

Project-agnostic guidance for deciding which documentation a change affects, checking claims against evidence, making narrow updates, and validating the result.

## Overview

This workflow focuses on authoring and reviewing README files, module guides, examples, and decision records. It helps keep their claims aligned with verified implementation and the consuming project's stated requirements.

This is static guidance. Linking the module does not scan, generate, synchronize, approve, or enforce documentation. The consuming project remains responsible for its source authority, owners, generators, review process, and approval rules.

## Installation

Link the workflow in the project that will use it:

```sh
augx link workflows/documentation
augx search "documentation authoring"
augx list --linked
```

Use `augx show workflows/documentation README.md` to read this overview. The generic terminal manager can search the canonical module metadata, display its details, and browse its declared guidance assets. It does not execute examples or edit documents.

## Usage

1. Read repository instructions and inspect the actual change, tests, configuration, rules, and relevant project records.
2. List only the documentation that could be materially affected. Identify its authority, owner, and update method where known.
3. Verify each proposed claim against sources that are authoritative for that kind of claim. Keep behavior, approved intent, assumptions, conflicts, and unknowns distinct.
4. Make the smallest supported edits. Use the owning generator for generated documents and preserve local or historical content.
5. Check links, examples, generated output, terminology, and applicable project rules. Record commands actually run and any unresolved work.

Start with [mapping documentation impact](rules/01-map-documentation-impact.md), then apply the [claim and authority checks](rules/02-verify-claims-and-authority.md), [authoring and decision guidance](rules/03-author-docs-and-decisions.md), [validation steps](rules/04-validate-documentation.md), and [review and closeout](rules/05-review-and-close.md) that fit the change. The [synthetic review](examples/documentation-change-review.md) shows how to report a narrow documentation update without presenting invented evidence as real.

## Scope and related workflows

The [Knowledge Sync workflow](../knowledge-sync/README.md) maps broader project knowledge sources and reconciles documentation, decision records, knowledge bases, and linked modules. This workflow takes the affected documentation candidates and focuses on how to author, review, and validate them.

Other workflows remain distinct and optional:

- [ADR Support](../adr-support/README.md) helps manage a project's chosen decision-record lifecycle and templates. This workflow identifies when documentation may need a decision update, but does not require an ADR format or authorize a decision.
- [OpenSpec](../openspec/README.md) covers proposals, specification deltas, implementation tasks, and closeout when a project uses OpenSpec. It does not replace user-facing documentation review.
- [Release Notes](../release-notes/README.md) covers evidence-based release communication and its review. Use it for release-specific output.

These relationships do not create dependencies. Follow the consuming project's own policies and links.

## Contents

- [Map documentation impact](rules/01-map-documentation-impact.md)
- [Verify claims and authority](rules/02-verify-claims-and-authority.md)
- [Author documentation and decisions](rules/03-author-docs-and-decisions.md)
- [Validate documentation](rules/04-validate-documentation.md)
- [Review and close](rules/05-review-and-close.md)
- [Synthetic documentation change review](examples/documentation-change-review.md)

## Character Count

Character Count: 19,387 characters across all module files. The value is maintained with `augment.characterCount` in [module.json](module.json) using the repository's canonical validator.

## Version

Module version: 1.0.0.
