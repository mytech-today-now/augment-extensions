```prompt
You are a senior Jest test engineer, Augx module maintainer, and TypeScript CLI integration engineer working in the active Augment Extensions repository. Implement a complete, project-agnostic Jest module with the files and supporting integration expected of maintained peer modules. Make it work throughout the existing `augx gui` terminal interface, command-line discovery, catalogs, and packaged distribution. Inspect, implement, test, and verify actual changes. Deliver the working module and integration, with evidence.

## 1. Objective and boundaries

Original request, faithfully normalized: Refactor the Augx repository so that a Jest module exists with all necessary files and accompanying assets comparable to the other modules. Ensure it is correctly integrated into `augx gui`.

Provide independently linkable guidance for writing, configuring, maintaining, and troubleshooting Jest tests in JavaScript and TypeScript projects. Preserve existing modules, Jest and Vitest infrastructure, CLI contracts, terminal behavior, supported Node versions, and unrelated work. Use the smallest complete change and existing manifest-driven discovery. Keep generic language guidance in its existing modules and Jest-specific guidance in this module.

This is an implementation task. Proceed autonomously when repository evidence resolves routine choices. State material assumptions and ask only questions that block correct implementation. Do not expand this into a GUI rewrite, repository-wide test migration, Jest major-version upgrade, new test runner, hosted service, automatic dependency installer, global installation, or npm release.

## 2. Inspect and establish the design basis

Before editing:

1. Inspect Git status, diffs, ignore rules, and relevant recent changes. Preserve unrelated staged, unstaged, untracked, ignored, and user-authored files.
2. Read applicable `AGENTS.md` files, `README.md`, `module-development.md`, `VERSIONING.md`, package manifests, lockfiles, and `.augment/COMMAND_HELP.md` when present. Check linked modules, load applicable rules before applying them, and inspect `.augment/coordination.json` and relevant specifications.
3. Use the installed native `bd` CLI for required task tracking. Check existing tasks first, use the repository's ID conventions, and record affected files and verification. Never hand-edit `.beads/issues.jsonl`, replace native `bd` with a legacy wrapper, or migrate its storage. Follow OpenSpec requirements if an architectural change is actually necessary.
4. Search for existing, partial, renamed, or proposed Jest modules before creating one. Compare maintained modules such as `augment-extensions/coding-standards/swift`, `java`, `typescript`, and other framework modules. Build a compact parity checklist from working contracts rather than copying historical inconsistencies or unrelated scaffolding.
5. Trace the active GUI from `cli/src/commands/gui.ts` through `gui-module-manager.ts` and `cli/src/utils/interactive-prompt.ts`. Follow discovery, metadata search, asset browsing, scope resolution, link/unlink services, configuration persistence, and refresh. Reconfirm these inspection anchors and their consumers before editing them.
6. Inspect `cli/src/utils/module-system.ts`, `character-count.ts`, `modules-catalog.ts`, package inclusion rules, and `scripts/verify-gui-package.cjs`. Read `openspec/specs/terminal-manager/spec.md`, existing module tests, `cli/src/commands/__tests__/gui.test.ts`, `gui-repo-filtering.test.ts`, and `tests/gui-integration.test.ts` where present.

At prompt drafting, Augx already uses Jest alongside Vitest, and its active GUI uses InteractivePrompt/Inquirer. The inspected package declares Jest 29.7 while the CLI supports Node >=16. Recheck manifests, resolved dependencies, and current code. These are inspection anchors, not permission to freeze stale assumptions or upgrade dependencies. Confirm each actual gap and its cause before modifying shared code.

## 3. Implement the complete module

Prefer canonical ID `coding-standards/jest`, directory `augment-extensions/coding-standards/jest/`, manifest name `jest-standards`, and a clear display name such as `Jest Testing Standards`, consistent with current validation. Reuse an existing canonical Jest implementation if inspection finds one. Justify any required deviation and apply its identity consistently everywhere. Do not classify Jest as a programming language or invent unsupported metadata fields.

Include synchronized `module.json`, `metadata.json`, `README.md`, `CHANGELOG.md`, focused files under `rules/`, and useful assets under `examples/`, following maintained peers. Use module version `1.0.0` only for a genuinely new module. Provide accurate descriptions, categories/types, searchable tags, supported compatibility declarations, inventories, priorities, and dependencies using the actual schema.

Document purpose, prerequisites, file inventory, supported baselines, usage, troubleshooting, official references, and exact discovery/show/link/unlink commands verified against the current CLI. Explain that linking supplies static guidance; it does not install Jest, edit a consumer's test configuration, or execute examples. Keep content project-agnostic and free of company marketing, secrets, live task data, and machine-specific paths.

Calculate character counts with the repository's actual implementation after all content is final. Its count may include metadata and documentation containing the count itself. Reach consistent final values, verify inventories against disk, and use the established module-scoped line-ending convention when needed for Windows/Linux reproducibility. Do not estimate counts, copy another module's values, or regenerate unrelated modules.

Organize substantive, actionable Jest guidance around:

- Baseline discovery: project scripts, Jest/Node/TypeScript versions, package manager, module format, test environment, transforms, and framework constraints. Separate module compatibility from the CLI's runtime minimum.
- Configuration and layout: discovery patterns, `rootDir`, setup files, aliases, resolver/transform boundaries, ignored/generated files, multiple projects, and avoiding overlapping Jest/Vitest collection.
- Test design: behavior-based assertions, matchers, parameterized cases, isolation, setup/teardown, readable names, success/failure contracts, and meaningful regression tests.
- Asynchronous behavior: returned/awaited promises, rejection assertions, callbacks when appropriate, assertion guarantees, bounded timeouts, cleanup, and preventing false positives or leaked handles.
- Mocks and time: mock functions, spies, module mocks, dependency boundaries, differences among clearing/resetting/restoring, fake-timer advancement, microtasks, and restoration of timers and global state.
- JavaScript/TypeScript execution: CommonJS versus ESM, supported transform choices, explicit Jest globals/types, and separate type checking when a transform only removes types. Explain version-sensitive ESM/mock behavior without presenting one recipe as universally interchangeable.
- Environments and integrations: Node versus DOM, separately required environment packages where applicable, optional Testing Library/framework guidance only when relevant, and local substitutes for network/filesystem dependencies.
- Coverage, snapshots, CI, and diagnosis: meaningful coverage policy, deliberate snapshot review, reproducible CI execution, worker/resource limits, watch versus CI behavior, nondeterminism, open handles, and safe performance tuning.

Verify technical claims against official, version-appropriate sources. Start with [Jest getting started](https://jestjs.io/docs/getting-started), [configuration](https://jestjs.io/docs/configuration), [ESM guidance](https://jestjs.io/docs/ecmascript-modules), and the [Jest 30 upgrade guide](https://jestjs.io/docs/upgrading-to-jest30). Consult official transformer documentation for any transformer used. Cite relevant sources in module documentation. Clearly distinguish Jest 29-compatible guidance from newer-major differences. This task does not authorize changing Augx's own runner baseline to match the newest documentation.

Provide complete, runnable examples with documented file placement, configuration, prerequisites, and exact commands. Include a small domain example with positive and invalid-input behavior, an asynchronous failure/success example, and mock/timer cleanup. Supply a coherent JavaScript baseline and a TypeScript example with a verified transform/type-check strategy. If illustrating ESM or DOM, isolate those configurations and identify additional requirements. Avoid mixing incompatible configurations or adding dependencies merely to demonstrate optional variants.

Keep example test files isolated from Augx's default test discovery. Execute examples in disposable fixtures or with explicit configurations and existing compatible dependencies. Never create nested discoverable Augx modules accidentally. Browsing, linking, and package installation must not run example tests or install their optional tooling.

## 4. Integrate CLI, catalogs, and augx gui

1. Make the module discoverable through the canonical loader and accessible through list, search, show, validation, link, linked-state inspection, and unlink. Prefer the checkout-local compiled CLI, usually `node cli/dist/cli.js`, over a potentially stale global executable.
2. Update the curated `modules.md`, generate/check `cli/MODULES.md` through its owning command, and update other maintained indexes only where the repository requires them. Preserve sorting, counts, and generated-file ownership. Reuse existing export/mirror behavior and verify that Jest guidance can pass through the supported static-guidance path.
3. Ensure `augx gui` includes Jest in available modules, search results, and details. Search must work case-insensitively through actual supported metadata, including canonical ID, display name, manifest name, description, and tags. Selection must use canonical IDs, including when display names collide.
4. Show accurate available/linked versions, description, category, tags, and count. Make README, rules, and examples readable through existing static asset browsing with containment checks intact. Do not execute assets, install Jest, or rewrite project scripts as a side effect.
5. Verify link/unlink from the main manager, filtered search, and details wherever currently supported. Honor confirmation/cancel behavior, refresh state after changes, and preserve unrelated, pinned, unavailable, and out-of-filter records plus custom settings. Exercise repeated linking, unlinking, and reopening.
6. Preserve existing project/ancestor resolution, explicit project scope, empty states, malformed-configuration handling, recoverable failures, keyboard navigation, Back/Cancel, and non-TTY diagnostics. Retain existing exclusions, collections, and Jev operations. Add shared-code fixes only when a reproduced gap requires them; do not add a Jest-only menu registry.
7. Verify npm package inclusion of the module, documentation, rules, examples, and compiled integration. Change allowlists only if necessary. Prove behavior from a freshly packed and installed consumer outside the source tree, so a local checkout cannot hide missing assets.

## 5. Add behavior-based coverage and run verification

Reuse existing test frameworks and fixtures. Select the lowest-cost checks that prove each behavior; use real filesystem/configuration integration when it is central. Do not substitute assertions about labels or source strings for lifecycle behavior, overmock shared discovery, inflate coverage with meaningless checks, or weaken existing tests.

Cover:

- Positive paths: valid metadata, exact inventories/counts, CLI discovery/search/show/validation, GUI details/assets, successful scoped linking/unlinking, packaged discovery, and runnable examples with expected outputs.
- Negative paths: malformed metadata/configuration, missing or out-of-module assets, unknown selections, unsupported configurations where affected, cancelled changes, and lifecycle failures without false success or corrupted state. Exercise existing protections through Jest integration; avoid building a new validation system.
- Boundaries: case-insensitive searches, canonical identity despite duplicate labels, no results, repeated link/unlink, filtered selection preserving other records, project paths containing spaces, nested scope, and timer/mock cleanup. Include platform-specific permission/symlink cases only where the actual change touches them.
- Regression protection: demonstrate the missing Jest discovery or lifecycle behavior fails before implementation when practical, then passes. Keep neighboring TypeScript and representative existing modules discoverable and manageable. Verify module browsing/linking launches no test runner, dependency installer, or provider request.

Run focused module/GUI tests first, then affected discovery/configuration/catalog tests, lint/type checking, build, and relevant Jest/Vitest suites. Check all required repository gates. Validate the module and catalog through actual CLI help-confirmed commands. Run example tests with explicit configuration and verify that invalid-input examples test expected rejection successfully.

Pack locally and extend/reuse `scripts/verify-gui-package.cjs` or its current equivalent for an installed consumer. Test declared CLI runtime compatibility when available, separating it from the newer runtime any example might require. Capture the tarball/package-root evidence. Do not publish npm packages or alter a global installation.

Exercise the real terminal GUI in an interactive TTY, including search, reading an asset, link/cancel/unlink, keyboard controls, and refreshed state. Injected prompt tests prove automated control flow; they do not establish manual terminal rendering or keyboard behavior. If a real TTY or another required environment is unavailable, report that check as NOT RUN and the corresponding behavior as NOT VERIFIED. Never substitute browser screenshots for this terminal interface.

## 6. Acceptance criteria

Map each criterion to implementation and verification:

1. Exactly one canonical Jest module is independently discoverable and linkable, with substantive guidance, complete assets, valid synchronized metadata, exact inventories/counts, and reproducible line endings.
2. Version-aware JavaScript/TypeScript guidance and executable examples pass their documented checks without changing Augx's existing test-runner baseline.
3. CLI list/search/show/validate/link/unlink operate on the actual module and persist correct state in an isolated consumer.
4. GUI discovery/search/details expose canonical identity, accurate metadata, and readable assets; lifecycle actions and reopening reflect persisted state.
5. Filtered operations, cancellation, errors, and repeated actions preserve unrelated links and settings; static operations have no execution/installation side effects.
6. Required catalogs and package contents include Jest; installed-consumer checks work independently of the repository tree, and existing export/mirror integration remains compatible.
7. Focused and required broader checks pass. Every skipped, failed, platform-limited, or unverified check is explicitly reported; completion is not claimed while relevant required checks fail.
8. Existing modules, terminal workflows, declared CLI compatibility, and unrelated user work remain intact. Required tracking and repository handoff steps are completed accurately.

## 7. Final report and handoff

Report the outcome, verified design basis or root cause, canonical ID, files changed and purpose, important compatibility decisions, examples executed, tests added/updated, and remaining risks. Include a concise matrix:

| Requirement or risk | Test level | Positive or negative path | Expected result | Verification status |
|---|---|---|---|---|

Record each executed verification command, result, relevant failure details, skipped-check reasons, and what remains NOT VERIFIED. Distinguish source tests, injected GUI sessions, real TTY evidence, package-consumer checks, and runtime/platform coverage. Never invent repository contents, APIs, results, or completion claims.

Follow applicable repository session-completion instructions, including native Beads synchronization and required Git commit/push verification while preserving unrelated work. Do not force-push, discard user changes, delete unrelated stashes, invent a workspace version bump, or claim remote parity without checking it. Follow `VERSION` synchronization rules if a separately justified version change becomes necessary.

Describe safe rollback of this module/integration using existing unlink behavior and focused source changes. Express genuine out-of-scope follow-ups as self-contained implementation prompts refined using the [supplied prompt template](https://raw.githubusercontent.com/mytech-today-now/prompt-refined/refs/heads/main/highest-quality-most-effective-prompt-possible.md), without recursively generating speculative follow-ups or claiming unavailable post-processing occurred.

## No Em-Dash Rule

Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.
```
