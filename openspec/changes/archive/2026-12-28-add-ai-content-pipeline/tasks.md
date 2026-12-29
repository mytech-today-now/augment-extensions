# Tasks

## 1. Module contract and content

- [x] 1.1 Add the standalone module manifest, README, source notes, and organized stage, evidence, safety, review, revision, and approval rules. Verify all required stages and decision boundaries are documented in the declared inventory.
- [x] 1.2 Add brief, evidence-map, stage-handoff, review-decision, pipeline-state, and final-handoff schemas and templates. Add synthetic approved and escalation examples, then verify all JSON examples against their matching schemas.

## 2. Deterministic validation and source integration

- [x] 2.1 Add an offline validator for manifest structure, exact file inventory, GUI assets, schemas, examples, internal Markdown links, and canonical character count. Verify `node augment-extensions/workflows/ai-content-pipeline/scripts/validate.cjs` and its count-update mode.
- [x] 2.2 Add focused source tests for canonical discovery, workflow category, search by ID, display name, description, and tags, and static browsing of declared assets. Verify the focused test passes without executing module-supplied code.

## 3. Catalog and packaged consumer

- [x] 3.1 Update the maintained module catalog and current module totals, then regenerate `cli/MODULES.md` with the catalog command. Verify generated catalog equality and the new module's curated entry.
- [x] 3.2 Extend installed-package verification for metadata, inventory, character count, search, static browsing, and CLI and GUI link/unlink lifecycle in a disposable consumer. Verify `npm run verify:gui-package` passes.
- [x] 3.3 Update `.augment/coordination.json` with the OpenSpec capability, Beads task, governing rules, and affected files. Verify the manifest parses and its records agree with the completed work.

## Workflow follow-up

- Archive the change after implementation and validation are complete, then verify the archived capability spec.
