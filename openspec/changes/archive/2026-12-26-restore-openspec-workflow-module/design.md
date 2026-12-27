# Design

## Context

The repository's module discovery loads valid manifests from the module tree, and the terminal manager already searches, browses static assets, and links modules by canonical ID. The module directory is absent even though the curated catalog and project context mention it. The current `terminal-manager` specification already defines generic discovery and scoped linking behavior.

## Goals / Non-Goals

**Goals:**

- Restore the documented canonical workflow as static module content.
- Keep the example, rules, manifest inventory, and source specification aligned.
- Prove the real module is used through GUI search, browsing, selection, and linking.

**Non-Goals:**

- Add a GUI registry, special-case, dependency, runtime, or integration.
- Change OpenSpec, Beads, or coordination behavior in Augx.
- Rewrite archived reports or unrelated generated exports.

## Decisions

- Use `augment-extensions/workflows/openspec/` and canonical ID `workflows/openspec`. The maintained catalog, project context, root instructions, and GUI fixtures already establish this name; no competing `workflows/spec-driven` identity was found.
- Keep the module focused on proposal, delta spec, task, implementation-gate, verification, and closeout guidance. Leave decision policy to `workflows/decision-layer` and agent architecture to `workflows/agent-engineering`.
- Use one worked change example whose proposal, requirement scenarios, ordered tasks, gates, and verification evidence refer to the same behavior.
- State only documented Beads and coordination contracts. OpenSpec artifacts can be linked to native Beads issues and synchronized into `.augment/coordination.json`; the module must not claim automatic issue creation.
- Declare the module's full file inventory and GUI assets so validation and GUI browsing use the same list. Recalculate the repository's recursive character count after all content changes.

## Risks / Trade-offs

- **[Inventory drift]** Module files can outgrow the manifest or catalogs. Validate declared files, character count, generated catalog, curated index, and README inventory together.
- **[Example becomes mistaken for a universal policy]** Keep example values explicitly illustrative and keep the consuming repository's own OpenSpec configuration authoritative.
- **[Mock-only GUI evidence]** Existing GUI unit tests use fixtures. Add a dedicated integration test that discovers the real module from this checkout and exercises the generic manager.

## Migration Plan

No migration is required because the documented module was not present in the current checkout and no alternate canonical module is discovered. Add the module and inventories, validate the active change, archive it after verification, synchronize coordination data, and close the Beads task. A failure in verification is corrected before archive or task closure.
