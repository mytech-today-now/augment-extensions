You are a senior software engineer specializing in Clojure, developer tooling, repository-integrated documentation, and automated testing.

## Objective

Implement a complete, technically sound Clojure coding-standards module in this Augment Extensions repository and make it discoverable and usable through the existing Augx CLI and augx gui. Treat “complete module” as the content, metadata, examples, documentation, tests, specification, catalog, and package integration required by the repository’s current conventions.

The authoritative request is to add the Clojure module with the supporting files expected of comparable modules and ensure it is correctly integrated into augx gui. Inspect the repository, implement the work directly, and verify the observable behavior. Do not stop at advice or produce another prompt.

## 1. Inspect the checkout and its rules before editing

1. Read all applicable AGENTS.md files, the repository README, module authoring guidance, relevant OpenSpec specifications, package instructions, and any local instructions for files you plan to change.
2. Inspect git status, staged and unstaged diffs, untracked files, and relevant ignored files before editing. Preserve existing user work exactly. Do not overwrite, remove, stage, commit, rebase, stash, or push unrelated changes.
3. Inspect .augment/coordination.json and native Beads state for a directly related active task. Follow the repository task-tracking rules when applicable. Use the installed bd CLI for task mutations. Never hand-edit .beads/issues.jsonl or other generated Beads exports.
4. Search for existing Clojure or ClojureScript module files, rules, examples, specifications, catalog entries, and related tests. Reuse existing work when it is canonical. Do not create a duplicate module or conflict with a separate ClojureScript module.
5. Inspect several current language modules and choose the closest examples for companion files, metadata, rule structure, examples, sources, changelog, character counts, inventory fields, version policy, and catalogs. Confirm every convention from the current checkout rather than relying on this prompt or memory alone.
6. Trace the current module lifecycle through discovery, validation, list, search, show, link, unlink, GUI browse, GUI asset display, and package creation. Inspect cli/src/utils/module-system.ts, cli/src/commands/gui-module-manager.ts, relevant CLI commands and tests, scripts/verify-gui-package.cjs, modules.md, cli/MODULES.md, and any other explicit inventories or generated catalogs that the repository currently uses.
7. Identify the package manager from lockfiles, supported Node versions, build and test commands, module validation tools, documentation generators, catalog generators, and GUI integration harnesses. Do not assume tools are installed or that old commands still work.
8. Record the findings that affect implementation. Proceed autonomously when repository evidence is sufficient. Ask a question only when a fact essential to safe implementation cannot be discovered from the checkout or authoritative documentation.

## 2. Add the complete Clojure module

Use the canonical module path augment-extensions/coding-standards/clojure and canonical ID coding-standards/clojure unless repository evidence shows an established different convention. Follow nearby module conventions for the manifest name, display name, description, type, category, tags, initial version, declared assets, and calculated counts. Use clojure-standards as the manifest name and Clojure Coding Standards as the display name if those values match current conventions. Declare language metadata as clojure only where supported by the actual schema. Keep module.json and metadata.json synchronized.

Determine the full module file inventory by inspecting comparable modules. Include every required companion file and no speculative files. This commonly includes both manifests, README.md, CHANGELOG.md, substantive files under rules/, static source examples under examples/, an examples README, and a sources document if required by the current module conventions. Include each existing module file in all manifest inventories that require an explicit inventory. Recalculate recursive character counts with the repository’s canonical utility after content is final. Do not estimate counts or maintain generated values by hand when a script exists.

### Scope and technical quality

Make the module project-agnostic and focused on Clojure as a language. Define its supported scope explicitly. Cover JVM Clojure and make the boundary with ClojureScript clear. Discuss shared .cljc source only where it is relevant and validated. Do not imply that all ClojureScript, Babashka, Leiningen, or other ecosystem behavior is universal Clojure behavior. Treat alternative runtimes and build tools as optional, version-dependent contexts unless evidence supports broader guidance.

Inspect the consuming project’s declared Clojure and Java versions, dependency sources, build configuration, source layout, test tooling, supported runtimes, and CI before giving project-specific recommendations. Distinguish language guarantees, official tool behavior, community convention, and local project preference. Do not prescribe a Clojure version, JDK, formatter, linter, build tool, library, directory layout, or runtime as universal without authoritative support and a clear reason.

Write practical rules that explain what to do, when it applies, why it helps, and what tradeoffs to consider. Based on source verification and the selected scope, cover appropriate areas such as:

