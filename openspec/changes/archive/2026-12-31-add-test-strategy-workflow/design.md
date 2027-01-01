# Design

## Context

See [proposal.md](proposal.md) for motivation and [the capability spec](specs/workflows/test-strategy/spec.md) for required module behavior. Valid modules are discovered from canonical manifest paths, and their GUI details, Markdown assets, links, and unlink operations already use generic code. The package verifier separately inventories expected modules and contains installed-consumer assertions.

## Goals / Non-Goals

**Goals:**

- Organize the guidance around planning, test type selection, lifecycle ownership, safety, and evidence review.
- Keep every example fictional and visibly illustrative.
- Verify source behavior and installed-package behavior independently.
- Preserve the existing Quality Gates contract and all unrelated checkout changes.

**Non-Goals:**

- Add a module-specific discovery path or GUI runtime branch.
- Require a particular testing framework, CI setup, coverage target, or test portfolio.
- Install or run consuming-project checks as a side effect of linking the guidance.

## Decisions

### Keep planning guidance separate from configured gate policy

Test Strategy will describe which evidence is useful for project risks, how roles own that evidence, and when it becomes stale. Its README will refer pre-action check selection and enforcement to Quality Gates. Alternative considered: expand Quality Gates to include portfolio selection. That would blur two different decisions and duplicate its existing focus on configured checks.

### Use focused rules and a single risk-mapped example

Use a short index plus rules for planning, selecting evidence, assigning ownership, handling environments, and reviewing results. A fictional example will map behavior and risk to test type, purpose, owner role, human or automated activity, environment and data, and evidence to record. Alternative considered: separate every test type into its own rule. The five types are easier to compare together, while lifecycle and safety guidance remain independently findable.

### Exercise generic CLI and GUI paths

The source integration test will check manifest metadata and inventory, discovery and search, show and validation, malformed or missing assets, browsing, cancellation, linking, unlinking, and preservation in a disposable consumer. The package verifier will assert the same module is present in the installed tarball and that every declared GUI asset remains searchable, readable, and linkable there. Alternative considered: add runtime registration. Existing manifest discovery already provides the intended behavior.

### Update the explicit consumer inventory without changing general checks

Add the new ID and focused assertions to the existing package verifier. Keep generic package validation, expected-module checks, and existing Quality Gates assertions intact. Update maintained catalogs and coordination metadata using current repository formats.

## Risks / Trade-offs

- [Risk] Guidance could be interpreted as a universal test checklist. → State throughout that selection depends on project risk and policy, and that no change automatically needs all five types.
- [Risk] A synthetic example could be mistaken for actual repository evidence. → Label all roles, values, environments, and outcomes illustrative and fictional.
- [Risk] Manifest inventories or character count could drift as content changes. → Use existing validators and recursive counting, and check exact inventories in source and package tests.
- [Risk] A package-level regression elsewhere could prevent the verifier reaching this module. → Keep focused source and packaged-consumer results separate and report the exact first failing assertion without changing unrelated behavior.

## Migration Plan

No consumer migration is required. Add the module, source integration test, explicit package verification, maintained catalog and coordination entries, then run focused checks followed by repository-required package verification. Archive the OpenSpec change after validation. Rollback removes only this module's entries and new files.
