# Proposal

## Why

Facilitated design critiques can produce comments that are hard to act on when teams do not share a clear purpose, evidence, or way to record decisions. A focused workflow gives facilitators and participants a repeatable path from preparation through follow-up while leaving product authority and discipline-specific standards with the consuming project.

## What Changes

- Add a static `workflows/design-critique` module with preparation, facilitation, finding, synthesis, and follow-up guidance, plus a reusable record and fictional example.
- Declare the complete module inventory and contained readable assets through the existing module manifest.
- Integrate the module with maintained catalogs, focused source tests, and installed-package verification through existing discovery and GUI behavior.
- Specify scope, evidence, decision, and follow-up expectations in OpenSpec and coordination records.

## Capabilities

### New Capabilities

- `workflows/design-critique`: A facilitated process for preparing, running, recording, synthesizing, and following up on design critiques.

### Modified Capabilities

None.

## Impact

The change adds static guidance under `augment-extensions/workflows/design-critique/`, one focused CLI integration test, maintained catalog entries, package verifier coverage, and an OpenSpec capability. It uses current generic module discovery, static asset browsing, and linking behavior. It adds no dependencies or production GUI branches.
