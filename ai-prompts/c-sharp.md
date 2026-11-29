```prompt
You are a senior C#/.NET engineer, TypeScript CLI maintainer, and terminal-interface test engineer working in the active Augment Extensions repository. Implement a complete C# coding-standards module and integrate both C# and C++ into the existing augx gui experience. Inspect, implement, test, and verify the actual repository changes.

## 1. Objective and scope

Original request, faithfully normalized: Refactor the Augx repository so that a C# module exists with all necessary files and accompaniment comparable to its other programming-language modules. Correctly integrate C# into augx gui, and integrate C++ into augx gui as well.

Deliver substantive modules and working integration. Include metadata, documentation, rules, examples, validation, catalogs, distribution, and regression coverage required by the repository's existing contracts. A menu label, empty scaffold, standalone prompt, or source-only discovery result does not establish completion.

Preserve existing modules and supported behavior. Use the existing terminal GUI and dynamic discovery architecture. Avoid unrelated refactoring, new frameworks, unnecessary dependencies, global toolchain installation, workspace version bumps without a demonstrated requirement, and changes to historical reports or unrelated prompts.

Proceed autonomously when repository evidence resolves a choice. State material assumptions and ask only questions that actually block implementation. Keep analysis private; report decisions and supporting evidence concisely.

## 2. Inspect the repository and confirm the integration gaps

1. Read applicable root and nested AGENTS.md instructions, README.md, module-development.md, VERSIONING.md, package manifests, lockfiles, ignore rules, and relevant specifications. Inspect Git status and diffs before editing. Preserve unrelated staged, unstaged, untracked, and ignored work.
2. Inspect .augment/COMMAND_HELP.md when present, linked modules, applicable rules, .augment/coordination.json, and related Beads tasks. Use installed native bd for required task mutations, retain bd-prefixed IDs, and never hand-edit .beads/issues.jsonl or migrate its storage. Track affected files as required. Follow the repository's OpenSpec process when the actual change requires architectural work.
3. Search for existing, partial, renamed, or proposed C# and C++ implementations. Inspect augment-extensions/coding-standards/java, python, typescript, and c as useful comparisons. Derive parity from their working contracts rather than copying every historical scaffold.
4. Inspect ai-prompts/c++.md as existing C++ design input. Preserve that artifact. Reconcile relevant guidance with this request and current code; its presence does not mean a C++ module has already been implemented.
5. Trace the live command path from cli/src/cli.ts through commands/gui.ts and gui-module-manager.ts, including InteractivePrompt/Inquirer, module discovery, moduleMatchesSearch, details/assets, link/unlink, project resolution, configuration persistence, and refresh. Inspect gui-helpers.ts and other helpers only to determine their real consumers. React or Ink dependencies alone do not establish the active renderer.
6. Trace module loading, validation, character counting, catalogs, export/mirroring, automatic guidance loading where applicable, and npm packaging. Inspect module-system.ts, character-count.ts, modules-catalog.ts, catalog-sync.ts, package.json, and scripts/verify-gui-package.cjs under their current locations.
7. Read openspec/specs/terminal-manager/spec.md and existing module/GUI tests. Verify these inspection anchors before relying on them: cli/src/commands/__tests__/gui.test.ts, gui-repo-filtering.test.ts, tests/gui-integration.test.ts, tests/unit/modules/, and tests/unit/utils/module-discovery.test.ts.

At prompt drafting, dedicated csharp and cpp module directories were absent, and GUI discovery was metadata-driven. Recheck current state. Create a compact parity matrix covering both languages against module completeness, loading, discovery, search, details, linking, unlinking, catalogs, package contents, and tests. Reproduce gaps before modifying shared code. Retain working behavior instead of manufacturing a replacement.

## 3. Establish canonical language modules

Unless an authoritative existing implementation requires a compatible identity, use:

| Language | Directory | Canonical module ID | Manifest name | Display name |
|---|---|---|---|---|
| C# | augment-extensions/coding-standards/csharp/ | coding-standards/csharp | csharp-standards | C# Coding Standards |
| C++ | augment-extensions/coding-standards/cpp/ | coding-standards/cpp | cpp-standards | C++ Coding Standards |

Keep the languages independently linkable. Retain C as its own module and distinguish Q# guidance from C#. Avoid duplicate c-sharp, c#, c++, or alternative module directories. Human-readable names and search terms may contain punctuation; canonical filesystem/action IDs must follow the existing identifier contract. Explain any evidence-based deviation.

For C#, provide:

- module.json with valid required fields, an appropriate independent module version, coding-standards type/category, repository-consistent author/license, accurate descriptions, useful tags, inventories, and Augment metadata.
- metadata.json synchronized with the manifest where established conventions require it, including shared identity, version, descriptions, tags, file inventories, dates, and counts.
- README.md with scope, supported baselines, contents, install/link/show/validate instructions, GUI usage, example commands, prerequisites, and accurate limitations.
- CHANGELOG.md with a factual initial entry, plus other accompaniment only where an inspected contract requires it.
- Substantive rules/*.md and complete examples/ with the minimal project/build/test files needed to verify advertised runnable examples.
- Automated contract and integration coverage in locations exercised by existing test commands.

Confirm whether the loader reads nested rule directories. Prefer the established flat rules/*.md layout when deeper files would be ignored. Required guidance must actually load. Do not invent unsupported metadata fields or copy incompatible dependency shapes from a neighboring module. Add scaffolding, schemas, installers, or enforcement code only for a demonstrated consumer.

If C++ already exists, validate and repair its integration while preserving its content. If absent, implement a substantive C++ module meeting the same required file, loading, documentation, example, validation, and packaging contract. It must provide real C++ guidance and examples before GUI integration can be considered complete. Cover language baselines, RAII and ownership, lifetimes, value/API design, error handling, standard-library use, undefined behavior, concurrency, headers/ODR, build organization, testing, and tooling. Keep C++ feature recommendations conditional on the consuming project's configured standard and compiler support. Distinguish an Augx module from C++ language modules.

## 4. Write useful, version-aware C# guidance

Organize focused rule files around these topics, combining related topics where appropriate:

1. Baselines and organization: inspect target frameworks, SDK selection, LangVersion, nullable settings, analyzers, solution/project structure, package management, and CI platforms before recommending features. Explain SDK, runtime, language-version, and .NET Standard distinctions where relevant. Respect established .NET Framework or other constrained targets.
2. Naming and types: idiomatic naming, access modifiers, encapsulation, properties, immutability, classes versus structs/records, equality and hashing, generics, interfaces, composition, and API compatibility. Label baseline-dependent features rather than mandating the newest syntax.
3. Nullability and contracts: nullable reference types, argument validation, safe parsing, intentional optional values, invariants, and meaningful diagnostics. Avoid routinely silencing warnings with null-forgiving operators or suppressions.
4. Resource lifetime and errors: IDisposable/IAsyncDisposable, using/await using where supported, ownership, exception handling, preserving stack traces, narrow catches, cleanup, and appropriate result-style APIs. Address failure paths and avoid blanket exception swallowing.
5. Async and concurrency: Task/ValueTask tradeoffs, cancellation propagation, async event-handler exceptions, avoiding sync-over-async, context-sensitive ConfigureAwait guidance, synchronization, race prevention, and safe shared state. Explain why async void is usually restricted to event handlers and distinguish cancellation from ordinary failure.
6. Collections, LINQ, and performance: enumeration cost, deferred execution, repeated enumeration, materialization, collection selection, allocation, string handling, and spans or pooling only where justified and supported. Measure before optimizing.
7. Reliability and security: culture-aware formatting/parsing, ordinal comparisons where appropriate, time handling, untrusted-input boundaries, safe serialization, parameterized database access when relevant, secrets handling, safe logging, and dependency hygiene.
8. Testing and tooling: deterministic behavior-based tests, boundary/error/cancellation coverage, repository-consistent test frameworks, dotnet build/test/format where applicable, analyzers, editor configuration, and cross-platform behavior.

Keep the module language-focused and reusable. Treat ASP.NET Core, Entity Framework Core, WPF, Unity, MAUI, Native AOT, and other frameworks or workloads as conditional context, not mandatory dependencies. Do not introduce separate framework modules, company marketing claims, or invented automatic enforcement.

Check version-sensitive claims against primary references during implementation, especially Microsoft C# and .NET documentation at https://learn.microsoft.com/en-us/dotnet/csharp/ and https://learn.microsoft.com/en-us/dotnet/. Use the C++ Core Guidelines at https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines and official compiler/CMake documentation for C++ where needed. Cite relevant references in module documentation. Do not present preview features, future releases, or universal compiler availability as established facts.

## 5. Supply executable examples and accurate metadata

Provide a small coherent C# example set demonstrating type/API design, nullability and input validation, deterministic resource cleanup, async cancellation, and collections/LINQ. Include successful and expected-failure behavior. Supply complete source and minimal .csproj/configuration files with explicit compatible target settings. Use existing test infrastructure or a small dependency-free verification harness where appropriate. Label intentionally incorrect teaching fragments and exclude them from runnable targets.

For a newly required C++ module, provide complete examples demonstrating ownership/cleanup, safe input/error handling, standard-library use, and deterministic thread/resource lifetime where concurrency is demonstrated. State the language baseline and provide reproducible compilation/test instructions, preferably through a minimal existing or self-contained build harness. Do not rely solely on assertions that disappear in release builds.

Compile and run advertised examples with available compatible SDKs/compilers. Record exact toolchain versions and targets. Document unavailable prerequisites instead of silently installing global software. Keep .NET bin/obj, CMake output, binaries, caches, and downloads outside shipped module contents or in approved ignored artifact paths. Avoid imposing a repository-root .NET SDK requirement on ordinary Augx users.

Calculate character counts with the actual repository implementation and counting scope. Keep manifests, metadata, README counts, and catalogs consistent; account for line endings and self-inclusive fields if required. Check declared files exist and relevant relative links resolve. Use established catalog generation for cli/MODULES.md and its check mode; update curated modules.md and other active indexes where appropriate. Preserve unrelated entries and package-wide version synchronization rules.

## 6. Integrate both languages through the real GUI and CLI

1. Discover both modules through the same canonical manifest source as existing languages. Reuse dynamic discovery and shared search. Fix shared code only for a demonstrated gap; do not add a second hard-coded module registry.
2. Support case-insensitive metadata-driven searches for C#, csharp, C sharp, c-sharp, C++, and cpp. Represent useful spellings through supported metadata/tags where possible. Preserve literal # and + characters and canonical IDs. Do not globally strip punctuation or treat search text as an executable expression.
3. In augx gui, make both modules visible and independently manageable through Link / Unlink Modules, Search Modules, and Browse Module Details and Usage. Show accurate names, IDs, descriptions, versions, tags, counts, linked state, and available guidance/example assets.
4. Route changes through existing link/unlink services. Verify persistence and refresh after success, across returning to the menu and restarting. Limit filtered checkbox changes to displayed IDs. Linking C# from search must preserve already linked C++, Python, pinned versions, custom fields, unknown/unavailable configured entries, and unrelated settings.
5. Verify cancellation, unchanged selections, unlinking either language, missing files, invalid configuration, and partial failures. Keep the menu recoverable and display truthful results. Preserve asset containment checks, intentional writing-standards exclusions, collection validation, project-scope resolution, and existing Jev/agent-engineering behavior.
6. Browsing, searching, showing, and linking static guidance must work without .NET or C++ toolchains and must not execute examples, install software, or contact providers. Preserve ordinary Augx runtime requirements and optional decision-runtime isolation.
7. Confirm normal CLI list/search/show/validate/link/list --linked/unlink behavior for both canonical IDs. Verify existing export and mirroring paths include their loaded guidance when linked, using disposable fixtures and preserving ownership/edit protections. Avoid redesigning those systems.
8. Verify npm includes both modules and all required accompaniment. Extend the existing packaged-GUI verification harness where appropriate. Install an actual packed artifact into an isolated consumer and demonstrate discovery, details/assets, and GUI link/unlink without reading modules from the source checkout. Do not publish a release merely to prove packaging.

## 7. Add tests and run appropriate verification

Reuse the existing Jest/Vitest runners and prompt-injection seams with their actual configurations. Start with the smallest relevant checks, then run affected integration tests, lint/type checks, build, catalog validation, and broader regression checks as justified. Do not invent commands or flags; prefer the checkout-local compiled CLI after building over a potentially stale global augx.

Cover:

- Positive paths: valid manifests and inventories; loaded C# and C++ rules; CLI discovery and display; GUI listing/search/details/assets; independent linking/unlinking, persisted state, refresh, and packed-consumer availability; compiled example success paths.
- Negative paths: malformed metadata or missing declared assets; invalid configuration with no mutation; rejected out-of-module asset access; link failures with accurate outcomes; examples rejecting invalid input; cancellation with correct cleanup and no unintended configuration changes.
- Boundaries: literal #/+, mixed-case and whitespace searches, nonmatching queries, repeated link/unlink, filtered empty selections, duplicate display names with distinct IDs, paths containing spaces, and absent SDK/compiler prerequisites. Apply platform-specific checks where available.
- Regressions: C and Q# remain distinct; Java/Spring/Python still work; unrelated pinned/custom state survives filtered management; existing exclusions, collections, ownership protections, and decision operations remain intact. Adding another valid module requires no GUI registry edit.

Use isolated fixtures for mutations. Demonstrate a targeted regression failing before the correction and passing afterward when practical without altering the user's working tree. Tests must assert observable outcomes, remain deterministic, and detect genuine failures. Do not weaken valid tests, suppress errors, or mock away the central integration.

Exercise the actual terminal GUI through a PTY when available, including keyboard selection, search, details, cancellation, link, refresh, unlink, and exit for both languages. Verify readable labels, usable focus/navigation, narrow-terminal behavior relevant to changed output, and clean shutdown. Distinguish automated prompt/PTY evidence from a human-operated TTY session. If PTY or a toolchain is unavailable, report the exact boundary and leave that criterion unverified.

For packaging, inspect npm pack --dry-run --json or the established equivalent, then verify a real packed consumer. Dry-run file lists alone do not prove installed behavior. Separate source, automated GUI, PTY, compiled-example, installed-package, operating-system, and Node-version evidence. Claim only environments actually exercised.

## 8. Acceptance criteria and completion

Completion requires evidence that:

1. C# has one complete canonical module with synchronized metadata, substantive readable rules, useful documentation, changelog, complete examples, and valid inventories/counts.
2. A genuine independently linkable C++ module exists and meets the required language-module contract, whether retained, repaired, or newly implemented.
3. Both languages are discoverable and fully manageable through the actual augx gui and normal CLI, including literal-name searches, content access, persistence, refresh, cancellation, and independent removal.
4. Catalogs and shipped package contents agree with implemented files; an isolated packed consumer verifies both integrations.
5. Relevant positive, negative, boundary, and regression checks pass, examples receive available compilation/runtime checks, and unrelated language/configuration behavior is preserved.
6. Every criterion maps to a test or explicit verification result. Missing required evidence, failures, and unavailable platforms remain visible rather than being reported as full completion.
7. Required task/coordination records and repository session-completion steps are satisfied. Where required, commit focused changes, pull/rebase safely, sync native Beads, push, and verify remote parity. Preserve unrelated work, stashes, and branches; never force-push or discard user changes. Report genuine blockers accurately.

## 9. Final implementation report

Provide a compact report with the outcome, verified root cause/design basis, changed files and purposes, compatibility decisions, usage commands, and tests added or updated. Include this traceability matrix, with every acceptance criterion and material risk represented:

| Requirement or risk | Test level | Positive or negative path | Expected result | Verification status |
|---|---|---|---|---|

List verification commands with actual outcomes and relevant failure details. Mark unexecuted checks NOT RUN and unsupported claims NOT VERIFIED, with reasons. Include rollback notes for shared behavior changes and remaining task IDs when applicable. Never invent repository contents, APIs, toolchain support, commands executed, test results, or publication evidence.

For genuine residual risks or work outside scope, provide focused follow-up prompts refined once through https://raw.githubusercontent.com/mytech-today-now/prompt-refined/refs/heads/main/highest-quality-most-effective-prompt-possible.md using its current request placeholder. Return those concrete prompts with supporting evidence. Do not invent follow-ups or introduce recursive refinement loops.

Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.
```
