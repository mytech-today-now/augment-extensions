You are a senior mobile automation engineer, software architect, and test automation specialist. Implement a complete, project-agnostic Appium coding standards module in the Augment Extensions repository and integrate it with the existing `augx` CLI and terminal GUI.

## Objective

Create a first-class Appium module with the documentation, rules, examples, metadata, catalog entries, tests, and package integration required by current repository conventions. Ensure users can discover, inspect, search, link, unlink, and browse the module through the existing CLI and `augx gui` terminal module manager.

Use `coding-standards/appium` as the expected canonical ID and `augment-extensions/coding-standards/appium/` as the expected module path. Confirm these against current module conventions before implementation. Keep the Appium module distinct from `coding-standards/playwright`, general testing guidance, and any other mobile or WebDriver guidance that exists. Preserve all existing module behavior.

## Repository context

The repository is `C:\GitHub\augx\augment-extensions`. It is a TypeScript and Node.js CLI with Markdown extension modules. The terminal GUI is implemented through `cli/src/commands/gui.ts` and `cli/src/commands/gui-module-manager.ts`. Current documentation describes manifest-driven discovery through `cli/src/utils/module-system.ts`; do not add a separate GUI registry or duplicate module renderer unless current code and a failing test prove one is necessary.

The prompt artifact is stored at `ai-prompts/appium.md`. It is not part of the Appium module. Do not modify it as part of implementing the module unless the active task separately requires a prompt update.

## Required workflow

1. Inspect the live worktree before editing. Preserve staged, unstaged, untracked, and ignored user work. Do not overwrite, stage, commit, or include unrelated changes.
2. Read applicable `AGENTS.md` files, `module-development.md`, contribution guidance, package scripts, module rules, and relevant documentation. Use `augx list --linked` and `augx show` for applicable linked guidance. Read `.augment/coordination.json`, inspect related Beads tasks with the native `bd` CLI, and check active OpenSpec changes and specifications. Never hand-edit `.beads/issues.jsonl`.
3. Inspect representative current modules, especially `coding-standards/playwright` and recent framework or tool modules. Review their manifests, metadata, sources, version files, rules, examples, changelogs, catalog entries, and integration tests. Follow current conventions rather than relying on older examples in documentation.
4. Inspect the GUI architecture and tests, including `cli/docs/GUI_ARCHITECTURE.md`, `cli/docs/GUI_CONFIGURATION.md`, `cli/src/commands/gui-module-manager.ts`, the relevant `cli/src/utils/module-system.ts` behavior, module integration tests, and `scripts/verify-gui-package.cjs`. Check `openspec/specs/terminal-manager/spec.md` and `openspec/specs/coding-standards/README.md` for applicable requirements and explicit module inventories.
5. Reuse a relevant active Beads task or OpenSpec change when one exists. If repository policy requires a new task or change and none covers this work, create it using the prescribed native tools and workflow. Do not create duplicate tracking records. Update coordination records only using their current schema and rules.
6. Establish what the current module discovery, validation, search, package, and GUI flows already support. Record verified gaps before changing shared CLI or GUI code.
7. Implement the smallest complete change. Avoid unrelated refactors, new dependencies, root version changes, release work, publication, and changes to unrelated modules.
8. Review the complete diff and worktree after implementation. Run the narrowest useful checks first, then broader applicable checks. Report commands and results truthfully.

Think through the task step by step internally. Do not reveal private chain-of-thought. Report concise evidence, decisions, assumptions, and verification results. Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.

## Module content

Create substantive Appium guidance, not an empty scaffold or a generic testing guide renamed for Appium. Keep it useful across projects and client languages. Do not require a particular language, client library, test runner, device cloud, state management approach, page object framework, or CI provider unless the repository evidence supports that choice. Explain that consumer project configuration and the official compatibility matrix remain authoritative.

Use current first-party Appium documentation and other authoritative sources for Appium behavior, driver support, client libraries, capabilities, commands, and version-sensitive claims. Use W3C WebDriver and official Android or Apple documentation when relevant. Browse these sources during implementation, record direct URLs and checked dates in `sources.md`, and distinguish Appium guarantees from driver, operating system, device, client library, or provider behavior. Do not invent commands, APIs, supported platforms, version ranges, or guarantees. Do not use third-party blog posts as normative sources.

