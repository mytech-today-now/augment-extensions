# Design

## Context

See `proposal.md` for the motivation. The current checkout discovers workflow modules from manifests; `guiAssets` is validated against `files` and resolved inside the module directory by the existing manager. Comparable workflows organize an index, focused rules, and framework-neutral templates or illustrative examples.

## Goals / Non-Goals

**Goals:**

- Give component authors one clear contract and handoff path that complements existing design-system and interaction guidance.
- Prove discovery, search, details, safe asset browsing, and link lifecycle through existing mechanisms in source and installed-package checks.
- Keep all documentation and examples internally consistent, project-agnostic, and explicit about static guidance limits.

**Non-Goals:**

- Implement a component library, runtime behavior, rendering, automatic accessibility checks, or enforcement.
- Add a GUI registry, component-specific GUI branch, or framework convention.
- Rewrite or merge neighboring design workflows.

## Decisions

1. **Add a focused workflow module.** Use the canonical path `augment-extensions/workflows/component-design/` with an index, rules for purpose and boundaries, API and variants, states, accessibility, and handoff, plus a specification template and one illustrative example. This keeps reusable component contracts together while referring visual foundations, shared token governance, and detailed interaction flows to their existing workflows.

2. **Use manifest-only GUI integration.** Declare every distributable file in `files` and only existing Markdown guidance in `guiAssets`. The CLI already discovers manifests and validates contained GUI paths, so tests will exercise that behavior rather than add production logic.

3. **Verify both source and packaged behavior.** Add a focused Jest integration test for content contracts, metadata, local links, discovery, CLI reads, GUI browsing and link lifecycle, and malformed asset declarations. Extend the installed-package verifier for packaged discovery, search, asset reads, validation, and link/unlink behavior.

4. **Update catalogs through their current paths.** Regenerate `cli/MODULES.md` with the built CLI catalog command. Add the module's curated entry and maintain the root README module count using the existing conventions. Update OpenSpec and coordination data only for files in this change.

## Risks / Trade-offs

- **Risk:** Shared catalogs, verifier code, and coordination data already contain unrelated local changes. **Mitigation:** Make narrow insertions, inspect the resulting diff, and preserve unrelated hunks and line endings.
- **Risk:** The static guidance could be mistaken for product policy or conformance evidence. **Mitigation:** State the module's limits and consuming-project authority in the README and applicable rules, and mark the example as illustrative.
- **Risk:** Source discovery could be mistaken for installed-package proof. **Mitigation:** Run the installed GUI package verifier separately and report its result independently.

## Migration Plan

No migration is required. The module is additive and is discovered from its manifest by existing Augx tooling.
