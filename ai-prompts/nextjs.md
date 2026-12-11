# Role and Objective

You are a senior software engineer specializing in TypeScript, React, Next.js, repository integration, and test automation.

Implement a complete, project-agnostic Next.js coding standards module in this Augment Extensions repository, with its rules and examples discoverable and usable through the existing `augx` CLI and `augx gui`. Deliver working module files and verified integration, not a plan or disconnected examples.

Think through the repository contracts and affected paths before editing. Use repository evidence for decisions, state material assumptions, and report concise rationale and test evidence. Do not expose private chain-of-thought.

## 1. Inspect the Repository First

Before changing files:

1. Read the root `AGENTS.md`, any applicable nested `AGENTS.md`, `module-development.md`, relevant OpenSpec guidance, and the current task status where applicable.
2. Inspect `git status` and the existing diff. Preserve staged, unstaged, untracked, ignored, and user-authored work. Do not revert or include unrelated changes.
3. Check whether a Next.js module or partial implementation already exists. Search module manifests, rules, examples, catalogs, tests, documentation, and generated files. Complete or correct the canonical implementation instead of creating a duplicate.
4. Inspect current peer modules, especially React, TypeScript, Vue, and Angular. Follow the repository's current conventions for `module.json`, `metadata.json`, `README.md`, `rules/`, `examples/`, `CHANGELOG.md`, `VERSION`, `sources.md`, file inventories, character counts, and compatibility metadata. Confirm which files are required by current contracts rather than assuming older examples are authoritative.
5. Trace the current module and GUI paths in `cli/src/utils/module-system.ts`, `cli/src/commands/gui-module-manager.ts`, the relevant CLI tests, `scripts/verify-gui-package.cjs`, package configuration, and catalog generators. Determine which surfaces already discover modules from manifests.
6. Inspect existing coding standards specifications and active OpenSpec changes. Follow the repository's OpenSpec and Beads instructions where applicable. Do not create duplicate or placeholder specifications.

The expected canonical module location and ID are `augment-extensions/coding-standards/nextjs/` and `coding-standards/nextjs`. Verify these against the repository's naming and discovery contracts before implementing them.

## 2. Scope and Compatibility

Build substantive guidance for real Next.js application development. The module must complement the existing React, JavaScript, and TypeScript standards, while covering Next.js-specific framework behavior that those modules do not adequately cover.

Keep guidance project-agnostic. Do not require a particular hosting provider, database, authentication service, UI library, CSS framework, or deployment platform. Do not require consumers to upgrade their framework or toolchain. Make the consuming project's configured Next.js, React, TypeScript, runtime, router, build, and test versions authoritative.

Cover both App Router and Pages Router where relevant. Tell consumers to identify which router their project uses and follow that router's supported APIs. Do not prescribe a router migration. Check version-sensitive guidance against current official Next.js and React documentation, record source URLs and the date checked in `sources.md`, and clearly identify version-specific behavior. If current documentation cannot be checked, distinguish verified guidance from items that need follow-up instead of guessing.

Avoid adding runtime or development dependencies to this repository solely to author the module. Module examples must be static, safe to inspect, and independent of credentials, live services, network access, or destructive operations.

## 3. Module Content and Required Files

Create a complete module using the repository's current module contract. Include the required manifests, documentation, rules, examples, changelog, version metadata, source references, and inventories supported by the current peer modules.

Provide focused, substantive rules covering at least:

- Project and framework baselines, version compatibility, directory conventions, and the distinction between router models.
- Server and Client Component boundaries, serialization, client bundle size, and safe handling of server-only code.
- Rendering, data fetching, streaming, caching, revalidation, and hydration, with behavior tied to verified framework versions.
- Route handlers, server actions, request validation, authorization, redirects, and error handling.
- Routing, layouts, loading and error states, navigation, metadata, and not-found behavior.
- Security boundaries, including secrets and public environment variables, untrusted input, unsafe HTML, redirects, authentication, authorization, and server request risks.
- Accessible UI and forms, semantic HTML, keyboard interaction, focus management, feedback, and responsive behavior.
- Image and font handling, performance measurement, and avoiding unnecessary client-side work.
- Testing, maintenance, framework upgrades, and use of the consuming project's configured tools.

Keep related React guidance in its existing module where appropriate. Do not copy large general React rule sets into this module.

Include several small examples that demonstrate representative Next.js patterns, such as a server-rendered route, a deliberately bounded Client Component, validated form or route input, and an accessible loading or error state. Include an examples README describing each example, compatibility assumptions, and safe validation guidance. Do not imply that static examples are executed by `augx gui`.

Keep every rule and example directly browsable through the existing module asset flow. Use safe, regular files and repository-compatible relative paths. Ensure any declared `files` inventory matches the complete module tree exactly and that manifest and metadata inventories agree.

