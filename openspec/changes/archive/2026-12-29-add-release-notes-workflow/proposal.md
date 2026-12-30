# Proposal

## Why

Teams need concise release notes that can be traced to reviewed changes and verified checks while preserving the consuming project's audience, format, version policy, and approval gates. The existing release-pipeline and cross-platform workflows cover release readiness and export mechanics, but do not provide a focused process for gathering claim-level evidence and reviewing a release-note draft.

## What Changes

- Add a static, project-agnostic `workflows/release-notes` module for evidence collection, policy-led version proposals, drafting, human review, changelog consistency, relevant export artifact checks, and blocked outcomes.
- Add realistic fictional examples for an evidence-backed draft and a blocked draft.
- Integrate the canonical module with manifest-driven discovery, GUI browsing and linking, package verification, and maintained module catalogs without production GUI changes.

## Capabilities

### New Capabilities

- `workflows/release-notes`: Evidence-based release-note and changelog drafting that follows local policy and leaves approval and release actions with authorized people.

### Modified Capabilities

None. Existing release readiness, Augx export, and terminal-manager behavior remains unchanged.

## Impact

Adds Markdown guidance and JSON metadata under `augment-extensions/workflows/release-notes/`, focused source and installed-package verification, a line-ending rule for stable module character counts, module catalog updates, coordination records, and a new OpenSpec capability. No release generator, version automation, publisher, CI integration, production GUI code, dependency, or release artifact is added.
