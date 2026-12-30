# Proposal

## Why

Consuming projects need a practical review process that connects intended behavior and repository requirements to concrete code evidence. Existing security and quality workflows cover important review areas, but do not provide one general process for finding applicable rules, handling AI review input safely, recording actionable findings, and keeping human dispositions and evidence current.

## What Changes

- Add a project-agnostic static code review module with sequential rules for scope, applicable rules, safe AI review, risk areas, evidence-based findings, human validation, and follow-up.
- Include a clearly labeled synthetic review record with a concrete finding and human disposition.
- Integrate the module through its manifest with existing CLI discovery, search, show, GUI browsing, linking, and unlinking.
- Update maintained module catalogs, focused source-level integration coverage, and installed-package verification for the new module.

## Capabilities

### New Capabilities

- `workflows/code-review`: Static guidance for evidence-based AI-assisted and human code reviews grounded in the consuming repository's requirements and applicable rules.

### Modified Capabilities

None. Existing module discovery and GUI behavior remain manifest-driven and unchanged.

## Impact

Adds files under `augment-extensions/workflows/code-review/`, a focused source integration test, and narrow updates to maintained catalogs and `scripts/verify-gui-package.cjs`. OpenSpec and coordination records track the implementation. No CLI runtime behavior, GUI-specific branches, enforcement, scanners, provider integrations, or dependencies are added.
