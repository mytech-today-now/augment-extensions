# Design

## Context

The repository discovers workflow modules from `module.json`. A manifest declares both its complete file inventory and the Markdown assets that the generic GUI may browse. The npm package already includes `augment-extensions/`, and the package verifier exercises installed module discovery and GUI behavior. Existing mutation-testing guidance covers planning and interpreting mutation runs. Quality-gates guidance covers general verification, stopping, and exceptions.

## Goals / Non-Goals

**Goals:**

- Add a self-contained policy module that covers line, branch, and mutation measurements and their use in thresholds.
- Use consuming-project tools and normal verification processes without prescribing a provider, universal percentage, or executable CI configuration.
- Verify the module through existing validators, CLI discovery, generic GUI asset browsing, and the packaged-consumer verifier.

**Non-Goals:**

- Add or configure a coverage runner, mutation-testing tool, CI service, Augx command, GUI policy branch, dependency, or runtime gate.
- Replace mutation-testing guidance for choosing and investigating mutation runs or quality-gates guidance for general check governance.
- Change Augx runtime behavior or consuming-project policies.

## Decisions

### Keep coverage policy separate from mutation execution and general quality gates

The new module focuses on how measurements become project-owned thresholds and reviewable gate decisions across multiple metric types. It will explain the distinction from mutation testing and point consumers to the existing `workflows/mutation-testing` and `workflows/quality-gates` modules for their respective procedures. This keeps the new module from duplicating detailed run and general gate instructions.

### Use manifest assets and generic GUI discovery

Declare every module file in `files` and every browsable Markdown guide in `guiAssets`, excluding `module.json` from GUI assets. Use existing CLI list, search, show, link, unlink, and GUI code. Add module-specific assertions only to the established test harnesses so packaging and the generic GUI path are exercised without adding production branches.

### Use policy-neutral records rather than tool-specific commands

Coverage tools differ in scope rules, generated output handling, mutation categories, and threshold configuration. The guidance will require each consumer to verify its selected tool's semantics and use its existing commands. Any example values will be labeled synthetic and illustrative. The policy record will capture tool, scope, denominator, thresholds, evidence, and decisions without claiming that its template runs a check.

### Preserve inventories through canonical catalog generation

Update the maintained root module inventory consistently with neighboring modules, then run the repository's catalog generator for `cli/MODULES.md`. Keep the explicit package allowlist unchanged because it already includes the module tree.

## Risks / Trade-offs

- **Risk:** The module may overlap existing mutation and quality-gate guidance. **Mitigation:** Keep its focus on cross-metric measurement, threshold selection, and coverage-specific evidence; state where the other modules provide deeper procedures.
- **Risk:** Generic guidance may not map directly to a consumer's tool. **Mitigation:** Avoid claiming a tool-neutral executable syntax and require consumers to verify their current tool's documented behavior.
- **Risk:** Existing user work changes catalogs, coordination, and the package verifier. **Mitigation:** Extend only the relevant entries and preserve all unrelated staged, unstaged, untracked, and ignored work.

## Migration Plan

This is an additive module. Consumers opt in by linking it with the existing module command. No migration, rollback of runtime state, or consuming-project configuration change is required. Removing the module files and their catalog entries reverses the source addition if a later review rejects it.
