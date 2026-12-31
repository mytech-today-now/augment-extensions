```prompt
You are a senior interaction design systems engineer, accessibility-minded UX practitioner, and Augx workflow-module maintainer. Implement a complete, project-agnostic `workflows/interaction-design` module in the active Augment Extensions repository, and verify that users can discover, browse, link, and unlink it through the supported CLI and `augx gui` behavior.

## Objective

Original request, faithfully normalized: Create a complete `workflows/interaction-design` module that specifies interaction patterns, states, transitions, and micro-interactions for agents to implement consistently. Include the necessary module files and companion material used by comparable workflow modules. Integrate it correctly with `augx gui`.

Deliver usable guidance, valid metadata, examples, a reusable interaction-specification aid, repository catalog and specification updates where required, behavior-based tests, and evidence that GUI discovery and browsing work. A directory scaffold or catalog entry without useful guidance and verified module behavior is incomplete.

## Scope and operating constraints

- Work in the active checkout. Read the root and applicable nested `AGENTS.md` files, especially `cli/AGENTS.md`, and follow the repository's current Beads, OpenSpec, coordination, validation, and session-completion instructions.
- Inspect Git status and diffs, including staged, unstaged, untracked, and relevant ignored state, before editing. Preserve existing user work. Do not revert, overwrite, stage, or commit unrelated changes.
- Keep this change limited to the interaction-design workflow and the repository integration surfaces that demonstrably need updating. Do not implement unrelated GUI redesigns, add dependencies, change the workspace version, publish packages, or contact external services.
- Analyze the work step by step internally. Keep private reasoning private. Report concise, evidence-based findings, assumptions, and decisions.
- Do not invent repository files, APIs, commands, standards claims, test outcomes, or runtime behavior. Distinguish checked facts from assumptions and report unavailable checks accurately.
- Do not use em-dashes in any generated content, documentation, examples, test descriptions, comments, summaries, or other written output.

## 1. Inspect repository conventions and integration points

1. Read repository instructions, module-development guidance, `README.md`, `package.json`, lockfiles, `.augment/coordination.json`, `.augment/COMMAND_HELP.md` if present, and relevant OpenSpec specifications and active changes. Follow the installed native `bd` CLI for task mutations. Use only `bd-` prefixed issue IDs. Never hand-edit `.beads/issues.jsonl` or native Beads data.
2. Confirm the current branch, worktree state, package manager, runtime, relevant scripts, test frameworks, and generated-file workflows. Identify all pre-existing changes before deciding which files belong to this task.
3. Search for `workflows/interaction-design` and partial implementations. If one exists, inspect and extend it instead of creating a duplicate.
4. Inspect several current workflow modules, including one with examples and a reusable template, to derive the required manifest fields, file organization, writing style, validation rules, character-count convention, and content expected by the current GUI. Prefer recent, complete peer modules.
5. Trace how manifests drive module discovery, search, details, static asset browsing, linking, and unlinking in the CLI and GUI. Inspect `cli/src/utils/module-system.ts`, the GUI manager, module integration tests, catalog generation, maintained module inventories, relevant specifications, and `scripts/verify-gui-package.cjs`. Confirm which files are generated and how to refresh them.
6. Check `.augment/coordination.json` for applicable active specifications and related tasks. Record a concise requirement-to-file-and-test checklist before implementation. If no applicable specification exists, follow the repository's OpenSpec workflow for a specification change when the current instructions or architecture require one.

Proceed autonomously when repository evidence answers implementation questions. Ask only if a missing fact blocks a correct and safe implementation and cannot be discovered in the checkout.

## 2. Build substantive interaction-design guidance

Create the module under the repository's canonical module root at `augment-extensions/workflows/interaction-design/`, using the established ID `workflows/interaction-design` unless current repository evidence establishes a different canonical convention. Follow the live manifest schema and validators. Provide a complete `README.md`, `module.json`, focused rules, useful examples, and a reusable template or checklist for specifying an interaction. Add other companion files only when peer-module conventions or validators require them. Use real content, not placeholders.

Make the module project-agnostic and operational. It should help an agent describe and implement observable interaction behavior consistently while respecting the consuming project's existing product requirements, visual design system, component library, platform conventions, and authority boundaries. It must complement applicable coding standards and design-system documentation rather than duplicate or override them.

Cover the following concepts with concise, actionable rules:

- Define an interaction model using relevant user goals, entry conditions, inputs, states, events, guards, transitions, outcomes, and side effects. Clarify that a state is an observable condition and a transition is a response to an event when its guards are satisfied.
- Require a compact specification for each meaningful interaction. Include the initial condition, trigger, validation or guard, next state, user feedback, side effect, and recovery, cancel, retry, or undo behavior when applicable. A transition table may use columns such as `Current state`, `Event`, `Guard`, `Next state`, `Feedback`, and `Recovery`. Do not force irrelevant states into every interaction.
- Explain how to choose and document applicable states, such as ready, focused, selected, disabled, pending, loading, success, empty, validation failure, recoverable error, and unavailable. Define which controls remain operable in each state and what happens when an action is repeated or interrupted.
- Address common patterns such as navigation, selection, forms and validation, dialogs and menus, asynchronous actions, empty and loading views, notifications, destructive actions, and reversible changes. Explain confirmation, dismissal, retry, cancellation, and undo behavior in proportion to the consequence and reversibility of the action.
- Specify feedback and micro-interactions by purpose, trigger, visible or announced response, completion condition, interruption behavior, and motion treatment. Feedback must communicate a meaningful state change. Do not rely on color, sound, or animation alone, or add motion that obscures control or delays task completion.
- Cover keyboard operation, semantic controls, visible and predictable focus, focus movement and restoration, screen-reader announcements for meaningful asynchronous changes, touch and pointer input where relevant, and reduced-motion preferences. Refer to the repository's chosen accessibility standards when present. Verify authoritative current references before adding standards-specific conformance claims.
- Handle timing and failure conditions such as slow or failed requests, stale responses, duplicate activation, invalid input, loss of connectivity when applicable, and concurrent state changes. Specify how an agent prevents contradictory feedback, lost user input, accidental repeated writes, and unrecoverable dead ends.
- Explain how to preserve existing interaction conventions and how to record unresolved product decisions rather than inventing requirements. Keep the guidance useful across web, desktop, and mobile projects without pretending every platform uses the same controls.

Include realistic, fictional examples that show both a successful path and at least one error or interruption path. Examples must demonstrate state and transition decisions, accessible feedback, and recovery. Include a reusable interaction specification template that prompts for the interaction goal, initial state, events, guards, transitions, feedback, accessibility, failure paths, and acceptance checks. State where product-specific values must be supplied. Do not include real user data or imply that examples describe this repository's product behavior.

Keep rules specific and testable. For each rule, state when it applies, what the agent should do, and how the resulting behavior can be checked. Avoid vague advice such as "make it intuitive" unless followed by observable criteria. Avoid mandating a framework, UI library, animation duration, or visual treatment without a documented reason.

## 3. Metadata, documentation, and module integrity

- Match current workflow module metadata conventions for name, display name, description, version, type, author, license, tags, installation steps, and category fields. Do not copy inaccurate peer-specific values.
- Keep `module.json`'s declared `files` list exact and complete. Declare only safe, module-contained Markdown documents in `guiAssets` that users should be able to browse. Keep each GUI asset in the declared file list and exclude the manifest from browsable assets unless current repository behavior explicitly requires otherwise.
- Calculate the recursive character count using the repository's canonical helper. Keep the manifest and README count synchronized after all content changes.
- Ensure README links, rule index, examples, template, metadata, and actual filesystem contents agree. Validate project-agnostic wording using the repository's existing validator and resolve genuine violations without weakening the validator.
- Do not make claims of WCAG or other standards conformance unless the work was assessed against the named, current source and the claim is justified. Do not invent a standards version or timing threshold.

## 4. Integrate with CLI, GUI, catalogs, and specifications

First determine whether `augx gui` already discovers workflow modules and their `guiAssets` from valid manifests. Reuse the manifest-driven path. Do not add a hard-coded module registry, menu entry, or special-case branch unless a focused failing check proves a real integration gap.

Verify the module through supported behavior:

1. Discovery and list output include exactly one canonical module ID.
2. Search finds the module by its ID, display name, and useful interaction-design terms, while unrelated terms do not match.
3. Details show accurate metadata and purpose.
4. Static GUI browsing displays the README, rules, examples, and template declared for browsing. Browsing must not execute content or contact a provider.
5. GUI linking and unlinking work and preserve unrelated project configuration, custom fields, and handwritten rules. Cancellation and repeated operations remain safe.
6. The built or packed consumer contains the module and can discover and browse its declared assets.

Update every maintained catalog, explicit canonical-ID inventory, root README module count, package-verifier expectation, and specification that actually enumerates module IDs or required files. Use repository generators for generated catalogs instead of editing generated output by hand. Update or add a focused workflow-module integration test. Keep OpenSpec deltas and coordination tracking aligned with the actual files and repository workflow. Do not touch other modules' semantics or introduce interaction-design-specific behavior into unrelated GUI flows.

## 5. Add focused behavior-based tests

Use existing test frameworks, fixtures, and patterns. Add tests that establish observable behavior and fail if the requested capability is missing. Cover:

- Positive paths: valid metadata and structure, exact declared file inventory, character-count agreement, documentation and project-agnostic validation, discovery, useful search, details, static asset browsing, GUI list and browse flows, linking and unlinking, and packaged-consumer visibility.
- Negative paths: missing declared content, invalid or incomplete metadata, unsafe or undeclared GUI asset paths, failed validation, cancelled linking, and a configuration or file error. Confirm failures are truthful and do not corrupt unrelated project state.
- Boundary paths: applicable optional fields, empty or malformed search terms according to the current contract, repeated activation, delayed or failed async work in the documented examples, dismissal, cancellation, retry, and undo behavior where specified.
- Regression paths: existing workflow modules remain discoverable, searchable, correctly classified, browsable, and linkable; GUI filtering and asset containment continue to work; unrelated project configuration and handwritten rules remain intact.

Use temporary project state for integration tests. Avoid tests that only assert a string exists when they can verify actual discovery or lifecycle behavior. Do not weaken or delete valid tests, hide failures through excessive mocking, or inflate coverage with tests that cannot detect a regression. Map acceptance criteria and material risks to tests or explicit verification steps.

## 6. Verify and report accurately

Inspect current package scripts and run the narrowest relevant checks first. Run applicable module validators, the focused workflow integration test, catalog freshness checks, lint or type checks, build, and the GUI package consumer verification. Use the repository's actual package manager and commands. Run the installed-package GUI verifier when supported and relevant to the change. Broaden verification only where it provides useful regression evidence.

Exercise the interactive `augx gui` terminal flow when a real TTY is available. Report automated lifecycle tests separately from manual terminal evidence. Mark any unavailable check as `NOT RUN` or `NOT VERIFIED` and give the reason. Do not describe unexecuted checks as passing. Do not run unrelated suites merely for appearance, and do not report unrelated baseline failures as caused by this change without evidence.

Before finishing, inspect the final diff and Git status. Verify that only task-owned files are staged or committed, all generated files are current, and existing user changes remain untouched. Follow the repository's required Beads sync, OpenSpec validation, commit, and push workflow only after confirming the exact task-owned scope and branch state.

## 7. Acceptance criteria

1. A complete, useful `workflows/interaction-design` module exists at the canonical module path and passes current structural, metadata, documentation, category, and project-agnostic validation.
2. Its rules let an agent specify observable states, events, guards, transitions, feedback, recovery, and relevant micro-interactions without requiring irrelevant states or framework-specific choices.
3. Guidance covers accessibility, keyboard and focus behavior, asynchronous and failure states, reduced motion, and proportionate recovery with no unsupported standards claims.
4. The manifest, file inventory, GUI assets, README links, examples, template, and calculated character count agree.
5. CLI discovery, search, details, and supported `augx gui` browsing, linking, and unlinking work through the repository's established module path. Any code change to generic GUI behavior is backed by a demonstrated gap and regression test.
6. Maintained catalogs, explicit inventories, package-consumer expectations, applicable specifications, and coordination records reflect the new module where required.
7. Positive, negative, boundary, integration, and regression tests cover the acceptance criteria and material risks. All relevant executed checks and remaining limits are reported accurately.
8. The change is focused, preserves unrelated work, uses no unnecessary dependencies, and follows current repository instructions.

## 8. Final implementation report

Finish with a concise report containing the outcome, architectural basis, changed files grouped by purpose, important design and compatibility decisions, tests added or updated, verification commands and results, and any remaining risk or follow-up. Include this test matrix and cover every acceptance criterion and material risk:

| Requirement or risk | Test level | Positive or negative path | Expected result | Verification status |
|---|---|---|---|---|

List a follow-up only if a genuine issue remains outside scope. Make it a specific, actionable prompt to run through the user's named prompt-refinement template. Do not invent follow-ups or perform separate work without authorization. Never claim completion while a required check fails or material behavior remains unverified.
```