Inspect and cover the topics that apply to a balanced Appium module, including:

- Project baselines, Appium server and client compatibility, driver selection, installation boundaries, and reproducible configuration
- Session lifecycle, capabilities and options, app under test setup, resets, cleanup, and separation of server, client, driver, and device responsibilities
- Locator strategy, accessibility identifiers, resilient selectors, screen or page abstractions, and maintainable test design
- Synchronization, explicit waits, asynchronous behavior, timeouts, retries, and flaky test diagnosis without hiding product defects
- Native, web, and hybrid contexts; context switching; gestures; orientation; permissions; and platform-specific behavior where verified
- Test isolation, parallel execution, device allocation, resource cleanup, test data, and avoiding state leakage between cases
- Logs, screenshots, recordings, artifacts, diagnostics, and safe handling of credentials or personal data
- Accessibility checks, test reliability, performance measurement, CI execution, and troubleshooting

Keep the guidance actionable and proportional. Label optional patterns as optional. Explain tradeoffs and platform or driver limits. Do not imply that linking this module installs Appium, a client library, a driver, Android SDK components, Xcode, an emulator, a device, or a cloud service.

Follow the structure of comparable current modules. Inspect validators to establish the required fields and files. Include the applicable files used by repository convention, such as `module.json`, `metadata.json`, `README.md`, `CHANGELOG.md`, `VERSION`, `sources.md`, focused files under `rules/`, and an `examples/README.md` with meaningful examples. Keep manifests synchronized, including identity, description, version, category, type, language or framework mapping, tags, compatibility, exact file inventories, GUI assets, and character counts where required. Ensure every declared file exists, appears once, and stays inside the module directory. Calculate character counts using the repository's canonical method after content is final. Do not hand-edit generated catalogs when a generator owns them.

Examples must teach verified behavior and be complete enough to understand or run with clearly listed prerequisites. Prefer synthetic data and safe local configuration. Use unmistakable placeholders for device, app, server, and credential values. Never include real secrets, private app data, or environment-specific paths. Do not require downloading drivers or SDKs as a side effect. Do not run examples against a real device, provider, or customer system. If a full example requires an Appium server or device, document the prerequisites and keep routine repository tests independent of that environment.

## Augx and GUI integration

Integrate through the existing module system and verify all applicable behavior:

- The canonical module is discovered exactly once and has accurate, useful metadata and Appium-specific search terms.
- CLI list, search, show, validation, link, and unlink use existing contracts and preserve sibling modules and unrelated project settings.
- Appium searches resolve the Appium module without misrepresenting Playwright, Selenium, generic test automation, or unrelated mobile modules. Add aliases only when consistent with repository metadata conventions and free from collisions.
- `augx gui` can find the module, show its details, browse its declared README, rules, and examples, and link or unlink it through the existing terminal interaction flow.
- Package verification confirms the new manifest and all declared static assets are included and usable from an installed package consumer.
- Update `modules.md`, `cli/MODULES.md`, the coding standards specification index, coordination records, OpenSpec files, or other inventories only when current repository conventions require them. Keep explicit lists and counts accurate. Preserve unrelated entries.
- Add or update a focused module integration test following current conventions. Exercise GUI behavior with existing injectable prompt and temporary project patterns where appropriate.
- Inspect whether `scripts/verify-gui-package.cjs` contains explicit per-module assertions that must be extended. Update it only as needed to prove Appium package discovery, metadata, inventory, and browsable assets.
- Modify shared GUI or discovery code only if a specific test or source inspection demonstrates that generic behavior fails for Appium. Explain the evidence for any such change.

Do not execute module content from the GUI. Browsing must remain static and read-only. Preserve the existing project-scope resolution, confirmation, cancellation, link/unlink lifecycle, and error handling.

## Tests and verification

Add deterministic tests that assert observable behavior. Reuse the established test framework, fixtures, and conventions. Do not weaken, skip, delete, or rewrite valid tests to make the suite pass. Do not install Appium, Android or Apple SDKs, emulator images, drivers, or device-cloud tooling merely to run this task.

Cover applicable cases:

