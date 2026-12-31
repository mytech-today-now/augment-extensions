# Proposal

## Why

Reviewers need a focused, repeatable way to evaluate a changed screen or user journey against its intended behavior, the consuming product's design system, and applicable accessibility expectations. Existing code review covers broader change review, while visual-design offers complementary visual and platform guidance; neither defines this complete evidence-based UI review sequence.

## What Changes

- Add a project-agnostic static workflow at workflows/ui-design-review with a numbered review sequence and a clearly fictional example.
- Guide reviewers to establish scope, product authority, design patterns, hierarchy, accessibility and interaction paths, applicable states and responsive variations, evidence-based findings, human validation, and follow-up.
- Keep product requirements, design tokens, accessibility targets, review policy, severity terms, and approval authority under the consuming project's control.
- Verify the module through existing manifest-driven search, details, static asset browsing, linking, unlinking, and installed-package paths.
- Add focused module and packaged-consumer coverage, update the maintained catalog and required indexes, and record coordination through the repository's OpenSpec and Beads procedures.
- Add no automated UI analyzer, application GUI feature, module-specific GUI branch, new dependency, or global version change.

## Capabilities

### New Capabilities

- workflows/ui-design-review: A repeatable, evidence-based process for reviewing changed interfaces against user goals, local design authority, applicable accessibility expectations, and observed behavior.

### Modified Capabilities

None. The existing terminal-manager requirements already cover manifest-driven discovery, search, static asset browsing, reversible linking, and installed package behavior for valid modules.

## Impact

The change adds static module files under augment-extensions/workflows/ui-design-review, a focused CLI integration test, and assertions in scripts/verify-gui-package.cjs. It updates maintained catalogs and the Augx coordination manifest, adds a dedicated workflow specification and OpenSpec change record, and creates one Beads task. It uses existing generic module and GUI behavior and adds no runtime dependency.

The module complements workflows/code-review for broader code review, visual-design for detailed visual and platform references, workflows/design-system for governance of shared design foundations, and workflows/interaction-design for specifying interaction behavior. It does not replace or duplicate those responsibilities.
