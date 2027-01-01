# Design

## Context

See [proposal.md](proposal.md) for motivation. The repository discovers modules from manifests under canonical category directories. The terminal manager already derives search, details, declared static assets, link choices, and installed-package contents from those manifests. Existing workflow modules organize rules and examples as Markdown and use the recursive character-count helper.

## Goals / Non-Goals

**Goals:**

- Keep the new guidance in one focused, project-agnostic workflow module.
- Make interaction behavior checkable through observable states, transitions, feedback, accessibility, and recovery.
- Reuse existing discovery and GUI behavior with no special-case registration.
- Use the repository's existing Jest integration tests, catalog generator, validators, and package verifier.

**Non-Goals:**

- Change terminal-manager runtime behavior or introduce a UI framework.
- Claim conformance to a named accessibility standard.
- Prescribe universal timeouts, animation durations, or visual treatments.
- Implement product-specific interaction requirements in any consuming application.

## Decisions

### Use a compact rule set with separate examples and a template

Organize the module around interaction contracts, state and pattern choices, feedback, accessible input, asynchronous failure, and validation. Keep fictional successful and interrupted flows in examples. Keep the reusable specification aid in its own Markdown file so agents can copy it without treating it as product behavior.

Alternative considered: one long rule file. Separate topics make the guidance easier to load and review while keeping the interaction contract intact.

### Reuse manifest-driven discovery and asset browsing

Declare all module files in `files`, and declare only contained Markdown guidance files in `guiAssets`. Rely on the existing canonical module path and the current generic search, details, browse, link, and unlink flow. Add no module-specific GUI branch unless a behavior test demonstrates a gap.

Alternative considered: add a GUI registry entry. The terminal-manager specification and source already require generic discovery for valid manifests, so a registry would duplicate state and add drift risk.

### Test behavior at source and packaged-consumer levels

Add a focused Jest integration test for manifest validity, exact file inventory, metadata, counts, documentation, project-agnostic validation, CLI commands, and GUI lifecycle in a temporary project. Extend the existing package verifier to confirm the packed consumer can discover the module and read its declared assets.

Alternative considered: rely only on textual assertions in the package verifier. The source integration test can exercise actual CLI and GUI lifecycle behavior; the installed verifier then checks packaging separately.

### Keep accessibility guidance project-scoped

Require semantic controls, keyboard and focus behavior, announcements, and reduced-motion handling when applicable. Direct agents to the consuming project's documented accessibility standards and platform conventions. Do not name a conformance version or make a compliance claim without assessment evidence.

Alternative considered: embed a fixed standard checklist. That could become stale and would incorrectly imply that one control pattern applies to web, desktop, and mobile interfaces alike.

## Risks / Trade-offs

- [Risk] Guidance can become a rigid state checklist. → State that labels are optional vocabulary and require only relevant states.
- [Risk] Examples can be mistaken for product policy. → Mark all example values fictional and identify consuming-project decisions as inputs.
- [Risk] Accessibility language can imply conformance without evidence. → Refer to the consuming project's named standard without asserting certification or compliance.
- [Risk] Existing user changes affect generated catalogs and package checks. → Preserve those changes, regenerate only the generated catalog from the current manifest tree, and report baseline failures separately.

## Migration Plan

No runtime migration is required. Add the module and its capability delta, run focused validators and integration coverage, regenerate the CLI catalog, update maintained indexes and package verification, then archive the verified OpenSpec change so the capability becomes part of the main spec set. Rollback consists of removing the new module and its catalog, test, and spec entries.