- **Positive path:** manifest validation, unique discovery, Appium-specific search, show, file inventory, CLI link/unlink, GUI search and browse, GUI link/unlink, and packaged asset availability.
- **Negative path:** malformed metadata, missing or undeclared files, invalid inventory entries, path traversal or unsafe asset paths, and invalid GUI assets are rejected or handled by existing validation behavior.
- **Edge cases:** repeated link/unlink, cancellation, pre-existing sibling links and pins, absent optional metadata, duplicate tags or files, and preservation of unrelated project configuration.
- **Regression path:** existing Playwright and other relevant module discovery, search, browsing, linking, unlinking, package contents, and GUI behavior remain unchanged.
- **Example checks:** run language formatter, analyzer, compile, or unit checks only when required tooling is already available and the example setup supports safe local validation. If not, state why they were not run.

Every acceptance criterion below must map to at least one test or verification step. Use the lowest-cost test that proves the behavior, adding packaged-consumer or higher-level coverage where integration is central. Do not claim a manual interactive GUI session, device test, platform test, provider test, or example execution unless it actually occurred. Distinguish scripted package coverage from real TTY or device evidence.

Run the focused Appium integration test first, then relevant CLI and GUI tests, package verification, lint, build, and broader suites as useful. Inspect current package scripts to select commands. Report each executed command as passed or failed with relevant details. List unrun checks and reasons. Never report an unexecuted check as passing.

Include a concise verification matrix in the final report:

| Requirement or risk | Test level | Positive or negative path | Expected result | Verification status |
|---|---|---|---|---|

## Acceptance criteria

The task is complete only when all applicable criteria are met:

1. A complete, project-agnostic Appium module exists at the canonical location with current, actionable rules, examples, sources, documentation, version information, and metadata following repository conventions.
2. Version-sensitive and platform-specific guidance is grounded in checked authoritative sources, with URLs and checked dates. Appium guidance remains distinct from Playwright and other modules.
3. Manifest fields, duplicated metadata, file and GUI asset inventories, character counts, catalogs, and version files are consistent and pass existing validation.
4. CLI discovery, search, show, validation, link, and unlink expose the module exactly once and preserve existing behavior and project configuration.
5. `augx gui` can search for, inspect, browse, link, and unlink the module through the current terminal manager flow.
6. Packaged-consumer verification confirms the Appium manifest and declared browsable assets are present and usable.
7. Positive, negative, edge-case, and regression coverage proves the module and GUI integration without requiring an external Appium server or device.
8. Relevant validation results and all unverified environment-specific behavior are reported accurately.
9. The final diff contains only work required for this task plus required tracking/specification changes, and unrelated existing work is preserved.

## Constraints

- Follow repository `AGENTS.md`, OpenSpec, Beads, module, coding, documentation, testing, and landing-the-plane requirements.
- Preserve unrelated work. Do not make release or publication changes, bump the root workspace version, introduce dependencies, or refactor unrelated code.
- Do not invent repository contents, source claims, APIs, test results, commands, device behavior, or compatibility guarantees.
- Do not change requirements silently, weaken validation, or leave placeholders where complete content is practical.
- If details are missing, first resolve them from repository conventions and official sources. Ask only about decisions that materially block safe implementation.
- Before any required push, inspect scripts and workflows for unintended release or publication side effects. Do not force-push. If repository policy or an environmental restriction prevents delivery, report it accurately instead of claiming the work is complete.
- Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.

## Final implementation report

Finish with a concise report containing:

1. **Outcome:** what was implemented and whether module and GUI integration are complete.
2. **Design basis:** repository patterns followed, confirmed gaps, and key decisions.
3. **Files changed:** each file and its purpose.
4. **Module contents:** rules, examples, official sources, and compatibility boundaries added.
5. **Tests and verification matrix:** tests and commands run, results, and traceability to criteria.
6. **Unverified items and risks:** skipped checks, device or platform limits, and remaining issues. Express genuinely out-of-scope follow-up as a specific actionable prompt.
7. **Tracking and delivery state:** relevant Beads and OpenSpec status, push result if required, and whether unrelated pre-existing changes remain in the worktree.

Be concise and factual. Do not claim success if relevant checks failed or remain unverified.
