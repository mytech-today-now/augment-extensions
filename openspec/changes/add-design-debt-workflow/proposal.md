# Proposal

## Why

Product inconsistencies and outdated interface decisions can accumulate across screens, journeys, platforms, and delivery teams. Teams need a practical way to distinguish harmful inconsistency from intentional variation, preserve evidence and uncertainty, agree on locally authorized decisions, and verify remediation without assuming a particular design tool, design system, role structure, or scoring model.

## What Changes

- Add project-agnostic static guidance at the canonical module ID `workflows/design-debt`.
- Cover bounded audits, reusable finding records, classification and assessment, prioritization and disposition, incremental remediation, verification, and prevention.
- Provide a reusable finding template and clearly synthetic examples for a verified inconsistency and an intentional variation.
- Use manifest-driven discovery, display, search, linking, GUI browsing, and package inclusion already provided by Augx.
- Add focused automated source and installed-package coverage, update module catalogs and coordination records, and archive this OpenSpec change after validation.
- Add no scanner, dashboard, provider connection, design editor, automated remediation, module-specific GUI registration, or product runtime behavior.

## Capabilities

### New Capabilities

- `workflows/design-debt`: Evidence-based guidance for identifying, deciding, remediating, verifying, and preventing design debt while preserving local product authority and intentional variation.

### Modified Capabilities

None. Existing module discovery and terminal-manager behavior already support static workflow modules through their manifests.

## Impact

The change adds static guidance beneath `augment-extensions/workflows/design-debt/`, focused CLI and GUI integration coverage, installed-package assertions, catalog entries, and OpenSpec and coordination records. It uses existing Augx discovery and GUI paths and adds no runtime dependency.