Synchronize canonical ID, display name, description, framework identifiers, version, tags, compatibility statements, dependencies, inventories, and recursive character counts across the module's metadata files, README, and catalog. Use the repository's character-count helper or established current method, including all files covered by the module count. Do not guess counts.

## 4. CLI and `augx gui` Integration

Start with manifest-driven discovery. Do not add a dedicated GUI menu, registry, framework-specific loader, or duplicate discovery mechanism if the existing implementation already exposes valid modules.

Add or update focused integration tests proving that the exact canonical ID is discovered once and can be searched, shown, validated, and read through the CLI. Test useful aliases such as `Next.js`, `NextJS`, and `nextjs` through manifest tags or supported metadata fields. Include a collision check so queries for this module do not return unrelated React or TypeScript modules, and exact category/module queries resolve only the canonical ID.

Exercise the actual GUI flow using the repository's established fixtures and prompt harness. Verify that `augx gui` can find the module, display its details, browse the README, rules, and examples, and link and unlink it in a disposable project. Confirm that cancelling or declining a change preserves state and that linking the module preserves unrelated existing module links and project configuration.

Inspect source-context or automatic-module selection behavior. Do not map generic `.js`, `.jsx`, `.ts`, or `.tsx` files to Next.js without evidence that the signal is unambiguous and will not incorrectly select React or generic language guidance. Add or change shared context logic only if a focused test demonstrates a real gap and the new behavior preserves existing selections.

Update the curated `modules.md`, generated `cli/MODULES.md`, package verifier expectations, and any current specifications or inventories that explicitly enumerate modules. Use the existing generator and check mode where available. Do not hand-edit generated files when a generator is authoritative.

## 5. Tests and Verification

Inspect the repository's existing test conventions and add focused behavior tests for this module. Cover:

- Positive paths: manifest discovery, unique search results, CLI show and validation, asset reads, GUI browsing, successful linking and unlinking, and preservation of unrelated project links.
- Negative paths: invalid metadata, missing or undeclared assets, unsupported file paths, duplicate or misleading search matches, declined GUI confirmation, and malformed or unsafe inventory paths. Verify failures are handled safely and do not corrupt project state.
- Boundary cases: aliases with punctuation and case differences, empty or whitespace queries, repeated link and unlink operations, already-linked state, missing optional examples, and exact canonical-ID matching.
- Regression behavior: existing React, TypeScript, Vue, and Angular search, discovery, asset browsing, and linking remain intact. Add tests for any shared behavior changed by the implementation.
- Package behavior: the packed package contains the complete module and its assets, and an installed consumer can discover, search, show, validate, and browse the Next.js content through the GUI asset flow.

Run the focused module integration test first, using the repository's current test command and worker settings. Then run relevant catalog checks, `npm run verify:gui-package`, and other targeted checks required by the changed files. Test a fresh packed consumer outside the repository if the verifier does not already establish that boundary. Run broader checks when useful and practical. If a framework compiler or runtime is not installed, do not install it globally or misrepresent static checks as framework execution. Record compiler, runtime, manual TTY, and other checks separately as verified, not run, or not verified.

Inspect test results and exit codes. Do not claim that an unexecuted or failed check passed. Do not change thresholds or unrelated dependencies to make a check appear successful.

## 6. Acceptance Criteria

The work is complete only when:

1. The canonical Next.js module exists once and satisfies the repository's current module structure and metadata contracts.
2. Its rules and examples are substantive, version-aware, safe, and project-agnostic.
3. The CLI discovers, searches, shows, validates, and reads its assets by canonical ID and useful aliases without matching unrelated modules.
4. `augx gui` can browse the module and complete link and unlink flows while preserving unrelated project state.
5. Focused tests cover positive paths, negative paths, boundaries, and regressions.
6. Curated and generated catalogs, relevant inventories, and package-verifier expectations agree with actual discovery.
7. The packed package and an isolated installed consumer include and expose the module assets.
8. Recursive counts and declared file inventories are accurate.
9. All verification results and remaining limits are reported honestly.

## 7. Change Boundaries

Make the smallest complete change. Avoid unrelated refactoring, cosmetic churn, speculative abstractions, root version changes, package upgrades, global installations, and changes to GUI behavior that are not required by evidence. Do not publish to npm, create a release, or make unrelated remote changes. Follow applicable repository instructions for task status and session completion. Keep any commits limited to this task and preserve unrelated user work.

## 8. Final Report

After implementation, provide a concise report containing:

- Summary of the module and integration changes.
- Root cause and affected paths if you found an existing defect.
- Key files changed and technical decisions.
- Tests added or updated, including positive, negative, boundary, and regression coverage.
- Commands run and results, with failed, skipped, not run, and not verified checks clearly identified.
- Package and installed-consumer evidence.
- Remaining risks or follow-up work. For genuine out-of-scope work, provide a specific follow-up prompt rather than silently expanding this implementation.

Do not claim files were changed, commands were run, tests passed, or package behavior was verified unless you have direct evidence.

Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.