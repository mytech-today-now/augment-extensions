# Proposal

## Why

Developers and operators need reusable guidance for building security habits over time, practicing how to recognize and report suspicious activity, and reviewing whether training helps. Existing security workflows cover focused review and operations, but do not define an awareness program or safe boundaries for phishing simulations.

## What Changes

- Add the static `workflows/security-awareness` module with lifecycle rules for ownership, learning design, approved exercises, privacy, reporting, reinforcement, measurement, and revision.
- Include a reusable exercise-planning template and a clearly synthetic, no-send scenario.
- Use manifest-driven Augx discovery and GUI assets, with no module-specific GUI implementation or live campaign behavior.
- Add focused module and GUI integration coverage, update required catalogs and package verification, and track the change through OpenSpec and Beads.

## Capabilities

### New Capabilities

- `workflows/security-awareness`: Static, project-agnostic guidance for ongoing security learning and safely bounded awareness exercises.

### Modified Capabilities

None.

## Impact

- New module files under `augment-extensions/workflows/security-awareness/`.
- OpenSpec capability and change artifacts, coordination metadata, and a Beads task.
- The maintained module listings, generated CLI catalog, focused CLI integration test, and installed GUI package verifier.
- No CLI runtime behavior, dependency, external provider, live training service, real-recipient exercise, or production system changes.
