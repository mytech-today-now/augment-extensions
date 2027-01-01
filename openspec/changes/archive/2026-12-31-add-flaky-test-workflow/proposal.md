# Proposal

## Why

Intermittent test failures can indicate test instability, a product defect, an unhealthy environment, resource contention, or an unresolved cause. Teams need focused guidance to preserve the observation, compare controlled evidence, use any permitted quarantine as a temporary visible exception, and repair a demonstrated cause without confusing a pass after rerun with proof of safety.

## What Changes

- Add the static, project-agnostic `workflows/flaky-test` module with indexed rules and a clearly fictional synthetic incident record.
- Cover classification, evidence capture, safe artifacts, root-cause investigation, bounded quarantine, permanent remediation, verification, and closure.
- Integrate the module through existing manifest discovery, GUI assets, search, link lifecycle, catalogs, and installed-package checks.
- Update OpenSpec and coordination records without adding a runtime detector, CI service, or project-specific policy.

## Capabilities

### New Capabilities

- `workflows/flaky-test`: Static guidance for investigating intermittent test failures and managing evidence-backed remediation.

### Modified Capabilities

None. Existing module discovery, GUI browsing, and link lifecycle support workflow modules through their manifests.

## Impact

The change adds module documentation and examples, focused source integration coverage, installed-package assertions, catalog entries, a capability specification, a Beads task, and coordination records. It adds no dependencies and does not change CLI runtime behavior, CI policy, or root package versions.