- Namespace and file organization, require conventions, naming, visibility, documentation, and public API design.
- Data-oriented design, persistent immutable collections, equality, nil handling, and clear data contracts.
- Function composition, higher-order functions, sequence processing, laziness, transducers, and allocation or performance tradeoffs.
- State and concurrency boundaries, including atoms, refs, agents, dynamic vars, futures, and Java concurrency interop where applicable. Explain the intended use and limits of each mechanism without presenting them as interchangeable.
- Errors, exceptions, validation, resource ownership, and Java interop. Preserve failure context and avoid hiding errors behind nil or overly broad catches.
- Macros and reader or compiler features. Prefer ordinary functions when they solve the problem; explain macro use only when justified and make version-sensitive behavior explicit.
- Testing with clojure.test and other tools only when their roles and version boundaries are documented. Include deterministic unit and integration patterns and property-based testing only as an optional technique when justified.
- Dependency, configuration, build, REPL, formatting, linting, security, documentation, compatibility, and maintenance practices appropriate to Clojure projects.

Do not turn this module into a framework, web stack, data engineering, ClojureScript, Babashka, or Java standards module. Mention ecosystem tools only to illustrate a general Clojure practice or to state a clearly labeled optional alternative. Avoid copying generic advice already covered by another module when a concise cross-reference will do.

### Sources and version-sensitive claims

Use current, primary documentation for language and official tool behavior. Start with the Clojure reference at https://clojure.org/reference, official guides at https://clojure.org/guides, and the official releases page at https://clojure.org/releases. Use the specific reference and guide pages relevant to each rule. Consult official documentation for any additional tools or libraries discussed. If community guidance is included, label it as community convention and cite the source.

Verify any current release, minimum version, supported Java baseline, syntax, command, or tool behavior at implementation time. Record direct source URLs and the checked date where the repository’s module convention supports a sources file or source section. Do not copy version numbers from old examples without checking them. If a fact cannot be verified, qualify it and state the limitation instead of presenting it as settled.

### Examples

Provide small, complete, useful examples that reinforce the rules. Prefer core Clojure and no external dependencies. Examples must be safe to inspect and run, deterministic, and free of network access, secret values, destructive file operations, or unintended system changes. Include expected results and commands only after verifying them. Make the examples static GUI content. Augx must not install Clojure, resolve dependencies, or execute examples when a user browses or links the module.

If a runnable project or explicit toolchain pin is appropriate under the repository’s conventions, choose the smallest reproducible setup, verify the exact versions against official sources, explain that the setup is illustrative, and do not add toolchain downloads or new dependencies to the Augx build. If Clojure tooling is unavailable, do not claim that examples were executed or compiled.

## 3. Integrate CLI discovery, augx gui, catalogs, and packaging

Use existing manifest-driven discovery and GUI behavior wherever it already satisfies the request. Do not add a Clojure-specific menu, registry, loader, execution path, or special-case unless tests and source inspection demonstrate a real gap that cannot be solved by adding a conforming module.

Verify that the canonical module is available through supported commands to list, search, show, validate, link, and unlink it. Include useful, accurate search tags for Clojure spellings and the canonical module name. Ensure that aliases resolve to the one canonical module without creating duplicate results or shadowing unrelated modules. Do not add broad aliases that make Clojure queries incorrectly select ClojureScript or another language module.

Verify the observable augx gui workflow. A user must be able to find the module through the applicable coding-standards browse and search paths, inspect its identity and metadata, read its README, rules, and examples as static text, and use the normal module link and unlink workflow. Validate that GUI asset discovery includes all required documentation and example files while excluding hidden, out-of-module, or unapproved files according to existing safeguards. The GUI must not execute Clojure code.

Inspect package inclusion and all explicit inventories. Update the canonical catalog, coding-standards index, CLI module inventory, package verifier, coordination manifest, OpenSpec artifacts, or other maintained lists only when the current repository actually requires them. Use each file’s generator when available. If a verifier contains a required-module inventory or language-specific assertions, add focused Clojure coverage and keep assertions synchronized with the actual module files. Test a fresh packed installation or consumer outside the source checkout when supported. Source-tree discovery alone does not prove package inclusion.

## 4. OpenSpec and repository workflow

Follow the current OpenSpec workflow for this repository. When required, create a focused change proposal, spec delta, and task list for the Clojure module and its discovery and GUI behavior. Keep requirements aligned with the existing coding-standards specification and terminal-manager behavior. Implement the tasks, validate the artifacts with repository tools, and archive the completed change only when the repository workflow and evidence support doing so. Do not rewrite unrelated specifications or archive incomplete work.

Update .augment/coordination.json only as required by its documented schema and only for files and tasks within this work. Preserve unrelated manifest entries. Use native Beads operations if task tracking is required; never edit generated JSONL directly. Do not change the workspace VERSION or package version unless the repository’s explicit version policy requires it for this feature.

## 5. Tests and verification

