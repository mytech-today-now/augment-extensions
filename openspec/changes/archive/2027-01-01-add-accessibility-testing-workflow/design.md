# Design

## Context

See proposal.md for the motivation and scope. The repository discovers modules from module.json manifests. Generic GUI filtering, search, details, asset browsing, and linking already support workflow modules when assets are declared in guiAssets and also present in files. The installed-package verifier has an explicit expected-module inventory and consumer flow. The existing accessibility-design and test-strategy capabilities cover adjacent design and general testing responsibilities.

The checkout also contains uncommitted performance-testing work, including catalog updates and additions to the package verifier. This change must add its own inventory and assertions without replacing or reformatting those edits.

## Goals / Non-Goals

**Goals:**

- Add focused, project-agnostic automated and manual accessibility testing guidance for interface changes.
- Exercise the current generic module paths in source integration tests and an installed package consumer.
- Keep the manifest, all files, user-facing GUI assets, catalogs, and recursive character count consistent.

**Non-Goals:**

- Add accessibility-specific CLI or GUI runtime code.
- Install tools, run tests in consuming projects, create a CI gate, or certify conformance.
- Change the existing accessibility-design or test-strategy modules.

## Decisions

### Use the existing manifest-driven GUI

Add the module using the current workflow directory and a complete manifest inventory. Declare only readable user-facing Markdown files in guiAssets, and keep module.json out of that list. Verify discovery, details, search, browsing, link, and unlink behavior through the generic implementation.

The alternative was adding an accessibility-specific GUI branch or registry entry. Inspection of module discovery, the existing accessibility-design integration test, and the installed verifier shows that no such gap exists, so the extra branch would duplicate generic behavior.

### Keep the testing target owned by the consuming project

The rules require agents to inspect project policy, standard and version, target, supported platforms and assistive technology, existing tools, owners, and approval process. W3C normative criteria are distinguished from informative material and suggestions. Missing decisions remain unresolved for the responsible owner.

The alternative was choosing a default WCAG version or conformance level. That would silently impose policy on projects with different platforms or obligations.

### Treat tools as partial evidence and manual evaluation as necessary

Use existing project scanners, tests, and CI checks where they match the changed flow. Pair automated results with risk-based manual evaluation and honest environment-specific records. Do not introduce a new dependency without demonstrated need and project fit.

The alternative was to require one scanner or a fixed checklist for all interfaces. That would overstate tool coverage and could recommend checks that do not apply to a platform or flow.

### Keep adjacent capabilities complementary

Accessibility-design remains responsible for discovery, requirements, design, and handoff. Test-strategy remains responsible for general test portfolio selection and ownership. This module covers accessibility testing selection, execution evidence, issue reporting, and its limits.

## Risks / Trade-offs

- **Automated checks can miss interaction barriers or report false findings.** The rules require human review, interpretation, and clear evidence limits.
- **Manual assistive technology or device coverage may be unavailable.** The reporting model records blocked or not-run work and the reason instead of implying a pass.
- **Existing uncommitted changes overlap catalogs and the package verifier.** Add separate module entries and assertions, then inspect the full diff to confirm earlier changes remain intact.

## Migration Plan

No migration is required. The module is optional static guidance discovered through existing manifests. Removing it later would require removing its manifest directory and its catalog, verifier, test, and coordination references.
