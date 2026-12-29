# Proposal

## Why

Teams need a reusable, reviewable workflow for creating evidence-backed content from an approved brief. The existing agent-engineering and decision-layer modules describe complementary agent and judgment patterns, but no self-contained content workflow composes them while preserving human authority and optional integrations.

## What Changes

- Add a standalone static workflow module for intake, source mapping, planning, drafting, independent review, bounded revision, and human approval.
- Define typed stage handoffs, evidence and claims, review outcomes, and durable pipeline state with templates, schemas, synthetic examples, and a deterministic offline validator.
- Explain optional composition with agent-engineering and decision-layer without requiring either module or duplicating their implementations.
- Integrate the module through the maintained and generated catalogs and add source and packaged-consumer discovery, browsing, and link lifecycle coverage.
- Keep the existing manifest-driven GUI and CLI behavior unchanged. Add no provider, publication, messaging, or orchestration runtime.

## Capabilities

### New Capabilities

- `workflows/ai-content-pipeline`: A bounded, evidence-backed content workflow that ends in a human-reviewed handoff.

### Modified Capabilities

None.

## Impact

The change adds files under `augment-extensions/workflows/ai-content-pipeline`, updates the maintained `modules.md` and generated `cli/MODULES.md`, and adds focused module and package-verifier coverage. It records the work in Beads and `.augment/coordination.json`. Existing manifest discovery, generic GUI behavior, package dependencies, and unrelated prompt artifacts remain unchanged.
