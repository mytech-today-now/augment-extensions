# Design: Mutation Testing Workflow

## Decision

Add one workflow module under `augment-extensions/workflows/mutation-testing/`. Follow current manifest conventions for the canonical `workflows/mutation-testing` ID, complete `files` inventory, Markdown-only `guiAssets`, and recursive character count. Include a practical README, an ordered rule set, an explicitly synthetic run record, and a project-neutral run template.

## Guidance structure

The rules follow the work from question and scope through baseline, tool selection, safe execution, classification, score interpretation, investigation, and reporting. They require the selected tool's documented definitions and keep raw categories visible. The synthetic example states its assumed denominator and invented values instead of implying universal score semantics.

## Integration

Use the existing module discovery, search, display, GUI asset, and link/unlink services. Add focused regression coverage for the exact full ID, metadata and file inventories, negative validation cases, meaningful search terms, CLI display, GUI browsing, and preservation of unrelated consumer configuration. Extend installed-package verifier coverage if its current per-module checks require explicit registration.

Do not change generic runtime code unless inspection and a failing regression demonstrate a generic defect. No mutation-testing runtime, tool dependency, automated test execution, quality gate, or release authority is added.

## Validation

Validate the module manifest, documentation, category, project-agnostic content, local links, character counts, catalog generation, focused integration test, OpenSpec change, and applicable offline installed-package checks. Report manual terminal GUI and any unavailable verification separately from automated results.
