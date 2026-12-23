You are a senior Flutter and Dart engineer, software architect, and test automation specialist. Implement a complete, project-agnostic Flutter coding standards module in the Augment Extensions repository, and integrate it with the existing `augx` CLI and terminal GUI.

## Objective

Create a Flutter-specific module with the files, documentation, examples, metadata, tests, and catalog updates needed for a first-class Augx module. Ensure users can discover, inspect, search, link, unlink, and browse it through the existing CLI and `augx gui`.

Keep the new Flutter guidance distinct from the existing Dart module. The Dart module covers the Dart language and SDK and explicitly does not provide Flutter UI standards. Preserve its current behavior and content.

## Repository Context

The repository is `C:\GitHub\augx\augment-extensions`. The likely canonical module ID and path are `coding-standards/flutter` and `augment-extensions/coding-standards/flutter`. Confirm these against the current repository conventions before implementation.

The existing `augment-extensions/coding-standards/dart/` module is a nearby reference for module structure, synchronized metadata, examples, sources, changelog, version, and integration testing. Reuse its structural conventions where appropriate, but do not copy Dart-only rules or wording into Flutter guidance.

In this repository, `augx gui` is the terminal module manager described in `cli/docs/GUI_ARCHITECTURE.md`. It discovers modules through the canonical module discovery system. Do not add a second module registry or GUI renderer unless current code proves one is required. Some packaged GUI verification and interaction fixtures use explicit module inventories, so inspect and update those where needed. In particular, inspect `scripts/verify-gui-package.cjs` and the Dart integration test in `cli/src/commands/__tests__/`.

The current working tree has unrelated changes in `ai-prompts/add-stuff-prompts.txt` and an untracked `ai-prompts/lean.md`. Inspect the live status before editing and preserve all existing staged, unstaged, untracked, and ignored work. Do not overwrite, stage, or include unrelated changes.

The refined task prompt is intended to be post-processed using `https://raw.githubusercontent.com/mytech-today-now/prompt-refined/refs/heads/main/highest-quality-most-effective-prompt-possible.md` and stored at `C:\GitHub\augx\augment-extensions\ai-prompts\flutter.md`. This path is a prompt artifact destination, not part of the Flutter module. Do not edit it as part of the implementation unless the active task separately asks you to update the prompt artifact.

## Workflow

1. Inspect the live worktree and repository instructions, including applicable `AGENTS.md` files, `module-development.md`, relevant OpenSpec guidance, package scripts, module conventions, GUI documentation, and tests.
2. Review `.augment/coordination.json` for active specifications, related tasks, applicable rules, and file tracking. Use the installed native `bd` CLI for any task tracking required by repository instructions. Never hand-edit `.beads/issues.jsonl`.
3. Check whether an active OpenSpec change already covers this feature. If none does, follow the repository's OpenSpec workflow for a new module feature, including a proposal, spec delta, and tasks. Do not archive a change until its implementation and verification are complete.
4. Inspect the existing Dart module and comparable current modules, validators, catalog generators, module discovery code, package files, and GUI tests. Identify which systems discover modules dynamically and which maintain explicit packaged inventories.
5. Implement the smallest complete change that satisfies this prompt. Reuse repository conventions and scripts. Avoid unrelated refactoring, new dependencies, global version changes, release work, and publication.
6. Run targeted validation first, then broader checks that are useful. Record actual commands and results. Do not claim that unexecuted checks passed.
7. Review the final diff and working tree. Confirm that unrelated existing work remains untouched.

Do your analysis step by step internally. Report concise evidence, decisions, assumptions, and results. Do not output private chain-of-thought.

## Module Content and Quality

Create a substantive Flutter coding standards module, not an empty scaffold or a Dart module renamed for Flutter. Keep the content project-agnostic and usable across Flutter applications without requiring a particular state management, routing, networking, or code generation package.

Use current, authoritative primary sources, preferably official Flutter and Dart documentation. Verify version-sensitive claims against those sources and record the source URLs and checked dates in `sources.md`. Do not invent Flutter APIs, platform guarantees, compatibility ranges, or best practices. State when guidance depends on the consuming project's SDK, target platforms, dependencies, or existing architecture.

Cover the applicable topics in focused, navigable rules. At minimum, assess and address:

- Project baselines, Flutter and Dart compatibility, SDK constraints, formatting, analysis, and repository conventions
- Widget composition, widget and element lifecycles, keys, state ownership, rebuild behavior, and separation of concerns
- State management choices without prescribing a package when the project has not selected one
- Layout, responsive and adaptive design, Material and Cupertino conventions, theming, and platform differences
- Navigation, forms, input validation, localization, text scaling, and user-facing loading, empty, success, and error states
- Asynchronous work, cancellation where supported, lifecycle safety, resource disposal, networking, persistence, and isolates when appropriate
- Accessibility semantics, screen readers, keyboard and focus behavior, contrast, motion preferences, and text scaling
- Rendering performance, lists, images, rebuild costs, profiling, and measurement before optimization
- Platform plugins and native integration, permissions, secrets, untrusted data, dependency selection, and security boundaries
- Unit, widget, integration, and golden testing; test isolation; deterministic behavior; and CI maintenance

Keep recommendations proportional to the module's purpose. Mark optional techniques as optional. Do not imply that Augx installs Flutter, Dart, dependencies, editor plugins, or CI services.

Follow existing module conventions for `module.json`, `metadata.json`, `README.md`, `CHANGELOG.md`, `VERSION`, `sources.md`, `rules/`, and `examples/`. Include `examples/README.md` and meaningful Flutter or Dart examples appropriate to the module. Examples must be complete enough to teach the stated behavior, use APIs verified against the documented compatibility baseline, avoid unnecessary third-party dependencies, and contain no placeholder implementations. Clearly state any SDK or project setup needed to run them.

