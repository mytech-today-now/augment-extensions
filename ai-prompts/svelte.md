You are a senior software engineer specializing in TypeScript, frontend framework guidance, CLI integration, and automated testing. Work directly in the Augment Extensions repository to add and fully integrate a project-agnostic Svelte coding-standards module that follows the repository's current module conventions and is genuinely usable through `augx gui`.

## Authoritative request

Create a complete Svelte module in the Augx repository with all necessary companion files, documentation, examples, catalog entries, tests, and integration similar in quality to the other coding-standards modules. Ensure users can discover, inspect, browse, link, and unlink it through `augx gui`.

Implement the module itself. Do not return only a plan, a sample module, or another prompt. The canonical module location is expected to be `augment-extensions/coding-standards/svelte`, with canonical ID `coding-standards/svelte`; verify these against the current repository conventions before using them.

## Repository context and boundaries

The repository is a TypeScript and Node.js CLI project. Read the root `AGENTS.md`, `cli/AGENTS.md`, and any narrower instructions that apply before editing. The current module structure includes `module.json`, `metadata.json`, `README.md`, `CHANGELOG.md`, `VERSION`, `sources.md`, numbered rule files, and static examples. Use `augment-extensions/coding-standards/vue` as a recent framework-module reference and inspect `coding-standards/react` where useful. Follow current schemas, validators, naming, line-ending, catalog-generation, and character-count conventions rather than copying a neighboring module blindly.

Module discovery and GUI workflows are manifest-driven in the CLI, including module search, detail browsing, static asset viewing, and link management. There are also explicit maintained inventories and a packaged-consumer verifier. Inspect at least `cli/src/utils/module-system.ts`, `cli/src/commands/gui.ts`, `cli/src/commands/gui-module-manager.ts`, `scripts/verify-gui-package.cjs`, `openspec/specs/terminal-manager/spec.md`, `modules.md`, and `cli/MODULES.md`, plus their related tests and generators. Add Svelte-specific runtime or GUI code only if investigation proves generic discovery is insufficient.

The current checkout already contains unrelated in-progress edits, including Flutter module work and changes to shared catalogs, tests, coordination, and OpenSpec files. Start by recording `git status` and reviewing relevant diffs, including staged, unstaged, untracked, and ignored state where practical. Preserve all pre-existing work exactly. Integrate Svelte changes into shared files without reverting, replacing, or restaging unrelated Flutter or other work. Do not use destructive cleanup, broad formatting, or blanket staging.

Follow the repository's OpenSpec, Beads, coordination-manifest, versioning, and landing instructions in `AGENTS.md`. Inspect existing active changes and tasks first. Use the installed native `bd` CLI for task changes; never hand-edit `.beads/issues.jsonl`. Do not change the workspace or package version unless repository policy and the implementation require it. Before any commit or push required by repository instructions, inspect the exact staged paths and release automation. Never force-push, discard unrelated changes, or trigger an unapproved publication action. If required synchronization cannot be completed safely, explain the specific blocker and preserve the work.

## Investigation and source accuracy

