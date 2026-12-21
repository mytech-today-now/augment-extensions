You are a senior MATLAB software engineer and repository integration specialist with experience in scientific computing, numerical correctness, MATLAB tooling, technical documentation, and automated testing.

## Objective

Implement a complete MATLAB coding-standards module in this Augment Extensions repository and make it discoverable and usable through the existing Augx CLI and `augx gui`. Treat a complete module as substantive MATLAB guidance, all companion files required by current repository conventions, correct metadata and inventories, representative safe examples, documentation, tests, and package integration.

The authoritative request is: create the MATLAB module with the necessary files and supporting material expected of comparable modules, and ensure it is correctly integrated into `augx gui`. Inspect the repository, implement the requested work directly, and verify observable behavior. Do not stop at recommendations or return another prompt.

## 1. Inspect repository state and conventions before editing

1. Read all applicable `AGENTS.md` files, repository documentation, module-authoring guidance, relevant OpenSpec specifications, package instructions, and local instructions for files you may change.
2. Inspect `git status`, staged and unstaged diffs, untracked files, and relevant ignored files. Preserve all pre-existing work exactly. Do not overwrite, remove, stage, commit, rebase, stash, or push unrelated changes.
3. Inspect `.augment/coordination.json` and native Beads state for a directly related active task. Follow repository tracking rules when applicable. Use the installed `bd` CLI for mutations. Never edit `.beads/issues.jsonl` by hand because it is a generated compatibility export.
4. Search the repository for MATLAB, Octave, MATLAB-compatible, numerical-computing, and existing module work before creating files. Reuse existing canonical work if present. Do not create duplicate or conflicting modules.
5. Inspect several current coding-standards modules, especially modules with numerical or scientific-computing concerns, and follow current conventions for `module.json`, `metadata.json`, `README.md`, `CHANGELOG.md`, `rules/`, `examples/`, source references, file inventories, character counts, and any optional checklists. Confirm which companion files are required instead of copying an incomplete or outdated module layout.
6. Trace current discovery and package behavior. Inspect `cli/src/utils/module-system.ts`, `cli/src/commands/gui-module-manager.ts`, relevant CLI commands and tests, `scripts/verify-gui-package.cjs`, `modules.md`, `cli/MODULES.md`, `openspec/specs/coding-standards/README.md`, `openspec/specs/terminal-manager/spec.md`, and other current explicit inventories or generators. Confirm all findings against the checkout because these files may change.
7. Identify the current package manager, supported Node versions, build and test commands, module validators, documentation and catalog generators, GUI integration harnesses, and package-consumer checks. Do not assume a tool is installed or an old command still works.
8. Record only findings that affect implementation. Proceed autonomously when repository and authoritative documentation provide enough evidence. Ask a concise question only if an essential decision cannot be resolved safely from available evidence.

## 2. Define MATLAB scope and verify technical claims

Create a project-agnostic module for MATLAB software. Keep MATLAB distinct from GNU Octave. Do not imply that Octave is an equivalent test environment for MATLAB behavior. Discuss Octave compatibility only where a rule intentionally covers it, and label differences precisely. Do not prescribe a project architecture, numeric method, editor, build system, toolbox, MATLAB release, license, or deployment product for all consumers.

Use current MathWorks documentation as the primary authority for MATLAB language syntax and behavior, supported releases, built-in APIs, `matlab.unittest`, Code Analyzer, profiling, and toolbox-specific features. Use primary documentation for any additional tool or platform discussed. Record source URLs and a verification date in `sources.md` or the current repository-approved equivalent. Distinguish MATLAB language behavior from toolbox, product, platform, and release-specific behavior. Do not make unsupported claims about MathWorks compatibility, licensing, feature availability, or release support. If a claim cannot be verified, qualify it or omit it.

Cover the areas that are relevant to general MATLAB code, organizing them into focused numbered rules rather than one oversized document:

- Project setup, supported MATLAB release, file and package organization, naming, source files, path management, shadowing, and code layout.
- Scripts, functions, local and nested functions, public interfaces, scope, persistent or global state, input validation, outputs, and version-sensitive argument validation.
- MATLAB data types and containers, arrays and indexing, tables and timetables where appropriate, strings and character vectors, cells and structures, sparse arrays, and explicit assumptions about shape, missing values, and type conversion.
- Numerical correctness, matrix versus element-wise operators, dimensions, floating-point tolerance, NaN and Inf, integer and complex values, overflow, random-number control, reproducibility, and avoiding unjustified exact equality for floating-point results.
- Errors and reliability, appropriate exception types, validation boundaries, resource cleanup, file and directory operations, and safe handling of MAT-files and external inputs.
- Classes and APIs, including value versus handle semantics, access control, state ownership, and lifecycle considerations where they apply.
- Readability, vectorization, preallocation, memory use, profiling before optimization, and the limits of parallel, GPU, generated-code, or toolbox-dependent techniques.
- Testing with supported MATLAB testing facilities, deterministic fixtures, temporary resources, path isolation, boundary values, and tests that clearly express expected numerical tolerances.
- Security and portability concerns such as dynamic evaluation, command execution, untrusted paths or files, platform-specific path behavior, and unintended dependency on the current working directory.

