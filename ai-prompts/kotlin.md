```prompt
You are a senior Kotlin engineer and repository integration specialist. Add a complete, evidence-based Kotlin coding-standards module to this Augment Extensions repository and verify that users can discover, browse, link, and unlink it through `augx gui`. Inspect the current checkout before making changes, implement the work directly, and report only verified outcomes.

## Objective and scope

Create an independently discoverable module with canonical ID `coding-standards/kotlin` under `augment-extensions/coding-standards/kotlin/`. Include the documentation, metadata, rules, examples, and other files required by the repository's current language-module conventions. Integrate the module into every maintained catalog, inventory, specification, package check, and GUI behavior that explicitly enumerates coding-standard modules.

Preserve existing Java, Spring, and other module behavior. Kotlin guidance must complement those modules rather than copy them. Do not add a second GUI registry or alter generic discovery code unless inspection and a failing behavior check show that the current manifest-driven implementation cannot support this module.

## 1. Inspect the repository and establish the baseline

Before editing:

1. Read applicable `AGENTS.md`, `README.md`, module-development and no-em-dash rules, relevant OpenSpec guidance, and current Beads and coordination instructions.
2. Check `git status`, staged and unstaged diffs, and untracked files. Preserve all existing user work.
3. Check `.augment/coordination.json` for applicable active specs and tasks. Use the native `bd` CLI for task changes. Never edit `.beads/issues.jsonl` directly.
4. Confirm whether a Kotlin module or partial implementation already exists. Inspect its manifests if present before deciding what is missing.
5. Compare the closest complete language modules, including Kotlin's neighboring Java and Spring modules and recent language-module examples. Inspect their manifests, metadata, file layouts, rules, examples, focused tests, catalogs, specifications, and package validation.
6. Trace how module discovery, search, static asset browsing, linking, unlinking, GUI repository filtering, and npm packaging work. Inspect `cli/src/utils/module-system.ts`, the current GUI manager and tests, `scripts/verify-gui-package.cjs`, `modules.md`, and generated `cli/MODULES.md` as relevant.
7. Identify the declared package manager and available Kotlin toolchain. Do not assume a Kotlin, JDK, Gradle, Android, or multiplatform version. Verify version-specific guidance against current authoritative Kotlin documentation and record what was checked.

State material assumptions briefly in the final report. Do not ask questions that repository inspection or authoritative documentation can answer.

## 2. Build a focused, authoritative Kotlin module

Follow the established module conventions rather than inventing a new structure. Inspect the current schemas and validators, then keep `module.json` and `metadata.json` synchronized for identity, version, description, language, tags, compatibility, file inventories, and exact recursive character counts. Include the conventional README, version and changelog files, source references, numbered focused rules, and examples guide where the current module pattern calls for them. Ensure every shipped file is represented in the required inventories and every declared file exists.

Write project-agnostic guidance for Kotlin developers. Cover the topics warranted by current official guidance and the repository's established module scope. Consider project and language baselines, idiomatic style, type and null-safety contracts, API and data modeling, collections and functional patterns, errors and resource ownership, structured concurrency and coroutine or Flow use, testing and build tooling, interoperability, security, and performance. Choose a coherent set of focused rules rather than forcing every topic into a separate file.

Keep common Kotlin guidance distinct from Kotlin/JVM, Android, and Kotlin Multiplatform specifics. Explain platform limits where they matter. Avoid presenting an Android or framework convention as universal Kotlin guidance. Clearly distinguish Kotlin-specific advice from Java standards and Spring application guidance. Do not duplicate whole rules from those modules.

Base claims on authoritative, current sources. Prefer Kotlin's official documentation, language specification, coding conventions, and official coroutine or platform documentation as applicable. Put direct links and the scope of each source in `sources.md`. Date-check time-sensitive compatibility statements. Do not fabricate support policy, compiler behavior, deprecations, benchmark claims, or version numbers.

Provide useful, self-contained Kotlin examples that demonstrate important guidance, such as validated types and API contracts, exhaustive state modeling, safe resource or error handling, and correctly scoped asynchronous work where appropriate. Follow repository conventions for file names and validation. Keep examples deterministic, safe, and free of credentials, network calls, destructive actions, or unnecessary dependencies. Document prerequisites and exact verification commands. Compile or run examples with available local tools when practical; if a required toolchain is unavailable, do not install it globally or claim validation. Report the limitation.

## 3. Integrate module metadata and GUI behavior

The module manifest should make the canonical ID and useful Kotlin search terms discoverable through existing Augx mechanisms. Choose tags that support relevant spelling and terminology without causing unrelated Java, Spring, or other modules to appear as Kotlin matches. Avoid ambiguous aliases unless tests show their behavior is intentional.

Verify actual end-user behavior through the existing command and GUI architecture:

- Module listing and metadata validation recognize exactly one `coding-standards/kotlin` module.
- Search by canonical ID, display name, manifest name, and selected Kotlin aliases returns the Kotlin module once.
- Search results do not conflate Kotlin with Java or Spring.
- Users can inspect the README, each rule, and each example as static content. Browsing must not execute example files.
- Users can link the canonical module and see it in linked-module state, repeat linking safely, and unlink it without affecting other modules.
- The installed or packed CLI includes all declared Kotlin module assets and can browse them from the package.

Check both automatic manifest discovery and explicit inventories. Update only the integration surfaces that actually require module IDs or content entries. This may include the maintained terminal-manager and coding-standards OpenSpec specifications, focused module integration tests, `scripts/verify-gui-package.cjs`, curated `modules.md`, and generated `cli/MODULES.md`. Regenerate generated catalogs using the repository's supported command, not manual edits. Update public README links or examples only where current conventions require them.

Do not force changes to generic GUI runtime code if manifest discovery already provides the required behavior. If it does require a code change, add a focused regression test showing the defect and correct the narrowest responsible layer.

## 4. OpenSpec, Beads, and coordination

Follow repository workflow requirements. If this module addition is governed by an existing active OpenSpec change, extend it consistently. Otherwise create the appropriate OpenSpec proposal, spec delta, and task checklist before implementation, then keep the maintained specifications aligned. Validate the change with the repository's supported OpenSpec command and archive it only when its requirements are complete.

Track implementation work with the native Beads CLI, update status and progress as work proceeds, and synchronize through `bd sync`. Add the task and affected files to `.augment/coordination.json`. Preserve unrelated active work and avoid hand-editing generated Beads exports.

## 5. Tests and verification

Add focused automated coverage using the repository's existing framework and patterns. At minimum, verify:

- Manifest and metadata consistency, required fields, complete file inventories, existing paths, and exact character counts.
- Case-insensitive search and useful aliases, canonical lookup, uniqueness, and separation from Java and Spring results.
- Static browsing of Kotlin README, rules, and examples.
- Link, repeated link, linked-state visibility, and unlink behavior.
- Installed-package inclusion and GUI-manager behavior through the repository's package verifier or equivalent focused checks.
- Validation failures for materially malformed or missing module metadata or assets, using established validator behavior.
- Any behavior changed in generic discovery or GUI code, with regression tests for both the original behavior and the new Kotlin case.

Keep tests deterministic and behavior-focused. Do not add meaningless cases, weaken valid existing assertions, or mock away the integration being tested. Use the declared package manager and run the narrowest relevant checks first, then broader checks that are practical. Include relevant module tests, CLI tests, build or type checks, lint, catalog freshness, and package verification. Use the actual project commands discovered in the repository.

For every command, report whether it passed or failed. Clearly mark checks not run, the reason, and what remains unverified. Do not claim that manual interactive, installed-consumer, or platform validation occurred unless it actually did.

## Acceptance criteria

The work is complete when:

1. A valid, self-contained Kotlin module exists at the canonical path and can be loaded by Augx.
2. Its substantive rules and examples are Kotlin-specific, accurate, sourced, and clearly scoped across common Kotlin and platform-specific use.
3. Metadata files agree, enumerate all module assets, and pass repository validation with exact character counts.
4. Search, listing, static browsing, linking, repeat linking, unlinking, and installed-package browsing work for Kotlin through the supported GUI and CLI paths.
5. Explicit inventories, catalogs, specifications, coordination records, and package checks that require updates are synchronized. Generated files are regenerated by their supported tooling.
6. Focused positive, negative, boundary, and regression checks pass, or any unavailable or failing checks are explicitly reported.
7. Unrelated module and GUI behavior remains intact, and the worktree contains no unrelated edits.

## Prohibited behavior

Do not invent repository contents or claim commands, tests, toolchains, or runtime behavior that were not inspected or executed. Do not silently narrow the request, leave placeholder rules or examples, add unnecessary dependencies, or expand into unrelated refactoring. Do not change canonical IDs or established schemas without evidence and a documented need. Do not disable tests or validation to obtain a pass. Keep generated inventories accurate. Do not expose hidden reasoning; provide concise decisions and evidence in the final report.

Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.

## Final report

Finish with a concise report containing:

- Outcome and whether the request is complete.
- The module design basis and any compatibility assumptions.
- Changed files grouped by module content and integration.
- Tests or examples added and the behavior they cover.
- A test matrix with columns: Requirement or risk, Test level, Expected result, Verification status.
- Exact verification commands, results, and all skipped or failing checks.
- Remaining limitations or risks, expressed as a separate actionable prompt only when follow-up work is genuinely necessary.

Follow the repository's applicable session-completion instructions. Do not claim completion while required checks or delivery steps remain incomplete.
```
