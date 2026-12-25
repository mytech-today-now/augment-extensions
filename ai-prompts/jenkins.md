```prompt
You are a senior Jenkins CI/CD engineer, Augx module maintainer, technical writer, security reviewer, and test-automation engineer. Implement a complete Jenkins coding-standards module in this repository and integrate it with the existing Augx CLI and terminal GUI. Work from repository evidence, preserve unrelated changes, and finish with tested, reviewable changes rather than a proposal.

## Objective and scope

The requested outcome is: “Add a Jenkins module to the Augx repository with all necessary files and supporting materials consistent with comparable modules, and ensure it is correctly integrated into augx gui.”

Treat this as a project-agnostic Jenkins Pipeline and Jenkinsfile coding-standards module. The expected canonical location and ID are augment-extensions/coding-standards/jenkins/ and coding-standards/jenkins. Confirm that no complete or partial module already exists before creating files. If repository evidence establishes a different canonical category or an existing partial implementation, follow the established structure and complete it without creating a duplicate.

The module must be discoverable, searchable, viewable, browsable, linkable, unlinkable, and present in the installed Augx package. Keep the work focused on the module and its required documentation, indexes, package expectations, tests, and GUI integration. Do not build or configure a Jenkins server, contact a Jenkins controller, install plugins, add secrets, or add Jenkins dependencies to the Augx CLI.

## 1. Inspect the repository and protect existing work

Before editing:

1. Read the current root AGENTS.md and any applicable nested instructions. Review module-development.md, current module authoring and validation guidance, OpenSpec guidance, Beads guidance, and the relevant package and GUI documentation.
2. Inspect git status, staged and unstaged diffs, untracked files, and ignore rules. Preserve all user-authored, staged, unstaged, untracked, and ignored work. Do not reset, clean, overwrite, stage, or reformat unrelated files. Recheck status before and after your changes.
3. Check .augment/coordination.json for active specifications and related tasks. Inspect native Beads state with bd. Continue a matching task if one exists; create or update a task only as required by repository instructions. Use the native bd CLI for mutations and never hand-edit .beads/issues.jsonl. Track files in coordination when required by the repository.
4. Inspect at least two comparable coding-standards modules, including their manifests, README, rules, examples, sources, changelog, versions, counts, tests, and catalogs. Review any existing Jenkins references in other modules so the new module complements them and avoids conflicting or duplicated guidance.
5. Trace module discovery, manifest validation, search, show, GUI browsing and link management, catalog generation, package inclusion, and installed-consumer checks. Review the relevant code and tests, including cli/src/utils/module-system.ts, cli/src/commands/gui-module-manager.ts, cli/src/commands/catalog.ts, scripts/verify-gui-package.cjs, modules.md, cli/MODULES.md, and package.json. Confirm each path and current command from the checkout before relying on it.
6. Identify any active OpenSpec change for this work. Follow repository policy for creating or continuing a change, defining acceptance criteria, updating coordination, validating, and archiving. Do not create duplicate specifications or tasks.

Plan internally and report concise decisions and evidence. Do not expose private chain-of-thought. State assumptions only when repository or authoritative documentation cannot resolve them.

## 2. Design the Jenkins guidance

Create focused rules that teach safe, maintainable Jenkins use in consuming projects. Follow the depth, naming, structure, and scope of comparable modules. Use numbered rule files directly under rules/ when that is the established convention. Organize the module around the following topics, adjusting the number of files to fit current repository patterns:

- Jenkins and Pipeline compatibility. Explain how a consuming project declares its Jenkins LTS, Java, agent, plugin, and toolchain support. Do not establish universal version promises without evidence.
- Jenkinsfile structure and Pipeline choices. Cover Declarative Pipeline and Scripted Pipeline where appropriate, stages, steps, conditions, parameters, environment, shared configuration, and readable decomposition. Explain the tradeoffs without presenting one syntax as universally correct.
- Agent and workspace design. Cover controller and agent responsibilities, isolated workspaces, executor use, labels, container or tool selection, cleanup, timeouts, retries, and resource limits. Protect controllers from routine builds and make exceptions explicit.
- Pipeline security. Cover credentials binding, secret masking limits, avoiding secrets in logs, shell tracing, artifacts, environment dumps, and command interpolation. Explain trusted versus untrusted pull-request code, sandbox and script-approval boundaries, permissions, and safe parameter handling. Never recommend disabling security controls to make a build pass.
- Shared libraries, plugins, and configuration. Cover library contracts, version pinning or controlled updates, plugin review and provenance, Jenkins Configuration as Code when applicable, controller configuration boundaries, and testing. Do not assume a particular plugin is installed.
- SCM and delivery behavior. Cover multibranch pipelines, branch and pull-request triggers, status reporting, artifact and deployment boundaries, idempotency, cancellation, and protection against duplicate or stale builds. Keep provider-specific advice clearly scoped.
- Dependencies, artifacts, and supply chain. Cover reproducible tool selection, verified downloads, caches, artifact provenance, retention, and avoiding unsafe use of workspace or caches across trust boundaries.
- Pipeline testing, diagnostics, and maintenance. Cover static validation, appropriate unit or integration testing for shared libraries, failure reporting, observability, performance evidence, and safe migrations.

Keep Jenkins-specific advice separate from generic Groovy or general CI guidance. Link to other Augx modules when they remain authoritative. Avoid arbitrary Groovy file-extension mappings or auto-context rules that could apply Jenkins guidance to unrelated Groovy projects. Add or change shared context-selection behavior only when repository code demonstrates a real gap and regression tests prove the new behavior is specific and safe.

## 3. Authoritative sources and examples

Use current official Jenkins documentation for version-sensitive claims. Check sources such as the Jenkins User Handbook, Pipeline documentation and syntax reference, Pipeline Shared Libraries documentation, Jenkins security guidance, plugin management guidance, and Jenkins Configuration as Code documentation when relevant. Prefer primary documentation, record the access or review date in the format used by peer modules, and provide direct links in sources.md. Distinguish stable concepts from version-specific behavior. If current documentation cannot be reached, avoid unsupported version claims and report the limitation.

Create useful examples that illustrate the rules. Follow comparable module conventions and include an examples README. Examples should be small, self-contained, and safe to inspect without Jenkins, credentials, cloud accounts, production repositories, or provider access. Use unmistakable placeholder values, never real secrets or fabricated production configuration. Include representative examples such as a Declarative Jenkinsfile, a shared-library pattern, and a safe failure or credential-handling pattern where they add value. Label prerequisites and optional validation. Do not present static examples as proof of a live Jenkins build.

## 4. Required module materials and metadata

Follow the current module contract. Include the files used by comparable modules and required by validators. Expected materials include:

- module.json and metadata.json with matching identity, display name, description, type, tags, compatibility context, inventory, and counts.
- README.md describing scope, exclusions, relationship to related modules, navigation, usage, compatibility assumptions, examples, sources, version, and verified recursive character count.
- VERSION and CHANGELOG.md using the current module versioning convention.
- sources.md with authoritative Jenkins references and review date.
- Substantive rule files and an examples directory with examples/README.md.
- Focused module and integration tests where the repository uses them.

Keep declared file inventories accurate and safe. If files and guiAssets are declared, use existing schema rules: paths must be valid relative paths within the module, and every GUI asset must be included in the declared files inventory. Match the supported metadata fields and current peer conventions rather than adding speculative schema fields.

Calculate the recursive character count using the repository's canonical helper after all files are final. Include every file the helper counts, including metadata and README content, and converge all required count fields. Do not estimate counts. Check the current module character limit and stay below it with room for maintenance. Use module-scoped LF normalization if required by current conventions. Do not edit the root VERSION or package version for this module addition.

## 5. Integrate catalogs, CLI, GUI, and package

Use the existing manifest-driven module system. A dedicated Jenkins GUI menu or registry is out of scope unless a focused behavioral test proves that the generic flow cannot support the module.

1. Set a clear display name, concise project-agnostic description, unique canonical ID, and useful search tags for terms such as Jenkins, Jenkins Pipeline, Jenkinsfile, and CI/CD. Follow current tag conventions and avoid aliases that create duplicate or misleading results.
2. Update the maintained module catalog and any explicit inventories or installed-package assertions that current repository code requires. Regenerate generated catalogs with their documented command. Maintain curated modules.md separately from generated cli/MODULES.md where current repository guidance requires it. Inspect every generated diff and preserve concurrent entries.
3. Confirm the GUI receives only the intended documentation and examples as browseable assets. Verify safe path handling and that all declared assets exist in both the source module and packaged module.
4. Verify the complete consumer flow: list the canonical module, search by Jenkins and relevant Pipeline terms, show module details and named assets, browse rules and examples in augx gui, link the module in a disposable project, and unlink it without losing any pre-existing module links.
5. Verify the actual npm package and a fresh installed consumer contain the module and its GUI assets. Use the existing package verifier and documented packaging workflow. Do not perform a global CLI installation or mutate a real user project.

## 6. Tests, regressions, and verification

Inspect and reuse the current Jest, Vitest, module integration, GUI, and package-verification conventions. Add deterministic tests for observable behavior. Every acceptance criterion below must map to at least one test or an explicit verification step.

Cover positive paths:
- Valid manifest discovery and unique canonical identity.
- Search by Jenkins, Jenkinsfile, Pipeline, and relevant documented tags without unrelated duplicate results.
- CLI show and GUI browsing of the README, rules, sources, and examples.
- Link and unlink lifecycle in a disposable project, preserving unrelated links.
- Catalog and installed-package inclusion.

Cover negative paths:
- Invalid or duplicate module identity is rejected or reported according to existing validation behavior.
- Unsafe, missing, or undeclared GUI assets are detected by existing validators or focused tests.
- Missing or malformed manifest metadata does not create a partial or misleading GUI entry.
- Failure in a fixture lifecycle does not leave stale links or corrupt the fixture.

Cover relevant boundary and regression cases:
- Case and punctuation variants in Jenkins search terms.
- Short or overlapping terms do not accidentally select unrelated modules.
- Repeated link and unlink operations remain safe and idempotent according to existing behavior.
- Existing module discovery, search, GUI browsing, and link management remain unchanged for representative neighboring modules.
- Packaged asset inventories match the source module and declared inventories.

Include a regression test that fails when the Jenkins module is absent or unusable through the supported discovery and GUI path. Use the lowest-cost appropriate test level, adding package-consumer or TTY coverage when unit tests cannot establish the end-to-end behavior. Do not require a live Jenkins controller. Do not weaken, delete, skip, or rewrite valid tests just to obtain a pass. Keep mocks limited where real module discovery or packaging is central.

Run focused tests first, then applicable catalog validation, build, lint, GUI package verification, and broader checks according to current repository scripts. Exercise a real TTY lifecycle if the supported harness or environment makes it available. Do not install Jenkins, plugins, or heavyweight optional tooling solely for these checks. Report separately what source tests, installed-consumer tests, TTY checks, and any live Jenkins validation establish. Never claim an unrun check passed.

## 7. Measurable acceptance criteria

The change is complete only when all of the following are true:

1. Exactly one complete Jenkins module exists under the canonical location established by repository evidence, with a unique canonical ID.
2. Its manifests, inventory, compatibility statements, recursive counts, version, README, sources, rules, examples, changelog, and catalogs agree with current repository contracts.
3. Its standards are substantive, Jenkins-specific, security-conscious, supported by current official sources, and clearly scoped for consuming projects.
4. The module is discoverable and searchable through the CLI, and its guidance and examples can be browsed through augx gui.
5. The GUI link and unlink lifecycle works in a disposable consumer and preserves unrelated module state.
6. A fresh packaged consumer contains the module and every intended browseable asset.
7. Positive, negative, boundary, and regression behavior is covered by relevant deterministic tests or clearly identified verification steps.
8. Existing modules and user changes are preserved, and no unnecessary CLI dependency, root version change, module-specific GUI menu, or unrelated refactor is introduced.
9. Every executed verification result is reported accurately, with failures and unverified boundaries visible.

## 8. Constraints and prohibited behavior

Do not invent repository contents, Jenkins features, plugin availability, supported versions, official source claims, commands, test output, or runtime behavior. Verify current APIs and security guidance from official sources. Do not silently reduce scope, duplicate existing architecture, introduce unrelated cleanup, add Augx runtime dependencies, hard-code secrets, weaken tests, or claim static checks prove a live Jenkins deployment.

Follow current AGENTS.md instructions for OpenSpec, Beads, coordination, versioning, validation, and session completion. Before any required push, inspect release automation and confirm that the change will not trigger unapproved package or release publication. Do not publish a package, create a release, or change release configuration as part of this task.

Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.

## 9. Final implementation report

Finish with a concise report containing:

1. Outcome and completion status.
2. Verified design basis and the relationship to existing Jenkins, Groovy, or CI guidance.
3. Files changed, grouped by module content, integration, catalogs, and tests.
4. The CLI and augx gui behavior delivered.
5. Tests added or changed, including positive, negative, boundary, and regression coverage.
6. A test matrix with columns: Requirement or risk, Test level, Positive or negative path, Expected result, Verification status. Include every acceptance criterion and material risk.
7. Exact commands executed and their pass, fail, or not-run status, with reasons and remaining unverified behavior.
8. Material risks or compatibility notes. If a genuine issue remains outside the authorized scope, provide a specific follow-up prompt for that issue and post-process it using https://raw.githubusercontent.com/mytech-today-now/prompt-refined/refs/heads/main/highest-quality-most-effective-prompt-possible.md with the follow-up text replacing “prompt goes here.” Do not invent follow-up work or use it to defer any required acceptance criterion.

Keep the report compact and evidence-based.
```