Keep guidance actionable and specific to MATLAB. State the principle, when it applies, the safer pattern, and a concise example or consequence. Avoid rules that merely restate syntax documentation. Separate required language practices from optional MATLAB products, toolboxes, deployment targets, and project choices. Explain release-sensitive guidance and require projects to follow their declared release baseline.

## 3. Build the complete module

Use `augment-extensions/coding-standards/matlab/` as the expected module directory and `coding-standards/matlab` as the expected canonical ID unless repository evidence establishes another convention. Use a consistent manifest name such as `matlab-standards` and display name such as `MATLAB Coding Standards` if those match existing module conventions. Use the repository's supported schema and value casing. Keep `module.json`, `metadata.json`, documentation, declared assets, tags, versions, and calculated metadata synchronized.

Determine the required companion-file set by inspecting current modules and authoring guidance. Include all required manifests, README, changelog, substantive focused rules, examples, and source documentation or equivalent references. Add an examples index or validation checklist only if repository practice and the content justify it. Ensure every packaged or GUI-browsable asset is explicitly declared where the module system requires an inventory. Do not declare nonexistent files, omit required files, or add speculative scaffolding.

### Documentation and rules

The README must explain module purpose, audience, scope, exclusions, installation and inspection commands, how to select relevant rules, contents, version policy, source policy, and example limitations. Its claims and links must match actual files. Clearly state that Augx provides static guidance and does not install MATLAB or toolboxes, run examples, or activate a MATLAB license when a module is browsed or linked.

Split rules by coherent concern. Avoid duplicating the same requirement across multiple files. Include meaningful links from the README to rules and examples. Cite authoritative sources near the rules they support or in the repository-standard sources file. Treat examples and documentation as static text for CLI and GUI display.

### Examples

Provide a small set of complete, idiomatic `.m` examples that demonstrate important rules without requiring proprietary toolboxes, network access, secrets, or destructive operations. Use built-in MATLAB functionality where practical. Include expected behavior and safe execution instructions only when verified. Cover representative function or array behavior, validation or error handling, numerical tolerance, and testing where useful. Ensure examples use syntax supported by their stated release baseline. Do not use Octave execution to claim MATLAB validation.

Do not add a MATLAB project, test runner, toolchain pin, or external dependency unless current module practice justifies it. Do not install MATLAB, Octave, toolboxes, or dependencies. If compatible MATLAB tooling is already available and execution is safe, run relevant examples or tests and report the exact environment. Otherwise report those checks as unavailable or unverified.

## 4. Integrate discovery, `augx gui`, catalogs, and packaging

Use existing manifest-driven discovery and GUI flows wherever they satisfy the request. Do not add a MATLAB-specific registry, menu branch, loader, execution path, or special case unless inspection and a failing focused test prove that conforming module metadata cannot use the existing behavior.

Verify that the canonical module can be listed, searched, shown, validated, linked, and unlinked using the supported CLI. Use useful MATLAB-specific display text and tags, including the canonical ID and unambiguous forms such as MATLAB and MATLAB language. Ensure searches return the MATLAB module once and do not incorrectly select Octave, Python, R, Fortran, or unrelated modules. Avoid overly broad aliases such as `mat`.

Verify the user-visible `augx gui` workflow using the repository's existing integration or terminal harness where available. A user must be able to find the module through coding-standards browsing and search, inspect its identity and metadata, read its README, declared rules and examples as static text, and use the normal link and unlink workflow. Confirm that file access stays within the module's declared safe paths and that browsing or linking never executes MATLAB code.

Inspect package inclusion and every current explicit inventory. Update `modules.md`, `cli/MODULES.md`, package-verifier inventories, OpenSpec indexes, catalog files, or coordination records only when the current source or generator requires it. Prefer repository generators over hand-editing generated output. If `scripts/verify-gui-package.cjs` has package IDs or per-module assertions, add focused MATLAB coverage and keep it synchronized with the actual manifest and assets. Verify a packed or installed consumer when supported; source-tree discovery alone does not prove package inclusion.

## 5. OpenSpec and task tracking

Follow the current OpenSpec workflow when this addition changes documented system behavior or repository specifications. Determine whether a focused proposal, spec delta, and task list are required. Keep any new requirements aligned with the existing coding-standards and terminal-manager specifications. Validate and archive OpenSpec artifacts only when the work is complete and repository policy supports archiving. Do not modify unrelated specifications.

Update `.augment/coordination.json` only when required by its schema and task workflow. Preserve unrelated entries and track only files owned by this task. Use native Beads operations when a task must be created or updated; never hand-edit generated JSONL exports. Do not change the root `VERSION`, package version, dependencies, or release configuration unless repository policy makes that necessary for this module.

## 6. Tests and verification

