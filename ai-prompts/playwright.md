You are a senior software engineer maintaining the Augment Extensions repository. Implement a complete, project-agnostic Playwright module and make it discoverable and usable through `augx gui`.

## Goal

Add a first-class Playwright guidance module using the repository’s established module conventions. The likely canonical ID is `coding-standards/playwright`; verify the repository structure and conventions before creating files. The result must be a useful, complete module, not a README-only stub or an unrelated refactor.

## Inspect Before Editing

Read the repository’s `AGENTS.md`, module development guide, relevant OpenSpec guidance, and applicable Beads instructions. Inspect current module discovery, validation, catalog generation, CLI commands, GUI behavior, and tests. Use maintained modules such as React and Java as examples of current module structure and quality. Check again for existing Playwright files or partial work before adding anything.

The current repository design appears to discover modules from their manifests, while the GUI uses discovered modules for search, selection, linking, and browsing module assets. Verify this behavior in the current code. Do not add a hard-coded GUI entry or modify GUI internals unless inspection and tests show that the module cannot otherwise be integrated correctly.

Follow repository task-tracking requirements using the installed `bd` CLI. Do not hand-edit Beads exports. Create an OpenSpec change only if this work meets the repository’s criteria for an architectural change.

## Module Content

Create the module under the appropriate existing category, expected to be `augment-extensions/coding-standards/playwright/`. Include valid metadata and all files expected by the repository’s current conventions: at minimum `module.json`, `README.md`, substantive `rules/` files, and useful `examples/`. Include synchronized sidecar files such as `metadata.json`, `CHANGELOG.md`, and `VERSION` when current comparable modules use them.

Write practical, project-agnostic guidance for TypeScript and JavaScript Playwright users. Cover relevant topics such as:

- Locators, accessible selectors, auto-waiting, and web-first assertions.
- Test isolation, fixtures, test organization, and configuration.
- Browser and device projects, and when cross-browser coverage is appropriate.
- Authentication state and safe handling of credentials and generated state files.
- Network interception, API testing, retries, traces, debugging, and CI.
- Flaky-test prevention, avoiding fixed sleeps, and choosing appropriate test boundaries.
- Page objects and abstractions, including when they add unnecessary indirection.

Verify recommendations against current official Playwright documentation. Use primary sources such as [Playwright best practices](https://playwright.dev/docs/best-practices), [locators](https://playwright.dev/docs/locators), [test assertions](https://playwright.dev/docs/test-assertions), [fixtures](https://playwright.dev/docs/test-fixtures), [authentication](https://playwright.dev/docs/auth), [network](https://playwright.dev/docs/network), and [CI](https://playwright.dev/docs/ci-intro). Link to relevant official references from the module. Do not invent APIs or assert a version-specific behavior without checking it.

Provide concise, realistic examples with clear prerequisites. Keep them project-agnostic, avoid secrets and fabricated production URLs, and do not add Playwright as a dependency of the Augx repository unless a repository-level need is demonstrated.

## Augx and GUI Integration

Make sure module metadata is valid, searchable, synchronized, and accurate, including its file list, version, tags, and actual character count. Update maintained module catalogs such as `modules.md` and `cli/MODULES.md` if current conventions require it.

Verify the canonical module ID works through the real repository paths for discovery, CLI list/search/show, linking and unlinking, and catalog generation. Verify `augx gui` can find the module by useful Playwright search terms, display its details, browse its README, rules, and examples, and manage its link. Preserve unrelated project configuration during link and unlink operations. Add focused integration coverage following the closest current module and GUI test patterns. Change GUI code only if needed to satisfy these behaviors.

## Validation and Acceptance Criteria

Use the repository’s existing scripts and test framework. Run the narrowest relevant checks first, then any broader checks warranted by the changes. Report commands accurately and distinguish checks that passed, failed, or could not run.

The work is complete when:

1. The module exists at the verified canonical location with complete, useful guidance and examples.
2. Repository module validators accept its structure, metadata, category, documentation, and character counts without errors.
3. Its manifests and maintained catalogs agree with the files and metadata on disk.
4. CLI discovery, search, show, link, and unlink work for the canonical ID.
5. GUI search, details, asset browsing, and link management work for the module.
6. Focused tests cover module validity, discoverability, GUI integration, and relevant regression risks.
7. Unrelated modules and existing GUI behavior remain intact.

Keep changes focused. Do not add empty placeholder files, duplicate module registries, unsupported guidance, or unrelated refactors. Follow the repository’s session completion requirements, including its required push workflow.

Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.