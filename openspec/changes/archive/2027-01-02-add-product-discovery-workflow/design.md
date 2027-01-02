# Design

## Context

See `proposal.md` for the motivation and `specs/workflows/product-discovery/spec.md` for the behavior contract. Current workflow modules declare their canonical identity, complete `files` inventory, and readable `guiAssets` in `module.json`. The CLI and terminal manager discover manifests generically. The installed-package verifier maintains an explicit expected module set and exercises packaged asset browsing and linking.

## Goals / Non-Goals

**Goals:**

- Use the established workflow module layout and metadata schema.
- Make every published Markdown guide discoverable and readable from both source and installed consumers.
- Keep discovery guidance project-agnostic, static, and evidence-aware.
- Prove supported CLI and GUI behavior with focused source and package checks.

**Non-Goals:**

- Add a research application, data collector, runtime service, external dependency, or discovery gate.
- Change generic GUI behavior, module discovery architecture, or unrelated workflow content.
- Publish a release or change the workspace version.

## Decisions

### Use the existing manifest as the integration point

Declare all module files and all intended Markdown browse assets in `module.json`. Keep `module.json` out of `guiAssets`. This matches peer workflows and lets existing search, details, asset browsing, link, and unlink paths handle the module. A GUI-specific branch would duplicate metadata and has no evidence-based need.

### Keep the module guidance separate from adjacent workflows

Cover the decision frame, evidence plan, constraints, synthesis, comparison, and handoff in a small numbered rule set. Link to solution design, experimentation, and analytics guidance only as later or complementary work. Do not reproduce their procedures or require their methods.

### Verify source and packaged behavior at their existing seams

Add a focused CLI integration test for manifest validity, inventory, internal links, list/search/show/validate behavior, and GUI filtering or asset choices. Extend `scripts/verify-gui-package.cjs` to expect the module in the packed distribution and exercise packaged discovery, search, details, asset browsing, and reversible GUI linking. Keep existing generic manager code unchanged.

### Keep inventories and catalogs deterministic

Calculate `augment.characterCount` with the repository's validator. Update the curated `README.md` and `modules.md` entries and counts, then regenerate and check `cli/MODULES.md` with the supported catalog command. Record only files and relationships owned by this change in `.augment/coordination.json`.

## Risks / Trade-offs

- [Risk] A missing or stale manifest inventory can hide valid guidance or make package validation fail. -> [Mitigation] Compare `files`, `guiAssets`, on-disk files, character count, source CLI, and packed consumer behavior.
- [Risk] A synthetic worked example could be mistaken for research evidence. -> [Mitigation] Label every scenario and source as synthetic and state that it demonstrates reasoning only.
- [Risk] Long procedural guidance could imply a universal method or readiness threshold. -> [Mitigation] Keep methods and comparison criteria context-dependent and require the team to record uncertainty and tradeoffs.

## Migration Plan

No data migration is needed. Add the module and catalog metadata, validate and test it, then archive the OpenSpec change after implementation and required verification. If the module integration fails before release, revert only this change's files and catalog entries while preserving unrelated checkout work.