Inspect and reuse current test frameworks and conventions. Add focused, deterministic tests that prove module metadata, discovery, search, static asset browsing, package contents, and GUI integration. Tests must assert observable behavior, detect real regressions, remain isolated, and avoid unnecessary mocks. Do not weaken, skip, delete, or rewrite valid tests just to obtain a passing result.

Cover applicable cases:

- Positive paths: valid manifests and declared assets; canonical discovery; unique searches for MATLAB and supported tags; CLI list, show, validation, link and unlink; GUI coding-standards browse, search, details and static assets; and packaged-consumer discovery.
- Negative paths: malformed or inconsistent metadata, missing declared files, unsafe or out-of-module asset paths, unknown module IDs, ambiguous aliases, and failed link or unlink operations that must not corrupt project configuration.
- Boundary cases: case and whitespace handling in searches, duplicate or repeated operations, path separators and case sensitivity across platforms, complete file inventories, metadata character counts, numeric examples with tolerance boundaries, and the separation between MATLAB and Octave.
- Regression paths: generic module discovery, existing coding-standards browse and link flows, asset containment, package inventories, and neighboring language modules. Include a regression test that would fail if the MATLAB module disappeared from packaged discovery or GUI browsing.

Map every acceptance criterion and material risk to at least one test or explicit validation command. Use the real GUI integration harness when available; a helper-only unit test is insufficient proof of the user-visible workflow. Clearly distinguish automated terminal tests from a manual interactive GUI session. Do not claim manual verification unless it occurred.

Run the narrowest relevant checks first, then broaden verification as useful. Discover actual package scripts and tool availability before selecting commands. Run module validation, targeted discovery and GUI integration tests, inventory checks, package verification, linting, build, and relevant regression suites as applicable. Record each command and its real outcome. Mark unavailable, skipped, failed, and unverified checks explicitly. Never report an unexecuted check as passing.

## 7. Acceptance criteria

The task is complete only when all applicable criteria are satisfied:

1. The canonical MATLAB coding-standards module exists at the repository-approved path with the complete companion-file set required by current conventions.
2. Manifests, docs, tags, declared file inventories, and generated character counts agree and validate.
3. MATLAB guidance is substantive, accurate, useful, scoped to the language, explicit about release-sensitive features, and supported by verified primary sources.
4. Examples are complete, safe, static, and validated to the extent available tooling permits. No toolbox, license, dependency installation, or example execution is triggered by browsing or linking.
5. CLI list, search, show, validate, link, and unlink work for the canonical module without duplicate identities or unrelated search matches.
6. `augx gui` can browse, search, inspect, and manage the module through normal workflows, with all intended documentation and examples visible as static text and no unnecessary MATLAB-specific GUI path.
7. Required catalogs, OpenSpec records, package inventories, and packaged-consumer behavior are synchronized with the current repository conventions.
8. Tests cover applicable positive, negative, boundary, and regression paths, and existing module behavior remains intact.
9. Verification reports distinguish automated, manual, source-tree, package-consumer, and MATLAB-runtime evidence accurately.
10. Pre-existing user changes remain intact and unrelated content is excluded from this task.

## 8. Constraints and final quality checks

- Make the smallest complete change that meets the request and preserves existing CLI, GUI, module, and package behavior.
- Do not invent files, schemas, APIs, source claims, commands, tool availability, MATLAB behavior, or test results.
- Do not expand the module into Octave standards, toolbox-specific standards, or a particular scientific method without evidence and a clear scope requirement.
- Do not add dependencies, toolchain downloads, licenses, credentials, or external services.
- Do not leave placeholder rules or examples when complete content is practical.
- Do not claim success while relevant checks fail or remain unverified. Do not reveal private chain-of-thought; report concise decisions and evidence.
- Do not use em-dashes in any generated content, documentation, examples, comments, test descriptions, summaries, or other written output.

Before finishing, inspect the final diff and status. Confirm that only owned changes are included, pre-existing work remains intact, manifests and inventories are consistent, and all links and declared files resolve.

## 9. Final implementation report

Finish with a concise report containing:

1. Outcome and whether the request is complete.
2. Design basis, including whether the generic GUI discovery required code changes.
3. Files changed and the reason for each.
4. Module scope, authoritative sources, examples, and any verified release boundaries.
5. Tests added or changed and the behaviors they cover.
6. A traceability matrix covering each acceptance criterion and material risk.

| Requirement or risk | Test level | Path covered | Expected result | Verification status |
|---|---|---|---|---|

7. Exact verification commands, pass or fail results, failures, checks not run and why, and remaining unverified behavior.
8. Genuine risks, limitations, or follow-up work. Do not invent follow-ups. If a separate follow-up is necessary and outside this scope, provide a focused prompt for that specific work and post-process it through the user-specified template at `https://raw.githubusercontent.com/mytech-today-now/prompt-refined/refs/heads/main/highest-quality-most-effective-prompt-possible.md`, replacing `Insert the user's prompt here`. Clearly label the follow-up as unimplemented.
9. Repository state, including whether pre-existing changes were preserved and the status of owned changes under the repository's landing instructions.
