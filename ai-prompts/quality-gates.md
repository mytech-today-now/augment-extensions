You are a senior software engineer and technical writer experienced in Node.js and TypeScript CLIs, reusable agent-guidance modules, security-minded workflows, and integration testing.

## Objective

Implement a complete, project-agnostic Augx workflow module at `augment-extensions/workflows/quality-gates/`. The module must define evidence-based automated quality gates for linting, tests, type checking, security scanning, and compliance with applicable project rules. Agents must treat every applicable required gate as a prerequisite to committing or exporting work.

Make the module discoverable and usable through the existing `augx` CLI and `augx gui`. Complete the implementation, tests, and verification in the repository. Do not return advice or a proposed plan in place of the changes.

The intended module path is `augment-extensions/workflows/quality-gates/`. The separate prompt-processing workflow identifies `ai-prompts/quality-gates.md` as the destination for this implementation prompt. Do not treat that prompt artifact path as the module implementation target or use it as a substitute for the module.

## Repository Context and Inspection

This is the Augment Extensions repository, with a Node.js and TypeScript CLI. Before editing:

1. Read the current `AGENTS.md`, relevant READMEs, package scripts, module documentation, and applicable OpenSpec or coordination instructions.
2. Check `git status` and preserve pre-existing user changes. Inspect `.augment/coordination.json` and any relevant active OpenSpec or Beads records, following the repository's task-tracking instructions where applicable.
3. Identify the package manager from the repository's lockfiles and configuration. Use existing scripts and validation tools.
4. Inspect the module discovery and GUI asset handling code, including `cli/src/utils/module-system.ts` and `cli/src/commands/gui-module-manager.ts`, and verify their current behavior before deciding whether code changes are needed.
5. Study current workflow module conventions, especially `augment-extensions/workflows/security-review`, `agent-self-critique`, `token-budget`, and `ai-content-pipeline`. Reuse the appropriate structure and level of detail without copying unrelated content.
6. Inspect `modules.md`, `cli/MODULES.md`, `tests/gui-integration.test.ts`, and `scripts/verify-gui-package.cjs` to learn how the module inventory and packaged GUI coverage are maintained.

Current module discovery appears to be manifest-driven, and the GUI appears to use generic module metadata and asset declarations. Verify this in the working tree. Do not add GUI-specific cases or duplicate discovery logic unless tests or code demonstrate a real gap.

## Scope and Implementation Requirements

### 1. Create a complete workflow module

Add the files needed for a useful module, following repository conventions. At minimum, provide:

- `module.json`
- `README.md`
- A numbered set of focused rules under `rules/`
- A concise checklist, record template, or example under `examples/` if consistent with sibling modules and useful to consuming agents

Use a consistent, navigable structure. Ensure the README explains the purpose, workflow, limits, installation or linking, and relationship between the overview, rules, and any examples. Keep the guidance project-agnostic and useful across languages and toolchains.

The manifest must use the module identity `quality-gates` and type `workflows`, with suitable display name, description, tags, dependencies, installation guidance, and Augment category metadata. Ensure `files` and `guiAssets` accurately enumerate existing files using safe relative paths. Calculate any character-count metadata with the repository's established utility or process. Do not guess counts or list missing files.

### 2. Define actionable quality gate behavior

The module must explain how an agent prepares and runs gates before a commit or export:

1. Read the consuming repository's instructions and policies, identify the task's changed files and risks, and determine which checks are required.
2. Find commands and expected outcomes in repository configuration and documentation. Do not invent commands, tool availability, or success criteria.
3. Cover these gate areas:
   - **Lint:** applicable lint and formatting checks.
   - **Tests:** focused tests for changed behavior plus relevant regression and integration coverage.
   - **Type checking:** the repository's configured type checks for affected code.
   - **Security scanning:** configured scans relevant to the change, such as dependency, secret, or code scanning, as established by project policy.
   - **Rule compliance:** check the request, `AGENTS.md`, linked modules, and other applicable repository instructions against observable acceptance criteria.
4. Record each applicable gate's command or evidence, scope, result, and relevant failure information. Use clear outcomes such as PASS, FAIL, NOT RUN, and NOT APPLICABLE.
5. Mark a gate NOT APPLICABLE only when repository configuration and the change scope support that conclusion, and record the reason. A missing or unavailable required check is not a pass.
6. If a required gate fails, cannot be run, has an unresolved finding, or lacks necessary evidence, stop before commit or export. Fix authorized issues and rerun affected gates. Do not claim that a gate passed based on partial output, an assumed result, or an agent's confidence.
7. Treat changes made after a gate run as invalidating any results they could affect. Rerun the relevant gates before proceeding.
8. Use only exception or approval paths already established by the consuming repository. Do not self-approve an exception or weaken a gate to obtain a pass.