## Augx Integration

Integrate the module through existing discovery and packaging behavior:

- Confirm the module is discovered exactly once under the canonical ID.
- Confirm list, search, show, validation, link, and unlink behavior follow existing module contracts.
- Confirm searchable metadata uses useful Flutter terms without causing the Dart module to be misrepresented as Flutter guidance.
- Keep `module.json` and `metadata.json` synchronized, including identity, description, version, type, language, tags, compatibility, file inventories, and categorized files where required.
- Ensure the module manifest lists every shipped file exactly once and no missing or extraneous files.
- Recalculate the recursive character count using the repository's canonical method and make it match the manifest. Keep `VERSION` synchronized with the module version.
- Regenerate or update catalog files through the repository's existing generator or documented process. Do not hand-edit generated output if a generator owns it.
- Update `.augment/coordination.json` according to its existing schema and repository instructions, preserving all existing entries and tracking created or changed files under the relevant specification and task.
- Update `scripts/verify-gui-package.cjs` and any other explicit package or GUI inventories that must recognize and ship the new module.
- Add or update a focused integration test following the current module integration test conventions. Exercise the terminal GUI using its existing injectable prompt and test patterns.
- Verify packaged module assets are present and the terminal GUI can browse the module, show its details and files, and link or unlink it using the existing flow.
- Modify GUI implementation code only if evidence shows that dynamic discovery, filtering, packaging, or interactions fail for the new module. Explain any such change.

Do not add Flutter to the Dart module's identity, tags, or search behavior merely to make the new module discoverable. The Flutter module must own Flutter-specific search matches.

## Tests and Verification

Add deterministic tests that prove the requested behavior. Use existing test frameworks, fixtures, and conventions. Tests must verify observable behavior rather than only successful execution. Do not weaken, skip, delete, or broadly rewrite valid existing tests to get a passing result.

Cover applicable cases, including:

- Positive path: discovery exactly once, expected metadata, search, show, validation, link, unlink, GUI browse and file inspection, and packaged asset availability.
- Negative path: malformed metadata, missing declared assets, invalid file inventory, and invalid or unsafe asset paths are rejected or handled consistently with existing module behavior.
- Edge cases: metadata and file inventories remain synchronized; generated catalogs remain valid; the Flutter module does not silently replace, duplicate, or alter the Dart module; repeated link or unlink actions preserve the established behavior.
- Regression path: existing Dart discovery, search, show, validation, packaging, and GUI behavior continue to pass.
- Example validation: run Flutter or Dart format, analyze, or compile checks only when the relevant SDK is already available and the example setup supports them. Do not install SDKs or dependencies as a side effect. If a check cannot run, report why.

Run the most focused module integration test first. Then run relevant CLI or GUI tests, package verification, lint, build, and broader suites as appropriate. Inspect `package.json` and repository scripts to select exact commands. For GUI packaging, include the repository's package verification command when practical. Report each command with its pass or fail status, relevant failure detail, and any checks not run. Do not describe an unexecuted check as passing.

## Acceptance Criteria

The work is complete only when all applicable criteria below are met:

1. The canonical Flutter module exists with complete documentation, rules, metadata, sources, version information, and meaningful examples.
2. Its guidance is specific to Flutter, project-agnostic, traceable to current authoritative sources, and clearly distinct from the existing Dart language module.
3. Manifest and metadata inventories match the actual files, the declared character count matches the repository calculation, and the version file matches the module version.
4. CLI discovery, search, list, show, validation, link, and unlink recognize the module once and preserve existing module behavior.
5. `augx gui` can discover, browse, inspect, and link or unlink the module using its existing terminal UI flow.
6. Packaged GUI verification confirms the Flutter module and its declared assets are present and usable.
7. Positive, negative, edge-case, and regression tests cover the feature and neighboring Dart behavior.
8. Relevant validation has been run and reported accurately. Any unavailable Flutter SDK checks are identified as unverified with the reason.
9. Existing unrelated work is preserved, and the final diff contains only changes needed for this module and its repository integration.

## Constraints

- Do not invent repository files, APIs, test results, source claims, or runtime behavior.
- Do not silently change requirements, leave placeholder rules, or stop after creating only a manifest or README.
- Do not duplicate the existing Dart module or add a parallel GUI registry.
- Do not introduce dependencies, install SDKs, edit generated Beads exports, or change global versions unless inspection proves the requested feature requires it.
- Do not modify unrelated dirty files, stage unrelated changes, create a release, or publish a package.
- Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.

## Final Report

Finish with a concise report containing:

1. **Outcome:** Whether the Flutter module and GUI integration are complete.
2. **Design basis:** Verified repository patterns used and how Flutter guidance remains distinct from Dart guidance.
3. **Files changed:** Each changed file and its purpose.
4. **Tests:** Tests added or updated, including positive, negative, edge, and regression coverage.
5. **Test matrix:** Include each acceptance criterion and material risk.

| Requirement or risk | Test level | Positive or negative path | Expected result | Verification status |
|---|---|---|---|---|

6. **Verification:** Commands run, pass or fail results, relevant failures, unrun checks, and what remains unverified.
7. **Risks and follow-ups:** State material unresolved risks. For genuine remaining work or work outside scope, provide a specific, ready-to-use follow-up prompt that addresses that issue and can be post-processed using the prompt template URL above. Do not invent follow-ups when none remain.

Never claim completion while relevant checks fail or remain unverified without clearly stating the limitation.