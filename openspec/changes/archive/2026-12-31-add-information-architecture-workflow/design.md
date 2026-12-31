# Design

## Context

See [proposal.md](proposal.md) for motivation. The current CLI and GUI discover modules from manifests. The manifest `files` inventory controls package and validation coverage, while `guiAssets` controls readable static browsing. Existing workflow module integration tests exercise generic search, details, assets, and reversible linking. The repository's package verifier keeps explicit coverage for selected module additions.

## Goals / Non-Goals

**Goals:**

- Follow the established `workflows` module layout and make each workflow stage navigable.
- Keep the module useful as static guidance without requiring a research service, provider, or product runtime.
- Verify relevant search terms and ensure unrelated design and interaction searches do not become IA matches.
- Exercise generic source and installed-consumer behavior using isolated project configuration.

**Non-Goals:**

- Add module-specific registry entries, GUI code, research execution, participant data, or product decisions.
- Design a consuming product's navigation, content, or screens.
- Claim user success, accessibility conformance, or usability from authored guidance or automated checks.

## Decisions

### Use the established workflow module shape

Add a module README, manifest, numbered rules with an index, an examples guide, one reusable IA worksheet, and one fictional example. Keep the example's candidate structure and validation plan explicitly untested. Declare every file in `files`; declare only contained Markdown guidance in `guiAssets`; exclude `module.json` from GUI assets.

Alternative considered: a single long rule file. Focused rules make it easier for readers to use only the stages relevant to their task and fit current workflow modules.

### Keep discovery and lifecycle generic

Use `workflows/information-architecture` and specific IA search tags. Add a focused source integration test for canonical discovery, positive and negative search, metadata validation, full inventory, generic details and asset browsing, and disposable link and unlink behavior. Extend the installed-package verifier for module discovery, every declared asset, focused search, and safe generic GUI lifecycle.

Alternative considered: a GUI registry entry or special branch. The existing discovery and browse paths are manifest-driven, and an adjacent workflow module already exercises the needed behavior, so production GUI changes are unnecessary unless a reproducing test proves a gap.

### Keep catalog sources and generated output distinct

Use `augx catalog --output cli/MODULES.md` and its `--check` mode for the generated CLI catalog. Update the curated root `modules.md` and root README inventory according to their existing conventions. Inspect and preserve current uncommitted catalog entries before regenerating. Add a module-scoped LF attribute and calculate the recursive character count with the repository helper after content is final.

### Keep research evidence separate from examples

Use fabricated names and content in the example, label the structure as a proposal, and include no participant outcomes. The validation section defines candidate tasks and observable measures but leaves results unreported. The rules require teams to name evidence scope, participant limits, privacy handling, and unresolved owner decisions.

Alternative considered: a completed card-sort or tree-test report. It could be mistaken for a real user finding even when labeled synthetic, so the example stops at a test plan.

## Risks / Trade-offs

- **Risk:** Focused module tags may still overlap with broad search queries. **Mitigation:** Use narrow IA terms and test unrelated queries such as interaction states, visual design, and API design.
- **Risk:** The synthetic example may be read as an approved product structure. **Mitigation:** Mark it illustrative, proposed, and untested at the point of use.
- **Risk:** Concurrent additions already modify shared catalogs and package checks. **Mitigation:** Inspect current versions before each shared edit, regenerate only through the canonical generator, and review the final diff for preserved unrelated entries.
- **Risk:** An exact character count could vary across operating systems. **Mitigation:** Normalize module line endings to LF and run the canonical validator after final edits.
