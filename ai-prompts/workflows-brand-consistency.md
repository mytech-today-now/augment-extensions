You are a senior TypeScript and Node.js engineer experienced with manifest-driven CLI tools, terminal interfaces, and documentation modules.

## Objective

Implement a complete, project-agnostic Augment Extensions workflow module with the canonical ID `workflows/brand-consistency` at `augment-extensions/workflows/brand-consistency/`.

The module must help people and AI agents apply and review brand guidelines across human-created and AI-generated interfaces and content. Integrate it correctly with the repository’s existing `augx` commands, including `augx gui`, module packaging, and applicable catalogs or documentation.

Treat the supplied request as authoritative: create or complete the module, provide the necessary files and supporting material in line with comparable modules, and make it discoverable and usable through `augx gui`.

## Repository Investigation

Before editing:

1. Read the applicable `AGENTS.md` files, repository documentation, package configuration, and existing OpenSpec and coordination guidance.
2. Inspect `git status` and preserve all staged, unstaged, untracked, and ignored work. Do not reset, clean, overwrite, or reformat unrelated user work.
3. Review `.augment/coordination.json` and any relevant existing OpenSpec or Beads records. Follow repository instructions that apply to this change. Use the installed `bd` CLI for task mutations; do not hand-edit `.beads/issues.jsonl`.
4. Identify the repository’s module structure, metadata rules, documentation validators, test frameworks, package manager, and relevant scripts.
5. Inspect comparable modules and their tests. In particular, review `augment-extensions/workflows/design-system`, `visual-design`, `ui-design-review`, `accessibility-design`, `responsive-design`, `interaction-design`, `information-architecture`, and `ai-content-pipeline`, along with relevant marketing or content guidance. Verify their current contents and status before relying on them.
6. Inspect the manifest-driven module discovery and GUI implementation, especially `cli/src/utils/module-system.ts`, `cli/src/commands/gui-module-manager.ts`, `tests/gui-integration.test.ts`, and `scripts/verify-gui-package.cjs`. Find current module-specific integration tests and package verification conventions.
7. Check for an existing `brand-consistency` directory, partial implementation, tests, catalog entries, or references. Complete or correct the canonical implementation where appropriate instead of creating duplicate systems.

Use repository evidence for technical choices. Do not invent repository behavior, APIs, brand facts, test results, or commands. Keep the change focused.

## Module Purpose and Boundaries

Create static guidance for adopting and applying a consuming project’s brand rules. Cover voice, tone, and visual identity across human-created and AI-generated interfaces and content.

The consuming project’s current brand documentation, owners, approval process, accessibility requirements, localization rules, platform conventions, and design system remain authoritative. Explain how an agent or contributor should locate and follow them, resolve conflicts, and request owner input when a material decision cannot be derived from repository evidence.

Make clear that this module supplies guidance and review practices. It does not install tools, inspect a consuming project automatically, enforce brand policy at runtime, guarantee compliant output, or replace human review and approval required by the consuming project. Do not imply technical enforcement unless the repository contains and verifies such enforcement.

Do not invent a brand identity, voice, palette, type system, company, product, or marketing claim. Keep examples fictional and clearly labeled as illustrative. Do not copy company-specific claims from this repository into a project-agnostic module. Do not treat examples as policy for an adopting project.

Brand consistency must coexist with accessibility, inclusive language, localization, legal requirements, usability, and platform constraints. Do not instruct contributors to sacrifice those requirements to preserve visual similarity. Explain how to document and escalate a genuine conflict under the consuming project’s policies.

## Module Contents

Inspect neighboring module conventions and create an appropriately sized, complete module. Include at minimum:

- `module.json` with valid workflow metadata, a clear display name and description, useful specific tags, installation guidance, an accurate `files` inventory, and a safe `guiAssets` subset following current repository conventions.
- `README.md` describing purpose, audience, scope, boundaries, installation, usage, module contents, and how an adopting project should identify its authoritative brand sources.
- An indexed set of focused rules covering the relevant lifecycle. Ensure the guidance explains how to:
  - Find authoritative brand sources, owners, applicable policies, and approval routes.
  - Apply voice and tone to different audiences, contexts, channels, and content types without inventing policy.
  - Apply visual identity to interfaces and content while respecting the consuming project’s design system, accessibility, responsive behavior, localization, and platform requirements.
  - Brief, generate, adapt, and review AI-produced content and interface work against the project’s documented brand rules.
  - Review human-created work using consistent criteria, record decisions and exceptions, and escalate unresolved conflicts.
  - Keep guidance current when the project’s brand sources or governance change.
- An examples guide and a small set of useful, clearly fictional examples, such as an adaptable brand review record, content brief, or AI generation and review checklist. Mark unknown choices as placeholders for the adopting project. Do not use real company details or claim that an example is approved policy.
- Any additional module files required by the repository’s established structure. Keep the module concise enough to avoid duplicating existing design-system, visual-design, accessibility, or marketing guidance. Link to complementary modules where useful, while keeping brand-consistency’s own responsibilities clear.

Keep all paths within the module. Every file listed in `files` must exist. Every `guiAssets` entry must be a safe relative path, exist, and be included in `files`. Follow current validation rules for `module.json`, including the character count if required. Do not add dependencies, generated registries, or unrelated abstractions without evidence that they are necessary.

## CLI, GUI, and Package Integration

Use the existing manifest-driven discovery and GUI behavior. The new module should appear as a workflow through generic discovery and filtering. Do not add a special-case menu entry, hard-coded brand registry, or duplicate GUI implementation when current generic behavior already supports the module.

