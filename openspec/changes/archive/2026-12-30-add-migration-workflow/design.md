# Design

## Context

See [proposal.md](proposal.md) for the motivation and [the migration capability delta](specs/workflows/migration/spec.md) for observable requirements. Augx already discovers valid modules from `module.json`, uses `files` and contained `guiAssets` for discovery and static browsing, and delegates linking and unlinking to generic lifecycle services. Recent workflow modules provide the closest structure for README, rules, synthetic examples, sources, character counts, source-level CLI tests, and the installed package verifier.

## Goals / Non-Goals

**Goals:**

- Provide one indexed lifecycle across framework changes, language and runtime upgrades, and AI coding-tool migrations.
- Keep the representative Cursor and Next.js examples synthetic, version-aware, and explicit about uncertainty and recovery.
- Declare the complete module inventory and only intended Markdown reading assets in the manifest.
- Verify source discovery and the packaged GUI path, including preserving unrelated project configuration.

**Non-Goals:**

- Execute or automate a migration, install an AI tool, configure a model provider, or edit a consuming project.
- Claim tool feature parity, vendor support, or application-specific compatibility.
- Add a migration registry, GUI menu, source-code branch, dependency, or root package version change.
- Replace or absorb the existing WordPress, database, framework-specific, or language-specific migration guidance.

## Decisions

1. **Use the canonical manifest as the sole integration point.** Add `workflows/migration/module.json` with an explicit `files` list, contained Markdown `guiAssets`, useful search tags, and the recursive Augx character count. Exclude the manifest from browsable assets. Existing terminal-manager requirements cover generic search, static browsing, cancellation, configuration preservation, and reversible link operations. A migration-specific branch would duplicate that contract.

2. **Separate shared lifecycle rules from domain-specific scenarios.** The rules cover scope and inventory, compatibility, strategy, phase gates, validation, cutover and recovery, and AI-tool mapping. The two requested scenarios live in examples and do not become the whole module. Existing WordPress and database guidance remain unchanged.

3. **Keep source and target claims bounded by current documentation.** The sources page records official links and its review date. The Next.js example asks readers to check the lockfile and version-matched documentation before relying on router, rendering, caching, metadata, request interception, or handler behavior. Cursor's prior documentation URLs redirected during this review; the example therefore treats the installed project inventory as evidence to verify and does not infer feature parity from a format name.

   The project-agnostic validator currently warns on both official documentation hosts cited here. Add only the exact `cursor.com` and `code.claude.com` hostnames to its allowlist and test attacker-controlled lookalikes. Do not use suffix matching or broaden path-containment rules.

4. **Keep examples illustrative and non-executable.** Both examples use fictional systems and proposed checklists. They contain no credentials, user data, benchmark claims, or commands that directly mutate a project. Any check result remains a placeholder for the consuming team's real evidence.

5. **Test source and package consumers separately.** A focused CLI integration test will check manifest validity and counts, all declared files and links, representative guidance, search, list/show/validate, malformed or unsafe assets, injected GUI browsing, cancellation, and reversible linking with fixture-owned files and settings. Extend the package verifier to assert the same module's packaged assets and generic GUI lifecycle. Existing path-containment checks remain in force.

6. **Update maintained records at their current boundaries.** Update the hand-maintained `modules.md` entry and README workflow count. Regenerate `cli/MODULES.md` through the existing catalog command. Add the canonical OpenSpec capability and map its affected files to the Beads task in `.augment/coordination.json`. Do not add the module to this repository's consumer link configuration.

## Risks / Trade-offs

- **Vendor documentation can move or change after review.** Record official sources and dates, treat the consuming project's pinned versions as authoritative, and mark unavailable or redirected vendor claims as uncertain until checked.
- **A synthetic plan cannot prove a real application's route, data, permission, or deployment behavior.** Require project-specific baselines, phase checks, owner decisions, and observed results before adoption.
- **A complete module inventory can drift as content changes.** Test that every file exists, each GUI asset belongs to `files`, the manifest is not browsable, and the recursive count matches the repository implementation.

## Migration Plan

No consumer migration is needed. The module is opt-in static guidance through `augx link workflows/migration`; the existing `augx unlink workflows/migration` flow reverses that link. Verify the module with the built CLI, the focused integration test, the package verifier, and catalog/spec validation. If the manifest or content proves incorrect, revise only this module and its maintained integration records. No project migration or external cutover is performed by this change.
