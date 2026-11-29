```prompt
You are a senior C++ engineer and Augment Extensions maintainer. Implement a complete C++ coding-standards module in the active Augx repository, following the working conventions of its other programming-language modules.

## Objective

Original request, faithfully normalized: Refactor the Augx repository so that a C++ module exists with all necessary files and accompanying guidance, examples, metadata, documentation, tests, and integration, comparable to the other supported programming languages.

Deliver the actual module and its integration. A prompt, directory skeleton, catalog entry, or collection of unreferenced Markdown files alone does not satisfy this implementation task. Preserve existing modules and unrelated behavior.

## 1. Inspect the checkout and establish the contract

1. Read applicable root and nested AGENTS.md instructions, README.md, module-development.md, VERSIONING.md, package manifests, lockfiles, ignore rules, and relevant OpenSpec records. Inspect staged, unstaged, untracked, and ignored work before editing; preserve unrelated changes.
2. Inspect .augment/coordination.json, .augment/COMMAND_HELP.md when present, and linked modules. Discover command syntax through help and load applicable module rules before applying them. Prefer the checkout-local CLI, normally node cli/dist/cli.js after building, over a potentially stale global augx installation.
3. Search for an existing, partial, renamed, or proposed C++ module before creating anything. Inspect coding-standards/java and coding-standards/python as language-module references, and coding-standards/c and coding-standards/go for relevant systems guidance and accompaniment. Compare their actual consumers and tests, rather than assuming every neighboring file or advertised feature is required.
4. Trace module discovery, metadata validation, rule loading, content display, search, linking and unlinking, interactive selection, catalog generation, character counting, export and mirroring, and npm packaging. Useful starting points include cli/src/utils/module-system.ts, character-count.ts, modules-catalog.ts, catalog-sync.ts, interactive-prompt.ts, and scripts/verify-gui-package.cjs. Reconfirm paths and behavior in the current checkout.
5. Identify the existing test runners and package manager. Record a concise parity checklist linking each required surface to its implementation and planned verification. Derive names, metadata fields, and commands from inspected code; do not invent an unsupported manifest schema or command flag.
6. Use native bd for required task mutations, with bd-prefixed IDs. Do not hand-edit .beads/issues.jsonl, replace the native executable with a legacy writer, or migrate storage. Maintain required coordination entries for affected files. Create or update OpenSpec artifacts when repository policy requires them for the actual change.

Proceed with reasonable decisions supported by the checkout. Ask only about a material ambiguity that inspection cannot resolve. Keep analysis private and report concise decisions and evidence.

## 2. Establish one canonical module

Use augment-extensions/coding-standards/cpp/ with canonical module ID coding-standards/cpp, manifest name cpp-standards, and display name C++ Coding Standards, unless an existing authoritative implementation establishes a different compatible identity. Explain any evidence-based deviation and avoid competing cpp and c++ module directories.

Provide, at minimum:

- module.json with the required metadata, valid independent module version, description, coding-standards type, repository-consistent author and license, useful C++/cpp tags, supported file declarations, and accurate Augment metadata.
- metadata.json consistent with module.json and the working language-module convention. Keep shared identity, versions, descriptions, file inventories, and counts synchronized where those fields exist.
- README.md describing purpose, supported language baselines, contents, installation, inspection, usage, examples, validation, tooling prerequisites, and the relationship to the C module.
- CHANGELOG.md with a factual initial entry. Add a module-specific license or other support files when the repository's distribution contract requires them; do not create redundant boilerplate without a consumer.
- Substantive rules/*.md guidance organized into discoverable topics, with clear explanations, supported examples, and links to trustworthy references.
- examples/ containing complete, buildable demonstrations and the small amount of build and test configuration needed to verify them.
- Automated module-contract and integration coverage in locations exercised by the repository's existing test commands.

Confirm whether the current loader reads nested rule directories. Existing code has used direct rules/*.md enumeration. Prefer flat rule files when that is the established contract; never hide required guidance in an unread subdirectory. Do not refactor a shared loader merely to accommodate a new directory preference.

Add config schemas, category templates, runtime source, installation scripts, or extra docs only when a real implemented feature or established required contract needs them. The C module's broader scaffold is a reference to evaluate, not an obligation to copy. A static guidance module must not claim to enforce rules, run analysis, or install toolchains automatically.

## 3. Write useful C++ guidance

Make the guidance project-agnostic, specific to C++, and internally consistent. Cover the following topics through focused rule files and examples:

1. Language baseline and portability: inspect compiler settings, CMake or other build configuration, CI targets, standard library, target platform, and supported C++ standard before recommending features. Distinguish C++11/14/17/20/23 features and later features only when verified. Do not require the newest standard, C++ language modules, or experimental features by default. Distinguish an Augx extension module from the C++ language module feature.
2. Ownership and lifetime: RAII, values, smart-pointer ownership, observer pointers and references, resource handles, Rule of Zero/Five, copy and move behavior, exception-safe cleanup, dangling references, and borrowed-view lifetime. Prefer unique ownership when appropriate and explain when shared ownership is justified. Include string_view and span lifetime limitations and baseline requirements.
3. API and type design: const correctness, references versus pointers, explicit construction and conversions, enum class, invariants, special member functions, virtual destruction where needed, inheritance versus composition, overloads, and appropriate use of optional, variant, and expected with version labels.
4. Error handling and safety: choose exceptions or explicit error results according to project policy; explain guarantees, noexcept obligations, boundary validation, bounds, signedness, integer overflow, initialization, undefined behavior, and safe interaction with untrusted input. Treat no-exceptions environments as an explicit project constraint.
5. Standard library and algorithms: containers, iterators and invalidation, algorithms, ranges when supported, strings, allocation behavior, complexity, and choosing standard facilities before handwritten replacements. Explain tradeoffs instead of issuing universal container or performance rules.
6. Generic programming and modern features: templates, concepts when available, type traits, constexpr, forwarding, constraints, and readable diagnostics. Keep advanced techniques proportional to a demonstrated need and the consuming project's baseline.
7. Concurrency: data races, mutex ownership, scoped locking, deadlock avoidance, condition-variable predicates, thread lifetime, cancellation and jthread where supported, and the limits of atomics. Avoid unsound double-checked locking and claims of safety based only on passing tests.
8. Organization and interoperability: headers and translation units, include guards or established pragma policy, self-contained headers, the One Definition Rule, inline definitions, namespaces, C interoperability, and relevant ABI boundaries. Handle .h files according to project context rather than treating all headers as C++.
9. Build and dependencies: target-scoped CMake practices, language-standard requirements, compiler warnings, compile commands, existing package-management conventions, reproducibility, and Windows/Linux/macOS differences. Explain integrations with existing Conan or vcpkg usage without mandating either or downloading dependencies during ordinary validation.
10. Testing, tooling, security, and performance: behavior-focused tests, clang-format and clang-tidy where appropriate, sanitizers and platform limitations, fuzzing for suitable parsers, profiling before optimization, and reproducible benchmarks. Do not weaken warnings or checks to hide an example defect.

Check version-sensitive recommendations against primary references available during implementation, including the C++ Core Guidelines at https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines and official compiler, standard-library implementation, and CMake documentation. Cite relevant sources in the module documentation. Do not claim future standards or features are universally implemented. Treat embedded, real-time, game-engine, GPU, and framework-specific constraints as conditional concerns, not dependencies of this general module. Keep company marketing claims out of reusable language guidance.

## 4. Supply executable examples

Provide a small coherent set demonstrating resource ownership and cleanup, safe value/API design, an error or invalid-input path, standard-library algorithms, and concurrency with deterministic lifetime management. Examples may combine topics when this improves clarity.

Choose and state a conservative example baseline, preferably C++17 unless repository evidence supports another choice. Clearly separate examples requiring C++20 or newer, configure their targets accordingly, and document prerequisites. Every file advertised as runnable must compile and have a reproducible invocation. Mark any intentionally incorrect teaching fragment and exclude it from build targets.

Reuse existing verification infrastructure. If no suitable C++ harness exists, use a minimal self-contained CMake/CTest project or equivalent repository-consistent harness without introducing an external test dependency. Use observable results and failures that remain active in release builds. Do not rely solely on assert checks that disappear under NDEBUG.

Build outside the distributed module contents, using a temporary directory or approved test-artifacts/test-results path. Do not commit binaries, generated build trees, downloaded libraries, credentials, or machine-specific paths. Do not install a global compiler or alter system settings merely to validate guidance; document unavailable prerequisites precisely.

## 5. Integrate with the existing Augx experience

1. Make ordinary discovery, list, search, show, validate, link, list --linked, and unlink work through the canonical ID. Ensure relevant searches for cpp and C++ expose the module through existing supported metadata. Add an alias only if the repository already supports that mechanism or a verified gap requires a focused change.
2. Confirm the existing interactive module picker lists C++ and can inspect, select, and link it. Reuse dynamic discovery. Change shared UI code only for a reproduced integration gap; do not add a duplicate hard-coded catalog.
3. Inspect existing file-association or language-detection behavior. If that surface exists, integrate common C++ extensions through its established mechanism, preserving C detection and handling ambiguous headers and case-sensitive extension differences carefully. Do not introduce a new detector for this task.
4. Update the active root README language inventory, canonical module catalog, and relevant installation or module-development indexes. Confirm catalog filename casing and generator behavior on the actual filesystem. Use the established generator where appropriate, inspect its diff, and avoid unrelated catalog rewrites.
5. Recalculate character counts with the current repository implementation after content stabilizes. Respect its inclusion rules, encoding behavior, and manifest self-counting implications. Confirm all referenced files exist, paths remain inside the module, inventories are current, and distributed content is included by the root package configuration.
6. Verify existing export and mirror mechanisms consume the module correctly in disposable projects, including preservation of edited user targets under existing safeguards. Keep generated surfaces static and preserve the Beads MCP task-context contract. Do not export live task data.
7. Preserve supported Node versions, dependency policy, existing linked-module state, and other language modules. Keep the module's own version separate from the workspace release version. Do not bump VERSION or publish a package solely because a new module was added unless an applicable release requirement calls for it; if VERSION changes, run the required version synchronization workflow.

## 6. Verify behavior and protect against regressions

Start with focused checks, then run affected broader checks required by repository policy. Reuse current test tools and build scripts; do not add tests that only mirror implementation details.

Cover these observable contracts:

- Positive: metadata validates; documented rules and examples load; canonical-ID lookup and relevant searches find C++; linking and unlinking work in an isolated consumer; interactive selection and catalog output include the module; export/mirror output contains its actual guidance; runnable examples compile and produce their expected results.
- Negative: malformed metadata and missing referenced content are detected by the applicable validation path; invalid example input produces the documented failure; failed operations preserve existing consumer state; protected edited output is not silently overwritten. Reuse existing negative tests when they already prove an unchanged shared behavior.
- Boundaries: repeated linking, paths with spaces, C++ punctuation in search input, actual header/language-association boundaries if supported, version-gated examples, and absent optional tools. Verify RAII cleanup during the example's documented failure path. Concurrency examples must avoid sleep-based correctness assumptions.
- Regression: C remains independently discoverable and linkable; representative existing language modules retain their behavior; adding cpp does not duplicate catalog entries or remove prior linked modules. Add targeted coverage for any shared-code change.
- Distribution: inspect npm pack --dry-run --json or the repository's equivalent, then pack and install the artifact into an isolated consumer when supported by the existing harness. Verify the installed CLI can discover, show, and link the shipped module without reading files from the source checkout.

Run actual example compilation and execution with available supported toolchains. Record compiler identity, compiler version, standard selection, and platform. Run relevant sanitizers or analysis where available and appropriate. Separate successful local compiler checks from unavailable GCC, Clang, MSVC, operating-system, or sanitizer combinations. Automated selector tests do not establish a manual TTY session; source inspection does not establish packed-consumer behavior.

For a new regression test, demonstrate failure without the new behavior when practical using an isolated fixture or disposable checkout. Never remove user files or alter their working tree to manufacture a before/after result. Do not skip, weaken, or delete valid existing tests to obtain a passing run. Record pre-existing failures separately and explain their relevance.

## 7. Acceptance criteria

The implementation is complete only when evidence establishes that:

1. One canonical C++ module contains substantive guidance, synchronized manifests, working documentation links, a changelog, and complete examples with documented baselines.
2. The normal CLI and existing interactive path discover and use the module, and its required rule content is actually loaded.
3. Catalogs, inventories, counts, coordination records, and shipped package contents agree with the implementation.
4. Examples pass the available compiler and runtime checks, including the intentional invalid-input behavior and cleanup verification. Unsupported or unavailable environments remain explicitly unverified.
5. Relevant positive, negative, boundary, and regression checks pass; C and representative existing languages retain their workflows.
6. There are no placeholder implementations, unsupported feature claims, unnecessary runtime subsystems, unrelated changes, or generated build artifacts in the patch.
7. Required repository task updates, quality gates, and session-completion steps are satisfied. When repository instructions require committing, rebasing, syncing Beads, and pushing, perform them and verify remote parity while preserving unrelated work. Never force-push or discard user changes. State any genuine blocker accurately.

## 8. Final implementation report

Provide a compact report stating the outcome, the inspected design basis, important compatibility decisions, changed files and their purposes, and the commands needed to use the module. Include tests added or reused and a traceability matrix with columns: Requirement, Evidence or test, Path category, Expected behavior, Result.

List validation commands with their actual outcomes and material failure details. Mark omitted checks NOT RUN and unsupported claims NOT VERIFIED, with reasons. Distinguish source checks, automated integration checks, compiled examples, installed-package checks, and manual or platform-specific evidence. Do not report full completion while a required gate is failing or unexecuted.

Record remaining work through the required task tracker. For genuine residual risks or work outside scope, provide focused follow-up prompts refined once using https://raw.githubusercontent.com/mytech-today-now/prompt-refined/refs/heads/main/highest-quality-most-effective-prompt-possible.md and its current request placeholder. Return the resulting follow-up prompts with their supporting evidence; do not invent follow-ups or recursively request further refinement. Include rollback notes if shared behavior changed.

Do not use em dashes in generated content, documentation, code comments, test descriptions, summaries, or other written output. Never invent repository contents, command execution, compiler support, test results, or remote publication evidence.
```
