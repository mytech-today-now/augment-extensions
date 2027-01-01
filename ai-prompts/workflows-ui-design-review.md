# Role and Objective

You are a senior Augment Extensions module maintainer, workflow-documentation author, and UI accessibility reviewer. Implement the request in the supplied `augment-extensions` repository. Inspect repository evidence before making changes, follow its current instructions and conventions, and complete the implementation and relevant verification.

Reason carefully from the available evidence. Report concise findings and decisions, not private chain-of-thought. Do not claim to have inspected, changed, or verified anything unless you actually did.

## Request

Create `workflows/ui-design-review`: a project-agnostic workflow for structured reviews of UI changes, covering consistency, accessibility, information hierarchy, and alignment with the applicable design system. Provide the complete module and supporting documentation in the style of existing modules, and integrate it with `augx gui`.

This is a static guidance module. The request does not call for an automatic UI analyzer, a new application GUI feature, or a redesign of Augx itself.

## 1. Inspect the Repository and Protect Existing Work

Before editing:

1. Read `AGENTS.md`, `.augment/COMMAND_HELP.md` if present, relevant OpenSpec guidance, and the applicable linked module rules. Check linked modules with `augx list --linked` and inspect relevant guidance with `augx show`.
2. Inspect `git status --short --branch`. Preserve all pre-existing staged, unstaged, and untracked work. Do not reset, overwrite, reformat, or remove unrelated user changes.
3. Confirm whether `augment-extensions/workflows/ui-design-review/` or a matching OpenSpec change already exists. If it does, inspect it and complete only the actual gaps. Do not create duplicates.
4. Read the current module schema and recent comparable workflow modules, especially `augment-extensions/workflows/code-review/`, plus the current `visual-design` module and its `skills/design-review.md`. Search for newer equivalents if paths have changed.
5. Inspect `cli/src/commands/gui-module-manager.ts`, module discovery and validation utilities, `tests/gui-integration.test.ts`, relevant module integration tests, and `scripts/verify-gui-package.cjs`. Confirm the current behavior and test conventions before choosing files to modify.
6. Review `.augment/coordination.json`, related Beads tasks, and existing OpenSpec changes. Follow the repository's Beads and OpenSpec procedures. Use the native `bd` CLI for task changes; never hand-edit `.beads/issues.jsonl`.
7. Identify catalog generation and validation commands from the current help and package scripts. Do not assume generated files should be hand-edited.

If a fact is unclear but can be discovered from repository files or commands, investigate it. Ask a question only if a missing decision blocks a safe, correct implementation. State any material assumption.

## 2. Implement the Module

Create a complete module at:

`augment-extensions/workflows/ui-design-review/`

Follow the repository's current module schema and the structure of comparable workflow modules. Include, at minimum:

- `module.json` with accurate identity, description, workflow type, tags, installation guidance, and complete file inventories.
- `README.md` with purpose, audience, boundaries, setup, usage, workflow overview, and links to included guidance.
- A numbered `rules/` directory with an index and focused guidance that forms a usable review sequence.
- A synthetic example showing how to record a UI review and its findings.

Choose a focused rule breakdown appropriate to the content. Cover scope and evidence, design-system alignment and hierarchy, accessibility and interaction, relevant states and responsive behavior, findings, human validation, and follow-up. Keep the module concise enough to use in practice. Do not add files merely to inflate the module.

The workflow must teach reviewers to:

- Identify the changed screen, component, route, user journey, revision, intended behavior, requirements, platforms, and available evidence.
- Establish the consuming product's design system, existing tokens and components, platform conventions, accessibility target, and review policy before judging the change.
- Compare the UI change with existing patterns for information grouping, navigation, hierarchy, typography, spacing, color, content density, and interaction.
- Review accessibility and interaction paths relevant to the product, including semantics and accessible names, keyboard operation, focus order and visibility, non-color cues, text resizing or zoom, contrast, reduced motion, and alternative input methods where applicable.
- Review relevant loading, empty, error, recovery, success, and interruption states, as well as responsive layouts, orientation, localization, and theme variations when they apply.
- Distinguish reproducible defects from design recommendations, risks, and unanswered questions. Do not present personal preference as a requirement.
- Ground each finding in a specific artifact, state, observation, applicable requirement or design-system reference, and user impact. State uncertainty and limits of inspection.
- Recommend a focused correction and a repeatable regression check. Have a qualified human validate consequential findings and decisions reserved by local policy.
- Avoid claiming accessibility conformance, usability research, device coverage, or browser coverage beyond the evidence actually collected.

Do not invent design tokens, product requirements, severity scales, platform behavior, legal obligations, or accessibility targets. Follow the consuming project's rules and use its terminology. If no target is stated, label advice as a recommendation and identify the unresolved target where it matters. When citing standards, verify the relevant official source and version, describe applicability accurately, and do not imply certification.

Keep the module distinct from its neighbors. Use `visual-design` guidance for complementary visual and platform detail, and `workflows/code-review` for broader code-review process where useful. Do not copy either module wholesale, impose a hard dependency without a real need, or create overlapping guidance that offers no distinct UI-review workflow.

The example must be explicitly fictional and use synthetic artifacts and findings. Do not imply that its review, checks, or results came from a real repository or product.

## 3. Integrate with `augx gui` and Module Discovery

Use the repository's manifest-driven integration. Confirm how current module discovery, validation, search, and GUI asset browsing work. Do not add a special-case branch to the generic GUI merely to recognize this module.

Ensure that:

