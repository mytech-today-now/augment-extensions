# Proposal

## Why

Consuming projects need a focused, reusable process for carrying authorization requirements from design through enforcement review, automated and manual assessment, monitoring, and reassessment. General security review guidance and implementation-specific access-control standards cover adjacent concerns, but they do not provide this authorization lifecycle as one project-agnostic workflow.

## What Changes

- Add a static `workflows/access-control-review` module with concise guidance for authorization design, implementation review, automated testing, manual review, and continuous monitoring.
- Include a clearly synthetic decision and review-record example, optional authoritative references, accurate metadata, a declared file inventory, and GUI assets.
- Add focused integration coverage for module validation, CLI discovery, generic GUI search and browsing, and reversible linking that preserves consumer configuration.
- Update maintained catalogs and coordination records without adding a module-specific GUI branch or folding in adjacent access-control work.

## Capabilities

### New Capabilities

- `workflows/access-control-review`: Guides consuming projects through the authorization design, implementation, review, monitoring, and reassessment lifecycle.

### Modified Capabilities

None. The existing manifest-driven CLI and GUI behavior is sufficient for this static module.

## Impact

The change adds module guidance under `augment-extensions/workflows/access-control-review`, one focused CLI integration test, catalog and coordination entries, and this OpenSpec change. It adds no runtime enforcement, identity integration, scanner, monitoring service, policy engine, dependency, or consuming-project policy.
