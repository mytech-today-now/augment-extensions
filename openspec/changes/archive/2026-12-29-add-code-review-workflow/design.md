# Design

## Context

The CLI discovers valid manifests beneath the supported module tree. Search uses manifest metadata and tags, and the GUI browses only contained `guiAssets` that are also declared in `files`. Existing workflow modules provide the README, numbered rules, examples, and `augment.characterCount` conventions. The package verifier has explicit per-module coverage for packaged discovery and GUI behavior.

## Goals / Non-Goals

**Goals:**

- Use the existing workflow-module manifest contract for `workflows/code-review`.
- Present an ordered review process that connects requirements and applicable rules to evidence, human decisions, and current follow-up.
- Verify source GUI behavior and installed-package behavior using existing harnesses.

**Non-Goals:**

- Add a code-review-specific CLI or GUI path, automated review execution, scanners, policy enforcement, provider calls, hooks, CI gates, or dependencies.
- Define review policy, severity, approval authority, or rule precedence for consuming projects.

## Decisions

### Keep the module static and manifest-driven

Add `module.json`, a complete README, numbered rule files, and one synthetic review record. The manifest `files` list will include all module files, while `guiAssets` will expose the README, rules, and example but not `module.json`. Existing search tags, `show`, GUI asset browsing, and link lifecycle support the module without a runtime branch.

Alternative considered: add a code-review GUI entry or registry record. The current manager discovers and browses valid workflow manifests generically, so a special case would duplicate behavior and create a second source of truth.

### Sequence rules by reviewer activity

Use an index followed by rules for scope and preparation, applicable project rules, safe AI review, risk-based review areas, actionable findings, human validation, and follow-up with current evidence. Keep project-specific policy decisions with the consuming repository and use a synthetic record only to illustrate the process.

Alternative considered: expand the existing security-review or quality-gates modules. Those modules focus on security review and configured checks; this workflow covers general behavior review, applicable rule discovery, finding quality, and human disposition.

### Test the existing source and package pathways

Extend the GUI integration test to assert canonical discovery, manifest validation, relevant searches, all declared assets, and reversible GUI link/unlink behavior. Extend `scripts/verify-gui-package.cjs` to assert the installed module inventory, validation, search, show, GUI browsing, link/unlink, and preservation of unrelated consumer state. Update the generated CLI catalog and the maintained README and `modules.md` inventories.

Alternative considered: change `module-system.ts` or `gui-module-manager.ts`. Current behavior already accepts workflow manifests and safely exposes declared assets, so no generic behavior gap was found.

## Risks / Trade-offs

- Readers could mistake guidance for their project's policy. The README and rules will state that local requirements, precedence, severity, authority, and checks remain authoritative.
- Reviewers could treat a checklist as proof of safety. Rules will tie each concern to relevant behavior and evidence, label uncertainty, and state that AI output is advisory.
- Example outcomes could be mistaken for real evidence. The single example will be labeled synthetic throughout and will not claim that tests or tools ran.

## Migration Plan

No migration is required. Add the module and inventories, run focused source checks, build and run the existing packaged GUI verifier when its prerequisites are available, then archive the completed OpenSpec change through the configured CLI. If a future module contract is found to fail, remove only this module's entries and files through the repository's normal change process.