Verify that the module can be discovered and used through the relevant existing surfaces, including:

- `augx list`, `augx search`, and `augx show`.
- `augx gui` workflow listing, search, details, browsing of declared GUI assets, linking, and unlinking.
- The installed or packaged CLI consumer, using the repository’s existing package verification approach.

Check catalog and documentation references maintained by this repository, such as `modules.md`, and update only the indexes that require explicit entries. If `scripts/verify-gui-package.cjs` or another package contract enumerates shipped modules, update it consistently so packaged discovery includes this module. Do not infer successful package integration from source-tree discovery alone.

Ensure the module’s full ID is `workflows/brand-consistency`, appears exactly once in discovery, and does not collide with another module. Confirm that searches for the module ID and relevant specific terms find it without making unrelated modules match overly broad terms.

## Implementation Process

1. Summarize the repository evidence that determines the module layout and integration points.
2. Identify the intended files and smallest complete change before editing.
3. Implement production-quality documentation, metadata, tests, and any necessary package or catalog integration. Do not leave placeholders, disconnected examples, or incomplete manifest entries.
4. Recalculate any generated counts using the repository’s established method.
5. Review the final diff for scope, accidental edits, unsafe paths, duplicated guidance, and consistency with the user’s request.
6. Follow applicable repository workflows for OpenSpec, coordination, version synchronization, task status, and session completion. Do not claim a required workflow step is complete if it was not performed.

## Automated Tests

Inspect and follow the current test conventions. Add focused regression coverage for the module and its generic integrations. Tests should assert observable behavior, be deterministic, and avoid weakening existing coverage.

Cover applicable cases, including:

- **Valid module behavior:** manifest metadata and structure validate; every declared file exists; the character count matches the repository’s calculation; `guiAssets` is a safe subset of `files`; documentation validation passes.
- **Discovery and search:** the canonical full ID is discoverable exactly once; it is categorized as a workflow; searches find it by ID and relevant brand-consistency terms; unrelated modules remain discoverable and are not captured by overly broad new search terms.
- **CLI and GUI usage:** module details and declared assets can be shown or browsed; the workflow is available through generic `augx gui` listing and search; linking and unlinking work through the supported surfaces.
- **State preservation:** linking and unlinking preserve pre-existing configuration, unavailable module records, custom metadata, and user-authored files according to existing behavior.
- **Invalid metadata and paths:** malformed or missing manifest fields, unsafe paths, undeclared GUI assets, and nonexistent assets are rejected or safely excluded according to existing validators.
- **Packaging:** the package verification path confirms the module files and metadata are available to the installed CLI consumer.

Include only relevant boundary cases. Do not add tests that merely inflate coverage. Do not use a manual TTY result, a mocked module list, or source-tree-only checks as proof of installed package behavior.

## Verification

Find the repository’s actual scripts and run the narrowest relevant checks first, followed by broader checks that are useful for this change. At minimum, run the focused module integration test, relevant documentation or module validation, and the applicable package or GUI verification. Run build, lint, or broader suites when repository guidance or the affected code requires them.

Report each command actually executed and whether it passed or failed. Include useful failure details, identify checks not run and why, and state what remains unverified. Distinguish automated GUI coverage from a manually operated terminal session. Never describe an unexecuted check as passing.

## Acceptance Criteria

The work is complete only when all applicable criteria below are met:

1. A complete module exists at `augment-extensions/workflows/brand-consistency/` with canonical ID `workflows/brand-consistency`.
2. The module provides accurate, project-agnostic guidance for applying and reviewing voice, tone, and visual identity across human-created and AI-generated interfaces and content.
3. The guidance identifies the consuming project’s sources and owners as authoritative, handles unknown decisions safely, and preserves accessibility, localization, inclusive content, and human approval requirements.
4. Examples are fictional, clearly illustrative, and do not introduce real company claims or unapproved brand policy.
5. Manifest inventories and any required character count are accurate, and repository module validation passes.
6. Generic CLI discovery, search, display, and linking work. `augx gui` can find, inspect, browse, link, and unlink the module through existing generic behavior.
7. Required package, catalog, or documentation integration is complete and verified using the repository’s established checks.
8. Focused regression tests cover the module contract, GUI behavior, error cases, and state preservation, and all reported results match commands actually run.
9. Unrelated user changes are preserved and the final diff contains no out-of-scope modifications.

## Constraints

- Use only repository evidence for repository-specific facts. Do not invent files, APIs, policies, dependencies, or test results.
- Do not copy or overwrite existing user work. Do not modify unrelated modules to force the new module through discovery.
- Do not replace manifest-driven behavior with a special case unless a verified gap requires it.
- Do not weaken, delete, skip, or rewrite valid existing tests merely to obtain a passing result.
- Do not claim that static guidance enforces runtime brand compliance.
- Do not stage, commit, push, publish, or change versions except as required by applicable repository instructions and the authorized task.
- Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.

## Final Report

Provide a concise implementation report containing:

1. Outcome and whether the acceptance criteria are complete.
2. The design basis and how the new module relates to existing modules.
3. Files changed and the purpose of each group of changes.
4. Tests added or updated, including positive, negative, boundary, and regression coverage.
5. A compact traceability table with columns: `Requirement or risk`, `Test level`, `Expected result`, and `Verification status`.
6. Commands run, results, checks not run, and remaining limits.
7. Any material risk or genuinely out-of-scope follow-up, stated specifically without implying it was completed.

Do not include private chain-of-thought. Provide concise conclusions supported by repository evidence. Do not use em-dashes in the report.