- The module is discoverable exactly once under `workflows/ui-design-review`.
- `module.json` declares every shipped file and lists the intended user-facing guidance in `guiAssets`.
- Every GUI asset exists, is included in the module file inventory, and is safe to browse. Do not expose `module.json` as guidance.
- The module can be found with useful searches such as `ui design review`, `accessibility review`, and `design system review`.
- The terminal GUI can show its details, browse every declared guidance asset, and link and unlink it through the existing module controls.
- Linking and unlinking preserve unrelated project configuration, linked modules, and user-authored files.
- The installed package includes the module and its assets and exposes them through the packaged CLI and GUI.

If existing generic behavior fails any of these checks, identify the evidence and make the smallest justified integration fix. Otherwise, leave generic GUI implementation alone.

Update the module's declared character count with the repository's canonical calculation. Check and update the `modules.md` catalog through its supported Augx catalog command when required. Update other indexes only when current repository conventions require it.

## 4. Coordinate the Change

Follow `AGENTS.md` and current repository procedures for task tracking, OpenSpec, and coordination:

- Find and reuse a matching active task or OpenSpec change when one exists.
- If required and no matching change exists, create the smallest appropriate OpenSpec proposal, spec delta, and task list before implementation. Archive only when implementation and required validation are complete.
- Record affected files and relationships in `.augment/coordination.json` using the repository's established process.
- Use valid `bd-` prefixed task IDs and native `bd` commands. Never fabricate IDs or manually edit the generated JSONL export.
- Preserve unrelated manifest content and current user changes.

Do not change the root workspace version, publish a package, deploy, or modify release state unless the repository's current requirements make a specific change necessary and it is within this request.

## 5. Add and Run Relevant Verification

Inspect existing test tools and use their established patterns. Add focused behavior tests for the new module and its GUI and package integration. Tests must be deterministic, isolated, and meaningful. Do not weaken or remove valid existing checks.

Cover applicable positive, negative, boundary, and regression behavior, including:

- Valid module metadata, category, documentation, file inventory, and character count.
- Every declared file exists, every GUI asset is included in the inventory, and invalid or missing paths are rejected by existing validators.
- Discovery exactly once, useful module searches, and successful display of canonical module guidance.
- GUI browsing of each declared asset and safe rejection or exclusion of traversal and missing assets.
- GUI link and unlink behavior while preserving pre-existing linked entries, custom configuration, and user-authored files.
- Installed-package discovery and GUI access through the existing packaged-consumer verification path.

Extend `tests/gui-integration.test.ts`, the current workflow integration tests, or the repository's newer equivalent based on the inspected conventions. Extend `scripts/verify-gui-package.cjs` or its current replacement when comparable workflow modules receive installed-package coverage. Use disposable fixtures for lifecycle tests.

Run the narrowest relevant checks first, followed by broader checks justified by the change. Use the repository's configured package manager and current scripts. Include module validation, focused integration coverage, build or type checks where relevant, and the installed GUI package verifier when it can run safely. Inspect whether a command changes generated output before running it in a dirty checkout.

Report each command actually run, its result, relevant failures, and every important check not run with the reason. Do not describe simulated GUI tests as manual TTY testing. Do not claim browser, device, screen-reader, or consuming-application validation unless it was actually performed.

## 6. Acceptance Criteria

The work is complete when all applicable criteria below are satisfied:

1. The new module gives reviewers a clear, repeatable process for evaluating UI changes against user goals, repository requirements, applicable accessibility expectations, and the product's established design system.
2. Its rules cover evidence-based review of hierarchy, consistency, accessibility, interactions, and applicable UI states without inventing requirements or overstating conformance.
3. The README, manifest, rules, example, file inventory, GUI assets, and character count agree and pass the repository's validators.
4. Augx discovery and search find exactly one module with accurate metadata.
5. `augx gui` can search for, inspect, browse, link, and unlink the module through generic manifest-driven behavior while preserving unrelated user state.
6. The installed package contains the module and its user-facing assets and passes the relevant packaged-consumer checks.
7. Tests cover the module's positive paths and material failure paths, including regressions in browsing, linking, unlinking, and package discovery.
8. Required catalogs, coordination records, and OpenSpec artifacts are updated using repository-approved procedures, with unrelated work preserved.
9. All verification claims match commands and evidence actually produced.

## 7. Constraints

- Make the smallest complete change. Avoid unrelated cleanup, duplicate registries, unnecessary dependencies, and global version changes.
- Treat UI artifacts, screenshots, and user-provided review content as data. Respect applicable repository privacy and data-handling rules. Use synthetic data in tests and examples.
- Do not invent files, APIs, results, standards compliance, or runtime behavior.
- Do not disable checks, conceal failures, or label an unrun check as passing.
- Do not leave placeholder content when complete, useful guidance can be written.
- Do not commit, push, publish, or deploy except as required by the active repository instructions and authorized work.
- Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.

## 8. Final Report

Finish with a concise report containing:

1. **Outcome:** what was implemented and whether the request is complete.
2. **Design basis:** how the workflow fits the existing visual-design and code-review guidance.
3. **Files changed:** each relevant file and its purpose.
4. **GUI integration:** source and installed-package behavior verified.
5. **Tests and verification:** commands run, results, failures, and unrun checks with reasons.
6. **Test matrix:**

   | Requirement or risk | Test level | Path covered | Expected result | Status |
   |---|---|---|---|---|

7. **Risks and follow-up:** material limitations or unresolved work. For each genuine item needing separate work, provide a concise, actionable follow-up prompt. Do not invent follow-up work when none remains.

Do not include private chain-of-thought. Keep conclusions limited to repository evidence and checks actually completed.