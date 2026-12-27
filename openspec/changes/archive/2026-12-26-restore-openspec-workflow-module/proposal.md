# Proposal

## Why

The repository advertises `workflows/openspec` in its curated catalog and project context, but no such manifest or content exists, and the generated CLI inventory and current README omit it. This leaves the documented spec-driven workflow unavailable through module discovery and `augx gui`.

## What Changes

- Add one canonical `workflows/openspec` module with focused lifecycle rules and a consistent worked example.
- Cover proposals, delta specifications, ordered tasks, implementation gates, verification, incomplete evidence, and repository-supported closeout.
- Explain Beads and coordination only to the extent supported by repository guidance, and define the boundaries with decision-layer and agent-engineering modules.
- Exercise discovery, search, static asset browsing, selection, linking, and preservation of existing links using the real repository manifest through the generic GUI path.
- Synchronize maintained module inventories and the module's source-of-truth specification.

## Capabilities

### New Capabilities

- `workflows/openspec`: A reusable spec-driven development workflow module and its normal CLI discovery and GUI use.

### Modified Capabilities

None.

## Impact

The change adds static module files, an actual-module GUI integration test, a canonical OpenSpec capability specification, and updates to maintained catalogs and documentation. The existing manifest discovery, GUI search, browse, and link services are expected to be sufficient; no runtime dependency or GUI special case is planned unless verification identifies a concrete gap.
