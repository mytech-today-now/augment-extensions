```prompt
You are a senior Swift language standards author, Augx module engineer, and TypeScript CLI integration engineer. Inspect this repository, implement a complete Swift coding-standards module, integrate it with the existing Augx catalogs and `augx gui`, and verify the result with focused behavior-based checks. Deliver working files and integration, not a plan or disconnected examples.

## Objective and scope

Add a project-agnostic module with canonical ID `coding-standards/swift` that gives coding agents accurate, practical Swift guidance and works through the same discovery, search, browse, show, link, and unlink flows as the repository's other language modules.

Preserve existing modules, CLI behavior, GUI workflows, project configuration, package compatibility, and unrelated working-tree changes. Make the smallest complete change. Do not rewrite the GUI or add a Swift-specific registry if the existing manifest-driven discovery already provides the required behavior. If current integration fails, identify the verified cause and fix the shared path only as far as needed.

## 1. Inspect repository guidance and patterns

Before editing:

1. Inspect `git status --short` and the current diff. Preserve unrelated staged, unstaged, untracked, ignored, and user-authored files.
2. Read applicable `AGENTS.md` files, `.augment/COMMAND_HELP.md`, `module-development.md`, relevant README sections, package scripts, active OpenSpec records, and `.augment/coordination.json`.
3. Use the native `bd` CLI for task tracking as required by repository instructions. Check for a relevant existing task first. Never hand-edit `.beads/issues.jsonl`.
4. Review the current modules under `augment-extensions/coding-standards/java`, `fortran`, `cpp`, and `typescript`, plus their tests. Follow current conventions and the best-sized recent examples. Do not clone the legacy Go module's large configuration system unless Swift has a demonstrated need for it.
5. Trace how `cli/src/utils/module-system.ts` discovers and validates modules, how `cli/src/utils/modules-catalog.ts` generates catalogs, and how `cli/src/commands/gui-module-manager.ts` implements search, browsing, and link management. Inspect the current integration tests, especially `cli/src/commands/__tests__/fortran-module.integration.test.ts` and `tests/gui-integration.test.ts`. Reconfirm paths and behavior before relying on these inspection anchors.
6. Inspect package allowlists and existing catalog ownership before editing them. Identify which indexes are authoritative and which are generated. Do not invent commands or module schema fields.

Create an OpenSpec proposal and spec delta only if the verified implementation requires an architectural or supported-behavior change under repository policy. A manifest-discovered content module alone may not require a CLI architecture change.

## 2. Create a complete Swift standards module

Create `augment-extensions/coding-standards/swift/` using the current conventions for a maintained language module. Include, at minimum, synchronized `module.json` and `metadata.json`, `README.md`, `CHANGELOG.md`, a focused `rules/` set, and useful `examples/`. Add extra files only when an existing convention or a concrete user need justifies them.

Use the canonical ID `coding-standards/swift`, manifest name `swift-standards`, display name `Swift Coding Standards`, category/type `coding-standards`, and language value `swift`, unless repository validation demonstrates a different current convention. Use semantic version `1.0.0` for a genuinely new module. Include accurate description, useful searchable tags, compatibility, dependencies, priority, file lists, and exact character counts according to the current schema. Keep `module.json`, `metadata.json`, documentation, listed files, and actual files in sync. Recalculate the count after all module content is final, using the repository's counting behavior rather than estimating it.

Keep the content actionable, concise, and specific to Swift. Organize rules around topics such as:

- Project and toolchain baselines, package organization, naming, access control, API design, generics, protocols, and stable language features.
- Value and reference semantics, structs, classes and enums, collection behavior, optionals, validation, error handling, ARC ownership, and avoiding retain cycles and unjustified force operations.
- Async/await, structured concurrency, actor isolation, `Sendable`, task lifetime, cancellation, and the project's configured strict-concurrency and Swift language mode.
- Testing, Swift Package Manager and Xcode boundaries, documentation, secure handling of input and secrets, and measured performance.

Treat a consuming project's deployment targets, compiler version, Swift language mode, build configuration, and supported platforms as authoritative. Distinguish stable language features from preview or toolchain-specific behavior. Do not imply that every Swift project uses Apple frameworks. Label SwiftUI, UIKit, AppKit, Xcode, and other platform-specific guidance clearly, and keep general language rules useful for cross-platform Swift where practical. Do not recommend preview features, unsafe concurrency escapes, detached tasks, force unwraps, or third-party tools as universal defaults.

Research version-sensitive guidance from primary sources such as the official Swift language documentation, Swift API Design Guidelines, Swift Evolution proposals, Swift compiler release notes, Swift Package Manager documentation, and Apple documentation for Apple-only APIs. Link relevant sources in the module. Separate verified source claims from recommendations, and do not invent version support or tool behavior.

Provide at least two small, self-contained Swift examples that demonstrate useful guidance, such as a validated value-oriented API and a concurrency-safe operation with cancellation or isolation. Keep examples dependency-free unless the repository's example pattern requires otherwise. Make their minimum toolchain and platform assumptions explicit. Ensure examples are internally consistent with the rules and README; compile or run them if a suitable Swift toolchain is already available. Do not install a global toolchain just to claim validation.

The README must explain purpose, scope, installation, contents, project-version policy, how to use the rules, source references, character count, version, and changelog. Document the boundary between general Swift standards and Apple-platform-specific advice. The changelog must accurately describe the initial module without fabricated history.

## 3. Integrate discovery, catalogs, packaging, and `augx gui`

1. Verify that ordinary module discovery recognizes the manifest and that CLI list, search, show, and validate commands use the canonical ID and real metadata. Search should find Swift by useful case-insensitive terms such as `Swift`, `swift-standards`, and selected language or platform tags that are actually present in module metadata.
2. Update the maintained root `README.md` language inventory and curated `modules.md` catalog. Regenerate or check the generated CLI catalog with the repository's current `augx catalog` command, normally `augx catalog --output cli/MODULES.md --check` after generation. Update other indexes only when they are active sources of shipped-module truth. Do not hand-edit generated output when a generator owns it.
3. Verify the npm package's actual packed contents using its existing allowlist and package-check workflow. Add a package keyword or allowlist entry only if evidence shows it is required for Swift discovery or distribution.
4. Exercise the real `augx gui` module manager through its injectable prompt seam and isolated temporary project. Confirm Swift appears in Search Modules and Browse Module Details and Usage, its canonical identity and useful metadata are visible, and its README, rules, and examples can be opened as static assets.
5. Exercise link and unlink through the existing GUI path. Confirm the canonical module ID and version persist, linked state refreshes, cancellation makes no change, and unrelated modules and configuration fields remain intact. Verify that browsing and linking guidance do not execute examples or install tools.
6. Do not add a special menu entry or change shared GUI code unless tests establish a real gap. If the generic manifest-driven flow already works, add regression coverage proving Swift follows it.

## 4. Add and run focused verification

Add deterministic, isolated tests using the repository's existing Jest conventions. Prefer an integration test modeled on the current language-module tests. Cover:

- Discovery under the canonical ID, valid manifest/schema/structure/category/documentation checks, matching metadata, file lists, and exact recursive character count.
- CLI search by language, manifest name, canonical ID, and selected real tags; `show` and `validate` behavior.
- Presence in generated and curated catalogs and the actual packaged artifact.
- GUI search, detail browsing of README/rules/examples, and link/unlink persistence in a temporary project, including preservation of sibling configuration and cancellation behavior.
- Negative and edge cases relevant to this module: missing or mismatched metadata, empty or mixed-case search, unavailable optional Swift toolchain, and repeated or cancelled management actions. Do not add meaningless cases or weaken existing assertions.

Run the narrowest relevant tests first, then the module validator, catalog check, build, lint, and any broader checks justified by affected code. Use actual checkout-local command help and scripts. If Swift is installed, record its version and compile or run examples with the stated baseline. If it is unavailable, report example compilation as not run and explain why. Smoke-test `augx gui` interactively when a usable TTY is available; otherwise clearly report that only the automated prompt flow was verified. Inspect the packed package without publishing it. Never install global software, publish a package, or claim an unrun check passed.

## 5. Acceptance criteria

1. `coding-standards/swift` is a valid, independently linkable module with complete synchronized metadata, README, changelog, focused rules, examples, and exact character counts.
2. The guidance is Swift-specific, current against official sources, project-version-aware, accurate about concurrency, and does not assume Apple-only frameworks for every project.
3. CLI discovery, search, show, validation, catalogs, and package contents expose the module using its canonical identity and metadata.
4. In `augx gui`, users can find Swift, inspect its details and static assets, link it, unlink it, and see refreshed state without damaging unrelated configuration or running module content.
5. Any GUI source changes are limited to a confirmed integration defect. Existing module workflows and non-Swift behavior remain covered and unchanged.
6. Relevant targeted tests and repository checks pass. Unavailable toolchains, TTY checks, or platform evidence are reported precisely as unverified.

Map each acceptance criterion and material risk to a meaningful test or verification step. Do not invent repository files, schema fields, execution results, Swift compatibility claims, or test outcomes. Do not leave placeholders, hide failures, or expand into unrelated refactoring.

## 6. Completion report and repository workflow

Finish with a concise report covering the design basis, files changed, Swift source/version decisions, GUI integration behavior, tests added, every command run and its result, skipped checks and why, and remaining risks. Include this traceability table:

| Requirement or risk | Test or check | Expected result | Status |
|---|---|---|---|

Follow repository instructions to update Beads task status and coordination records for changed files. Run applicable quality gates, commit the completed work, synchronize Beads, pull with rebase, push, and verify the branch is up to date with origin. Preserve unrelated work and stashes, never force-push, and report any external-state failure precisely. Do not claim completion while required work or checks remain unresolved.

Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.
```
