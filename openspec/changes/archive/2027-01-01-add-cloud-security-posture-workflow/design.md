# Design

## Context

The CLI recursively discovers module manifests under `augment-extensions/`. The generic GUI reads module metadata and offers declared, contained `guiAssets` as static text. The package allowlist already includes `augment-extensions/`; the package consumer verifier keeps an explicit expected-module list. See `proposal.md` for motivation and the capability contract in `specs/workflows/cloud-security-posture/spec.md`.

## Goals / Non-Goals

**Goals:**

- Add actionable, technology-neutral posture guidance with synthetic records.
- Make the module available through canonical discovery, search, show, validation, and GUI browsing.
- Verify source and packaged consumer behavior without adding provider APIs or runtime actions.

**Non-Goals:**

- Implement a cloud scanner, policy engine, integration, credential flow, or remediation executor.
- Change existing GUI logic, cloud environments, or organization-specific policy.
- Claim compliance, certification, complete coverage, or a security guarantee.

## Decisions

### Use a static workflow module and the existing manifest contract

Create `augment-extensions/workflows/cloud-security-posture/` with `module.json`, a navigable README, focused rules, and synthetic examples. The manifest will define `files` and `guiAssets`; the GUI will continue to use its generic contained-asset browser.

Alternative considered: add a dedicated GUI registry or action. Rejected because module discovery and `guiAssets` already provide metadata and content browsing without special handling.

### Separate observations, decisions, and actions

Rules and examples will identify policy version, scope, evidence provenance, confidence, coverage, owner, decision, exception, approval, verification, and reassessment. Static assessment guidance remains read-only by default. Real changes require local authorization and change controls.

Alternative considered: prescribe a provider, score, response deadline, or benchmark. Rejected because the repository has no established cloud posture provider and the consuming organization owns those decisions.

### Verify the canonical source and installed package paths

Add a focused Jest integration test for discovery, metadata, search, list/show/validate, GUI asset browsing, and invalid asset boundaries. Add the canonical ID and a specific metadata, inventory, content, and GUI browsing check to `scripts/verify-gui-package.cjs`. Create the package tarball from the current checkout and install it into a disposable consumer directory. Focused package assertions select this module by canonical ID and inspect its declared assets. Preserve existing checkout state, and report any independent shared-verifier failure without repairing unrelated modules.

Update `modules.md`, `README.md`, `cli/MODULES.md`, `.gitattributes`, and `.augment/coordination.json` through their established maintenance or generation conventions. The package allowlist needs no change because it already includes the complete `augment-extensions/` tree.

## Risks / Trade-offs

- **Static guidance may be mistaken for live coverage** → Label the module and all example evidence as static or synthetic, and state that no scan or change is performed.
- **Policy scores can hide local impact or uncertainty** → Require documented scope, evidence, confidence, local rationale, and reassessment triggers.
- **Character counts can drift with Windows line endings** → Add a module-scoped LF rule and validate the recursive count after the final content edit.
- **The shared packaged GUI verifier has a separate open failure follow-up** → Add and run the cloud module check, report any unrelated failure with its existing issue reference, and do not broaden this module change into unrelated GUI repairs.

## Migration Plan

No runtime migration is needed. Consumers may link the module with the existing `augx link workflows/cloud-security-posture` flow. If a later content or version decision requires rollback, unlink it through Augx and remove only this module's source, catalog entries, and coordination records.

## Open Questions

None. Provider choices, benchmark selection, priorities, retention, approvals, and remediation authority remain local decisions by design.