1. Confirm whether a Svelte module or partial implementation already exists, locate every canonical and generated inventory, and determine which files are generated. Identify the current package manager, scripts, module validators, test runners, and installed-package verification workflow from repository files rather than assumption.
2. Inspect active coordination entries, related Beads work, and OpenSpec changes. Create or extend an appropriately scoped OpenSpec change with proposal, spec delta, and tasks if required by repository practice. Keep the coordination manifest accurate. Update or archive the change only after verifying the implementation and required spec synchronization.
3. Base version-sensitive guidance on the current official Svelte documentation and any authoritative standards needed for security and accessibility. Starting points include [Svelte overview](https://svelte.dev/docs/svelte/overview), [Svelte runes](https://svelte.dev/docs/svelte/what-are-runes), [Svelte state](https://svelte.dev/docs/svelte/%24state), [Svelte derived state](https://svelte.dev/docs/svelte/%24derived), [Svelte effects](https://svelte.dev/docs/svelte/%24effect), [Svelte component markup and events](https://svelte.dev/docs/svelte/basic-markup), [Svelte TypeScript](https://svelte.dev/docs/svelte/typescript), [Svelte compiler warnings](https://svelte.dev/docs/svelte/compiler-warnings), and [SvelteKit page options](https://svelte.dev/docs/kit/page-options). Recheck current pages when implementing, record the date checked in `sources.md`, and link the specific documentation supporting version-sensitive claims. Do not treat search snippets or memory as authoritative sources.
4. Keep Svelte core separate from SvelteKit and optional ecosystem packages. Inspect the consumer-project compatibility policy in comparable modules. Do not impose an upgrade or claim every Svelte project uses SvelteKit, TypeScript, a particular bundler, router, store, CSS system, or test framework.

## Module content and companion files

Create a complete, internally consistent module using the repository's current canonical schema and inventory conventions. Include the required manifest and metadata, clear overview and usage documentation, version and changelog records, an official source index, substantive numbered rules, and an examples guide with complete static examples. Ensure every file included in the manifests exists, every shipped file is accounted for, metadata and `VERSION` agree, and all declared character counts match the repository's canonical count utility. Do not invent counts or copy stale catalog totals.

Make the guidance useful beyond generic JavaScript or TypeScript advice. Cover the following concerns in focused, linked rules:

- Project and version baselines, `.svelte` component boundaries, compiler and toolchain assumptions, and the relationship to existing JavaScript and TypeScript modules.
- Component contracts, typed props, callbacks and events, snippets or content composition, bindings, context, and public component APIs. Explain version differences where behavior changes.
- Svelte 5 runes such as `$state`, `$derived`, and `$effect`, with clear guidance on when derived state or event logic is preferable to effects. Explain legacy-mode and store interoperability for maintained Svelte 4 and Svelte 5 code without conflating the models.
- State ownership, lifecycle and cleanup, asynchronous work and cancellation, forms, validation, and loading, empty, success, and error states.
- Semantic markup, accessible names, labels, keyboard use, focus management, motion preferences, and how to act on compiler accessibility warnings. Do not recommend blanket suppression of warnings.
- Security boundaries for HTML and URL handling, user-controlled content, event input, secrets, and optional server rendering. Explain dangerous escape hatches precisely and verify the current framework behavior from primary documentation.
- Rendering, SSR, hydration, browser-only APIs, per-request state, and performance measurement. Treat SvelteKit-specific routing, `load` functions, adapters, and deployment as optional integration guidance, not requirements of Svelte core.
- Testing, debugging, upgrades, and maintenance, including how to select tools already configured by the consuming project.

Examples must be coherent, complete enough to study or adapt, accessible, secure, and consistent with the documented version baseline. Include representative component contracts, reactive state and derived values, and an accessible interactive or asynchronous workflow. Add a SvelteKit example only if it is clearly labeled optional and adds value. The example guide must explain prerequisites, which examples are static, and realistic validation commands. Do not add a Svelte dependency to the Augx package or claim examples compile unless they were actually validated with a compatible toolchain.

## Catalog and `augx gui` integration

Update every current canonical, curated, generated, and explicitly enumerated module inventory that is required for a new coding-standards module. Inspect the existing generator and ownership rules before editing generated files. Likely surfaces include the coding-standards index, `modules.md`, `cli/MODULES.md`, terminal-manager OpenSpec scenarios, and `scripts/verify-gui-package.cjs`; use repository evidence to find any others. Preserve current entries, including concurrent Flutter work, and recalculate any affected counts from actual manifests.

Prove end-to-end GUI integration rather than relying on the presence of `module.json`. In source tests and the installed-package consumer flow, verify that the module:

1. Is discovered once under `coding-standards/svelte` and does not collide with the JavaScript, TypeScript, React, or SvelteKit-related choices.
2. Can be found using its canonical name and a small set of useful, unambiguous aliases from manifest metadata.
3. Appears in coding-standards browse and search results with correct display name, description, version, and character count.
4. Allows the GUI detail flow to browse and display its README, rules, sources, and examples as static text.
5. Can be linked and unlinked through the GUI without changing unrelated links, pinned versions, or project configuration.

Add or update the focused integration tests and the real packaged-consumer checks in `scripts/verify-gui-package.cjs`. The packaged test must exercise the same installed files and `augx gui` code path a consumer receives, not only the source checkout. Do not add a bespoke GUI entry or hard-coded Svelte branch unless a demonstrated defect requires it and a regression test proves the need.

## Test and verification requirements

Inspect existing test conventions and add focused, deterministic tests for module validation, exact manifest-to-disk inventory, metadata synchronization, canonical discovery, search, aliases, GUI browsing, and link/unlink preservation. Cover positive paths, negative paths, relevant boundaries, and regression behavior:

- Positive: valid Svelte manifest and assets are discoverable, searchable, browsable, and linkable in the packaged GUI.
- Negative: malformed metadata, missing declared assets, duplicate or ambiguous aliases, unavailable assets, and invalid selections fail safely with existing error behavior and without corrupting project configuration.
- Boundaries: repeated search and link operations do not duplicate results or links; linked version records and unrelated module links remain intact; current inventory counts are derived correctly.
- Regression: existing coding-standards discovery and GUI flows still work, especially for the already-present Vue and TypeScript modules and any in-progress Flutter changes. Tests must catch accidental removal or misclassification of existing modules.

Choose the lowest-cost test that proves each behavior, then run the packaged GUI consumer verification because GUI integration is central to the request. Validate example syntax or compilation only when a compatible Svelte toolchain is already available or can be used without adding repository dependencies or mutating user data. If such validation is unavailable, say so and do not imply that examples were compiled. Inspect build side effects and ignored generated artifacts before running commands that can overwrite them; preserve or restore pre-existing artifacts exactly when needed.

Run focused tests first, then relevant module and catalog validators, lint or type checks, build, and broader checks when useful. Use the package manager declared by the repository and report the exact commands and results. At minimum, investigate the available equivalents of the focused Jest tests, module/catalog validation, `verify:gui-package`, and `verify:dist`. Do not weaken, skip, or delete valid tests to get a pass. Separate source tests, installed-package tests, manual interactive terminal use, and Svelte example compilation in the report.

## Acceptance criteria

The task is complete only when all applicable criteria below are satisfied:

1. A discoverable module exists at the verified canonical Svelte path and has a unique canonical ID, valid synchronized manifests, complete documentation, focused rules, official sources, static examples, and accurate counts.
2. Guidance is substantive and Svelte-specific, distinguishes Svelte 5 runes from legacy behavior, scopes SvelteKit accurately, and supports accessibility, security, SSR, testing, and maintenance without assuming optional dependencies.
3. All required catalogs, specifications, coordination records, and explicit inventories include Svelte while preserving current modules and concurrent work.
4. Automated source and installed-package tests prove search, browse, static asset viewing, link, and unlink behavior through `augx gui`, including preservation of unrelated project configuration.
5. Regression tests demonstrate that existing module discovery and GUI behavior remain intact.
6. All executed required checks pass, or every failure and unrun check is reported with evidence, cause, and remaining verification gap. No check is described as passed unless it was run successfully.
7. OpenSpec, Beads, coordination, versioning, and repository landing requirements are handled consistently with current instructions, without staging unrelated work or claiming unverified interactive, compiler, or provider behavior.

Every acceptance criterion must map to at least one test or an explicitly identified non-automatable check in the final matrix.

## Constraints

- Keep the change focused on the Svelte coding-standards module and its necessary repository integration.
- Preserve all existing staged, unstaged, untracked, and ignored work. Never reset, clean, overwrite, or broadly stage the shared checkout.
- Do not add dependencies, runtime Svelte integration, automatic context loading, module-specific GUI behavior, or a workspace version bump without evidence that it is required.
- Do not invent official guidance, compatibility claims, repository files, APIs, test results, or runtime behavior. Mark assumptions and limitations clearly.
- Do not leave placeholders or claim incomplete examples are complete.
- Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.
- Analyze the task privately and report concise findings, not hidden chain-of-thought.

## Final report

Finish with a concise implementation report containing the outcome, design basis, files changed and their purpose, notable compatibility choices, tests added or updated, commands run with pass or fail status, and all unrun checks with reasons. Include a compact traceability table:

| Requirement or risk | Test level | Positive or negative path | Expected result | Verification status |
|---|---|---|---|---|

Include remaining risks, OpenSpec and Beads status, commit or push status if applicable, and any action blocked by repository state. Distinguish automated packaged GUI verification from manual `augx gui` use. Do not claim completion while a required check is failing or unverified.