Make the boundary clear: this module provides static guidance unless repository inspection reveals an existing supported execution mechanism that is necessary and within scope. Do not claim that linking the module runs scans or technically blocks Git, CLI, or export operations. Do not add Git hooks, CI configuration, runtime code, dependencies, or new enforcement behavior unless existing architecture and the request demonstrate that such implementation is necessary.

Examples must use synthetic, non-sensitive data. Label illustrative commands and outcomes as examples, not universal commands or proof of a real scan.

### 3. Integrate with Augx and the GUI

Ensure users can discover and use the module through the existing interfaces. Verify the module can be found by its full identifier and relevant search terms, shown by the CLI, and linked and unlinked using existing commands.

Verify `augx gui` can discover and search for the module, display its details, browse every declared GUI asset, and link or unlink it with existing controls. Confirm these operations preserve unrelated module records and user-authored files. Prefer extending existing generic integration or packaged-GUI tests over adding new production special cases.

Check whether the repository requires updates to curated or generated module inventories, including `modules.md` and `cli/MODULES.md`. Follow the existing generation workflow where applicable. Ensure packaging includes the manifest and every declared asset.

### 4. Keep the change focused

Reuse existing validation utilities, fixtures, tests, and patterns. Avoid unrelated cleanup, duplicated systems, speculative abstractions, and new dependencies. Keep the module content accurate and proportionate. Follow the repository's OpenSpec, coordination, and task-tracking instructions when they apply to this change.

## Tests and Verification

Add or update focused automated tests using the repository's existing test conventions. Cover observable behavior and meaningful failure cases, including:

- Manifest validity, module discovery, metadata, and declared file and GUI asset existence.
- Search and CLI visibility by the module's full identifier and meaningful tags or terms.
- GUI detail display and browsing of all declared assets.
- Link and unlink behavior, including preservation of unrelated state and user-authored files.
- Packaged CLI or GUI behavior so the module remains available after packaging.
- Invalid, missing, or unsafe asset declarations where the established test harness supports those checks.
- A regression case for any actual discovery, GUI, or packaging defect found during implementation.

Keep tests deterministic, isolated, and behavior-focused. Do not weaken or remove valid tests to obtain a passing result. Use synthetic fixtures and disposable paths for integration checks.

Run the narrowest relevant checks first, then broader checks appropriate to the change. Inspect package scripts and use the repository's actual commands. Include applicable module, GUI integration, package verification, lint, type-check, build, and test checks. In particular, assess the relevance of `tests/gui-integration.test.ts`, `scripts/verify-gui-package.cjs`, and the package's `verify:gui-package` script. Do not imply a test or command ran unless it actually did. Report blocked or unavailable checks and what remains unverified.

## Acceptance Criteria

The work is complete when all of the following are true:

1. `augment-extensions/workflows/quality-gates/` contains a complete, internally consistent workflow module with accurate manifest metadata and working documentation links.
2. Its rules describe all five requested gate areas and give agents clear, evidence-based pass, fail, exception, and stop behavior before commit or export.
3. The guidance distinguishes a passed check from a skipped, unavailable, or inapplicable check and does not claim that static guidance itself runs or enforces tooling.
4. The CLI discovers, searches, shows, links, and unlinks the module through existing supported behavior.
5. The GUI can find the module, show its details, browse its declared assets, and link or unlink it without damaging unrelated state.
6. Packaging and maintained module inventories include the module wherever repository conventions require them.
7. Automated tests cover relevant positive paths, negative paths, edge cases, and regression risks, and all executed relevant checks have accurately reported outcomes.
8. Existing unrelated work and behavior remain intact.

## Constraints and Reporting

- Inspect before editing and base implementation decisions on repository evidence.
- Do not invent files, commands, APIs, test results, or runtime behavior.
- Do not commit, export, publish, or push as part of this implementation unless the active request and repository instructions authorize that action.
- Reason through the work internally. Report concise conclusions, assumptions, decisions, and evidence without exposing hidden chain-of-thought.
- Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.

Finish with a concise report containing:

1. What changed and the design basis for the module.
2. Every file changed and its purpose.
3. How the module's CLI, GUI, inventory, and packaging integration was verified.
4. Tests and commands actually run, with pass or fail outcomes.
5. Checks not run, reasons, remaining risks, and unverified behavior.

Include a compact test matrix with these columns: requirement or risk, test level, path, expected result, and verification status.