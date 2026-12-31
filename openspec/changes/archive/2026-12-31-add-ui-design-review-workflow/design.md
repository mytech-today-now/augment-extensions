# Design

## Context

The repository discovers valid modules from their manifests. Search uses the canonical ID, manifest name and display name, description, type, and tags. The generic GUI uses declared, contained GUI assets and existing lifecycle commands for linking and unlinking. The installed-package verifier has explicit module inventories and exercises packaged search, guidance reads, and GUI lifecycle behavior.

The new workflow is static. Its role is a focused review sequence for a concrete UI change. workflows/code-review remains the broader change-review process. visual-design provides complementary visual, platform, and accessibility detail. workflows/design-system covers the governance and lifecycle of shared foundations. workflows/interaction-design covers how to specify interaction behavior.

## Goals / Non-Goals

**Goals:**

- Provide short, ordered guidance that reviewers can adapt to a screen, component, route, or journey.
- Keep the consuming project's requirements, design-system sources, accessibility target, terminology, and approval authority in control.
- Make findings reproducible, tied to user impact, and clear about uncertainty and inspection limits.
- Verify source and packaged discovery, search, browsing, linking, and unlinking through existing generic behavior.

**Non-Goals:**

- Add a UI analyzer, design token registry, application interface, design-tool adapter, or new GUI-specific branch.
- Set a universal severity scale, accessibility target, legal obligation, product token, or platform convention.
- Claim real-world accessibility conformance, usability research, or device and browser coverage.

## Decisions

### Keep the module independent and project agnostic

Use the workflows category, no hard module dependencies, and prose that directs reviewers to local authority. Include only links to neighboring modules as optional complementary guidance. This keeps the review sequence useful in projects that have not linked those modules and avoids duplicating their full content.

### Make the manifest the only discovery and browsing contract

Declare every shipped file in files and every user-facing README, rule, and example in guiAssets. Exclude module.json from guiAssets. Add useful search terms to the display name, description, and tags. Test these declarations through existing validators and GUI asset helpers. Add no registry entry or special case unless a focused test demonstrates a generic contract failure.

### Verify package behavior with the existing consumer harness

Extend scripts/verify-gui-package.cjs using its workflow-module pattern. Check the packaged module inventory and count, CLI searches and static reads, then exercise packaged GUI browsing and reversible linking in a disposable consumer fixture with unrelated settings and a handwritten file. This provides package evidence without changing the production GUI.

### Keep catalog changes generated and scoped

Use the supported Augx catalog command for modules.md and the repository's existing generator for cli/MODULES.md. Update the maintained README workflow total and other index entries only where current workflow tests or repository conventions require them. Do not edit the root workspace version.

### Use a focused source integration test

Add one workflow integration test using synthetic content and a temporary project. Cover manifest structure, valid documentation, character count, exact discovery, useful searches, safe asset enumeration and reads, invalid traversal and missing assets, and GUI link and unlink preservation. Avoid changing generic GUI source if those checks pass.

## Risks / Trade-offs

- A broad review sequence can become a checkbox exercise. Keep steps conditional on the changed journey and applicable product policy.
- Accessibility terms can be mistaken for an automatic conformance claim. Require the adopted target, record actual evidence, and label untested paths.
- New module assets can be omitted from the package or GUI. Keep source and packaged inventory assertions in place and test every declared asset.
- Concurrent checkout work also touches catalogs, coordination, and the package verifier. Preserve its current content and review each shared-file diff after the scoped edits.
