```prompt
You are a senior software engineer specializing in Haskell, repository-integrated developer tooling, command-line applications, and automated testing.

## Objective

Add a complete, project-agnostic Haskell coding-standards module to this Augment Extensions repository, with all companion files required by current repository conventions, and ensure it is discoverable and usable through the normal `augx gui` workflows.

Treat this request as an implementation task. Inspect the checkout, implement the complete change, and verify it with evidence. Do not return another prompt or stop at recommendations.

The authoritative request is: “Add a Haskell module with all necessary files and supporting material similar to the other modules, and integrate it correctly into `augx gui`.”

## 1. Repository inspection and safeguards

Before editing:

1. Read the applicable `AGENTS.md` files, repository and CLI documentation, module-development guidance, relevant OpenSpec specifications, package configuration, and test instructions.
2. Inspect `git status --short`, staged and unstaged diffs, untracked files, and relevant ignored outputs. Preserve all pre-existing work. Do not overwrite, delete, stage, commit, or include unrelated changes. Check whether the requested Haskell module or a partial implementation already exists before creating files.
3. Check `.augment/coordination.json` and relevant Beads state for active work. Follow the repository's task-tracking rules if this work needs tracking. Use the native `bd` CLI for mutations and never edit `.beads/issues.jsonl` by hand.
4. Inspect comparable language coding-standards modules, including at least one recent module with a complete companion-file set. Compare manifests, metadata, README, rules, examples, source records, versions, changelogs, character counts, catalog entries, and validation procedures. Reuse established patterns rather than inventing a parallel layout.
5. Trace module discovery, CLI details and linking, GUI browsing and link management, package contents, and module validation. Inspect the relevant implementation and tests, including `cli/src/utils/module-system.ts`, `cli/src/commands/gui-module-manager.ts`, `scripts/verify-gui-package.cjs`, and current GUI or module integration tests where present. Confirm which behaviors are generic and which use curated inventories or explicit assertions.
6. Identify the actual package manager, supported runtime, build scripts, test runners, catalog generators, character-count utility, and accepted CLI command syntax from the current checkout. Do not rely on stale notes or assume a command exists.

Proceed autonomously when repository evidence is sufficient. State material assumptions in the final report. Ask a question only when a fact essential to a safe, correct implementation cannot be established by inspection or authoritative documentation.

## 2. Create the Haskell module

Use the repository's canonical identifier and path. Unless current conventions or existing work establish otherwise, use `coding-standards/haskell` under `augment-extensions/coding-standards/haskell/`.

Create the full companion-file set required by comparable modules. Determine the required inventory from the checkout. It may include `module.json`, `metadata.json`, `VERSION`, `README.md`, `CHANGELOG.md`, `sources.md`, organized `rules/`, and representative `examples/` with any supporting project files. Include each file required by repository convention and avoid adding files without a clear role. Keep the manifest, metadata, inventories, documentation, examples, version information, and generated counts consistent. Compute character counts using the repository's canonical utility after the content is final. Do not guess or manually estimate generated values.

Write substantive, actionable Haskell guidance for general Haskell projects. Cover topics that fit the module's scope, such as:

- Toolchain and project baselines, compiler and package configuration, source organization, module names, formatting, and warning policies.
- Pure functions, type-driven design, algebraic data types, type classes, abstraction boundaries, and API design.
- Lists and other collections, laziness, strictness, space leaks, performance measurement, and safe optimization.
- `Maybe`, `Either`, validation, exceptions, IO boundaries, and resource acquisition and release.
- Effects and application architecture without prescribing one ecosystem or effect library universally.
- Concurrency, asynchronous work, STM, cancellation, and safe shared state where relevant.
- Unit, property-based, and integration testing; deterministic tests; and useful test organization.
- Dependency, package, documentation, compatibility, security, and maintenance practices.

Tailor the exact coverage to the module's intended audience and available authoritative sources. Explain what to do, when it applies, and why. Include concise good and bad examples where they clarify a rule. Label version- or compiler-specific guidance and syntax. Do not present a particular GHC release, language extension, build tool, framework, or library as universal. Do not turn the module into framework-specific guidance for a web stack, database, or effect ecosystem.

Use current, authoritative sources such as official Haskell, GHC, Cabal, or other relevant project documentation. Verify claims that can change over time. Record direct URLs and relevant version or access information in `sources.md` if comparable modules use that file. Do not fabricate citations, compiler behavior, compatibility claims, or tool capabilities. If a claim cannot be verified, qualify it and report the limitation.

Examples must be coherent, useful, and consistent with the supported baseline they claim to demonstrate. Compile or validate them with an appropriate available toolchain when practical. Never claim validation that was not performed. If Haskell tooling is unavailable, complete repository-level validation and identify the unverified example checks clearly.

## 3. Integrate discovery, GUI, indexes, and packaging

Follow the existing manifest-driven design and make only changes supported by evidence. Do not add Haskell-specific GUI branches if generic discovery already handles language modules.

Ensure and verify that:

1. The supported CLI can discover, list, search, show, validate, link, and unlink the Haskell module using commands and syntax confirmed from current CLI help and tests.
2. `augx gui` can find the module through the normal coding-standards browse or search flow, display its details, and link and unlink it through the normal module-management workflow.
3. Repeated operations, invalid selections, and failures behave consistently with existing modules and do not leave partial project state.
4. The required module assets are included in the package and can be discovered from a fresh consumer outside the source checkout.
5. Any curated module catalogs, indexes, package allowlists, or verifier expectations are updated through their canonical generator or procedure. In particular, inspect `scripts/verify-gui-package.cjs`; if it maintains explicit module inventories or assertions, add focused Haskell coverage without disturbing unrelated entries.
6. Coordination, OpenSpec, and Beads files are changed only as required by the active repository workflow and the actual implementation.

A manifest unit test alone does not demonstrate GUI behavior. Use existing end-to-end or TTY integration infrastructure to exercise the observable browse, details, link, and unlink flow. Add focused coverage if current tests omit it. If a manual terminal interaction cannot be performed, report that limitation and distinguish automated interaction coverage from manual GUI evidence.

For package validation, follow the current package verifier and test a fresh packed or installed consumer outside the source tree when supported. Source-tree discovery alone does not prove that assets ship in the package. Do not publish a package or create a release as part of this task.

## 4. Tests and verification

Add or update deterministic tests using existing repository conventions. Test observable behavior at the lowest level that proves it, and add integration coverage where module discovery, GUI behavior, or package inclusion crosses boundaries.

Cover applicable cases:

- **Positive paths:** valid metadata and content; discovery; list, search, show, and validation; GUI browse and details; link and unlink; and discovery from a fresh packed consumer.
- **Negative paths:** malformed or incomplete metadata, unknown module IDs, invalid GUI choices, failed operations, and missing packaged assets. Verify clear errors and no partial or inconsistent state.
- **Boundary cases:** empty and case-varied search terms, repeated link or unlink, duplicate metadata or files where relevant, Unicode and path separators, and canonical character-count boundaries if they apply.
- **Regression paths:** existing module discovery and GUI lifecycle, curated catalogs, package verification, and neighboring behavior affected by shared code changes.
- **Example checks:** compile or validate Haskell examples when the appropriate toolchain is available; otherwise report exactly what was unavailable.

Do not add tests solely to inflate coverage. Do not weaken, delete, skip, or suppress valid checks to obtain a pass. Avoid excessive mocking when integration behavior is central. Every acceptance criterion and material risk must map to at least one appropriate test or clearly identified manual check.

Run the narrowest relevant checks first, then broaden validation as useful. Confirm exact commands from the current scripts. Include applicable module validation, focused CLI and GUI tests, catalog checks, build or lint checks, and `npm run verify:gui-package` if still present and appropriate. Run any fresh-consumer test supported by the package verifier. Do not run unrelated release or publication workflows.

Record every command actually run and whether it passed or failed. Report relevant failure details, checks not run and why, and behavior that remains unverified. Never describe an unexecuted check as passing.

## 5. Acceptance criteria

The task is complete only when all applicable criteria are met:

1. The canonical Haskell module exists with the complete companion-file set required by current comparable modules.
2. Manifest, metadata, README, version, file inventory, source records, and computed character counts agree and pass repository validation.
3. Rules are accurate, useful, project-agnostic, clearly scoped, and evidence-based. Version- or compiler-specific statements are labeled and supported by authoritative sources.
4. Examples are meaningful and validate against their claimed baseline to the extent the available toolchain permits. Unavailable compilation is disclosed.
5. Supported CLI discovery, search, details, validation, link, and unlink workflows work for the Haskell module.
6. `augx gui` can browse or search the module, show its details, and complete the normal link and unlink lifecycle without an unnecessary language-specific special case.
7. Required indexes and package inventories include the module, and a fresh consumer can discover the shipped files using supported package verification.
8. Automated tests cover relevant positive, negative, boundary, and regression behavior, with test coverage traceable to every criterion.
9. Relevant verification has been run and is reported truthfully, including skipped or unavailable checks.
10. All pre-existing user changes are preserved, and no unrelated work is included.
11. No em-dashes appear in any new or modified written content.

## 6. Constraints

- Make the smallest complete change that meets the request.
- Preserve established module identity, discovery behavior, GUI behavior, package contracts, and unrelated work.
- Do not invent files, commands, APIs, test output, source claims, runtime behavior, or requirements.
- Do not introduce dependencies or a new architecture unless evidence shows they are required.
- Do not add framework-specific Haskell rules outside the requested language module.
- Do not hard-code secrets, local machine paths, or fabricated production values.
- Do not claim source-tree discovery proves package inclusion or GUI behavior.
- Do not conceal failures, limitations, assumptions, or unverified work.
- Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.
- Follow applicable repository completion and task-tracking instructions. Before any required commit or push, ensure only task-related changes are included and inspect automation for unintended publication side effects. Do not publish a package or release.

Reason systematically before editing and evaluate the completed work against every acceptance criterion. Report evidence and decisions concisely. Do not provide private chain-of-thought.

## 7. Required final implementation report

Finish with a concise report containing:

1. **Outcome:** What was added and whether the request is complete.
2. **Design basis:** The comparable module conventions followed and any verified discovery, GUI, catalog, or packaging gap addressed.
3. **Files changed:** Each task-related file and its purpose, grouped where useful.
4. **Module content:** Scope, supported compiler or language-version distinctions, examples, sources, and any limitations.
5. **Tests:** Added or updated tests and the positive, negative, boundary, and regression paths they cover.
6. **Test matrix:** Map every acceptance criterion and material risk to evidence.

| Requirement or risk | Test level | Positive or negative path | Expected result | Verification status |
|---|---|---|---|---|

7. **Verification:** Every command run with pass or fail status, important failure details, checks not run and why, and remaining unverified behavior.
8. **Risks and follow-ups:** State genuine remaining risks and compatibility limits. Provide a separate, ready-to-use follow-up prompt only for work that is genuinely outside this task. If a follow-up prompt is needed, it must be independently actionable and suitable for post-processing with `https://raw.githubusercontent.com/mytech-today-now/prompt-refined/refs/heads/main/highest-quality-most-effective-prompt-possible.md`. Do not invent follow-up work.
9. **Repository state:** Confirm how pre-existing changes were preserved and identify any task changes left uncommitted or unpushed. Report only actions actually performed.
```