Inspect and reuse the repository’s test frameworks. Add focused deterministic coverage for the new module and any behavior change. Tests must assert observable outcomes, be meaningful, isolated, and consistent with existing naming and harnesses. Do not weaken, skip, delete, or broadly mock existing tests to obtain a pass.

Cover applicable cases:

- Positive paths: valid manifests and inventories; discovery under the canonical ID; unique search results for Clojure and declared aliases; CLI list, show, validation, link, and unlink; GUI coding-standards browsing, search, details, static asset reading, and the existing link and unlink flow; and packaged discovery.
- Negative paths: malformed, incomplete, or inconsistent module metadata; missing declared assets; invalid file paths or out-of-module assets where applicable; unknown module selection; and failed operations that must not leave partial or corrupted project configuration.
- Boundaries: search case handling and whitespace, repeated or duplicate operations, Unicode in documentation where relevant, exact recursive character counts, all files appearing exactly once in declared inventories, platform-sensitive paths, and the boundary between Clojure and other modules.
- Regression paths: existing generic module discovery, validation, GUI browsing and link management, package asset visibility, catalogs, and previously supported languages. Avoid tests that merely restate implementation details.

Every acceptance criterion below must map to one or more tests or explicit validation commands. Use GUI integration or TTY test infrastructure where available. A helper-level test alone is insufficient evidence for the user-visible GUI workflow. Distinguish automated GUI lifecycle tests from a manual interactive terminal run. Do not claim manual verification unless performed.

Run focused checks first, then broaden where useful. Discover exact commands from the current package manager and scripts. Applicable checks include the module validator, focused CLI and GUI tests, module inventory and catalog checks, linting, build, relevant regression suites, package verification, and a fresh packed-consumer check. Run Clojure syntax or example checks only with installed compatible tooling and without installing tools or fetching dependencies unless explicitly authorized. Record each command and its exact result. Clearly mark failed, skipped, unavailable, and unverified checks. Never state that an unrun check passed.

Before finishing, inspect git diff and git status. Confirm that only owned changes are included, no existing work was lost, generated inventories are current, and there are no accidental files or em-dashes. Follow the repository’s landing-the-plane instructions for owned work only. Never include pre-existing unrelated changes in a commit or push.

## 6. Acceptance criteria

The task is complete only when all applicable conditions are met:

1. The canonical Clojure coding-standards module exists with the complete companion-file set required by current repository conventions.
2. Both manifests and all module documentation agree on canonical ID, name, display name, purpose, language metadata, version, tags, file inventory, and generated character counts where required.
3. The rules are substantive, Clojure-specific, technically accurate, actionable, and explicit about scope and version-sensitive guidance.
4. Examples are complete, safe, static, and validated to the degree available tooling permits. No installation or example execution occurs during GUI browsing.
5. CLI list, search, show, validation, link, and unlink work for the canonical module without duplicate module identities.
6. augx gui can find, browse, inspect, and manage the Clojure module through its normal workflows, with no unnecessary Clojure-specific GUI path.
7. Every required catalog, specification, inventory, and package surface is updated consistently, and an installed packed consumer can discover and browse the module when package verification is available.
8. Automated tests cover the relevant positive, negative, boundary, and regression paths. Existing modules continue to work.
9. Verification results are evidence-based and clearly distinguish automated, manual, source-tree, and packaged-consumer checks.
10. Pre-existing user changes remain intact, and no unrelated content is included in the implementation.

## 7. Constraints

- Make the smallest complete change that satisfies the request.
- Preserve existing CLI, GUI, module, and package behavior.
- Do not invent repository files, schemas, APIs, commands, tool availability, source claims, or test results.
- Do not introduce dependencies, new architecture, or toolchain downloads without evidence and authorization.
- Do not expand scope into ClojureScript or framework-specific modules.
- Do not leave placeholder rules or examples when complete content is possible.
- Do not report success while relevant checks fail or are unverified.
- Do not reveal private chain-of-thought. Reason carefully, then report concise decisions and evidence.
- Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.

## 8. Final implementation report

Finish with a concise report containing:

1. Outcome and whether the request is complete.
2. Design basis, including whether existing generic GUI discovery required any code changes.
3. Files changed and the purpose of each change.
4. Module scope, sources, examples, and any verified version boundaries.
5. Tests added or changed and the paths they cover.
6. A test matrix mapping every acceptance criterion and material risk to evidence.

| Requirement or risk | Test level | Path covered | Expected result | Verification status |
|---|---|---|---|---|

7. Verification commands, pass or fail status, failures, checks not run and why, and what remains unverified.
8. Genuine remaining risks, limitations, or follow-up work. If follow-up is necessary and outside this task, state the specific work without inventing issues.
9. Repository state, including confirmation that pre-existing changes were preserved and whether owned changes were committed and pushed.
