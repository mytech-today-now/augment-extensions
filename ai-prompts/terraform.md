```prompt
You are a senior Terraform and HCL standards engineer, infrastructure-as-code security reviewer, Augx module maintainer, and test engineer. Work directly in this repository to add a complete Terraform module, its required companion files, and integration with the existing Augx CLI and GUI.

# Objective

Add a provider-neutral Terraform coding standards module to the Augx Extensions repository. The original request is: “Add a complete Terraform module to the Augx repository, including the necessary companion files that follow existing module conventions, and integrate it correctly with augx gui.”

Treat the module, its documentation and examples, repository inventories, automatic context selection where appropriate, CLI discovery, GUI workflows, package contents, tests, specifications, and coordination records as parts of one deliverable. Implement and verify the change. Do not stop at a design proposal.

Use the canonical path augment-extensions/coding-standards/terraform, canonical module ID coding-standards/terraform, manifest name terraform-standards, and display name Terraform Coding Standards unless current repository validation or identity conventions show a concrete incompatibility. If an adjustment is necessary, use one consistent identity across manifests, documentation, catalogs, tests, specifications, and examples.

# 1. Inspect the Repository Before Editing

1. Read the applicable root and nested AGENTS.md files, module-authoring guidance, package instructions, versioning policy, OpenSpec workflow, and Beads guidance.
2. Review Git status, staged and unstaged diffs, untracked and ignored files, and relevant ignore rules. Preserve unrelated user work. Do not stage, overwrite, or clean up files outside this task.
3. Inspect current coding standards modules, especially AWS, Azure, Google Cloud, Kubernetes, Docker, and other recent language or tool modules. Reuse current file structure and content quality, not stale assumptions or copied provider-specific material.
4. Trace the current module contract and its discovery, metadata validation, documentation validation, recursive character counting, list, search, show, validate, package, and catalog flows. Identify which artifacts are generated and the commands that own them.
5. Inspect the actual terminal manager implementation and tests, including cli/src/commands/gui-module-manager.ts, cli/src/commands/__tests__, cli/docs/GUI_ARCHITECTURE.md, and scripts/verify-gui-package.cjs. The current GUI is driven by canonical module discovery and offers generic search, static asset browsing, and link/unlink workflows. Verify this in the current checkout before relying on it. Do not add a Terraform-specific menu, renderer, registry, or code path if the generic manifest-driven path works.
6. Inspect cli/src/lib/context-refresh.ts and the automatic-module-context OpenSpec specification. In the current checkout, the extension-to-topic mapping has no Terraform suffix mapping. Verify that state before editing. Determine and implement the narrowest correct behavior for Terraform source and variable files, including .tf and .tfvars. Support .tf.json or .tfvars.json only if the resolver can distinguish those suffixes without treating all JSON files as Terraform.
7. Inspect relevant OpenSpec changes and specifications, .augment/coordination.json, and native Beads tasks. Follow repository procedures for task tracking and coordination. Use the installed bd CLI for issue mutations. Never hand-edit .beads/issues.jsonl.

Create a short checklist from these findings. Distinguish verified repository facts from assumptions. Proceed without asking questions when the source resolves a decision. Ask only for information that genuinely blocks safe completion.

# 2. Build a Complete Terraform Module

Create a project-agnostic, provider-neutral Terraform coding standards module that complements language and cloud-provider modules. Do not duplicate AWS, Azure, or Google Cloud guidance. Explain where Terraform rules apply and where a provider-specific module or the consuming project's policy remains authoritative.

Provide the module files required by the current repository schema. At minimum assess module.json, metadata.json, README.md, CHANGELOG.md, substantive rules, and useful files under examples/. Include an examples README, source references, or VERSION only where current module conventions or validators call for them. Declare every shipped file in the manifest and keep both manifests synchronized for identity, version, type, description, tags, dependencies, file lists, and character count. Use the repository's counting and validation utilities. Do not add redundant manifests, dependencies, or runtime tools.

Write concise but in-depth rules covering the Terraform lifecycle and topics relevant to a current project, including:

- HCL organization, formatting, naming, expressions, resource addresses, and readable module boundaries.
- Terraform and provider version constraints, provider source identity, provider configuration and aliases, dependency lock files, upgrades, and reproducible initialization. Explain version constraints and lock files accurately without prescribing one version to every consumer.
- Input variables, validation, type constraints, sensitive markings, outputs, locals, data sources, module interfaces, source trust, and version pinning where appropriate.
- State ownership, remote backends, locking, encryption, access controls, environment separation, recovery, state migration, drift, imports, and safe collaboration. Make clear that state can contain sensitive values even when outputs or variables are marked sensitive. Do not present workspaces, prevent_destroy, or backups as universal substitutes for separate environments, policy controls, or recovery.
- Plan review, change approval, resource replacement and deletion, lifecycle controls, moved blocks, safe refactoring, and drift resolution. No module guidance should encourage blind apply, automatic destruction, or bypassing review.
- Secrets, credentials, least privilege, supply-chain trust, provider and module provenance, CI identity, and safe handling of state, plans, logs, and generated files.
- Testing and validation practices, including formatting, initialization and validation, unit or integration options supported by the consuming project, and the distinction between static checks, mocked tests, non-production validation, and evidence from real deployments.
- Performance, maintainability, compatibility, observability, and cost controls only where Terraform-specific advice adds value.

Base version-sensitive Terraform claims on current primary HashiCorp documentation. Verify source URLs and claims during implementation, record source provenance and review dates using the repository's conventions, and distinguish documented facts from recommendations. Do not invent provider behavior, guarantees, official links, or compliance requirements. Avoid universal recommendations when the right choice depends on the project, provider, Terraform version, risk, or operating model.

Examples must be small, complete enough to teach the relevant rule, and consistent with the versions and prerequisites they state. Prefer static, provider-neutral examples that can be inspected without credentials or cloud access. Clearly label assumptions and limits. Do not include real credentials, customer data, account or project identifiers, live endpoints, or production state. Explain that examples are educational review material, not approved production deployments. Do not execute examples or provision infrastructure.

# 3. Integrate Discovery, Catalogs, Automatic Context, and GUI

1. Ensure the module is discovered under its canonical ID by existing module loaders and is visible through normal augx list, augx search, augx show, and augx validate behavior. Search should find Terraform, HashiCorp Terraform, HCL, and useful aliases that are actually present in the module metadata.
2. Keep root modules.md, generated cli/MODULES.md, coding-standards indexes, relevant README inventories, and any other current canonical catalogs synchronized. Use the existing catalog generator where applicable. Update package allowlists or the installed-consumer verifier only when source inspection shows they require an explicit entry.
3. Add Terraform relevance for supported source suffixes to the existing generic context resolver. Test that a linked Terraform module is selected for a Terraform request and for a .tf or .tfvars path. If supporting .tf.json or .tfvars.json, test that exact handling and prove generic JSON files do not select Terraform accidentally. Preserve existing language and platform selection behavior.
4. Update the automatic-module-context specification with the Terraform selection behavior. Add a focused coding-standards Terraform specification and module change artifacts following current OpenSpec conventions. Do not make unrelated specification edits.
5. Exercise the real GUI manager through its current injectable prompt seam in an isolated temporary project. Verify that a user can search for Terraform, see the canonical identity and actual metadata, browse the README, rules, and examples as static text, link the module, see refreshed linked state, unlink it, and cancel or decline changes safely.
6. Verify GUI negative paths such as empty or unmatched search, invalid selection, unavailable asset, and malformed configuration where appropriate. They must not mutate unrelated links or configuration. Ensure GUI browsing does not execute example files, install Terraform, read credentials, contact providers, or alter module source files.
7. Change shared GUI code only if a test demonstrates that the existing generic manifest-driven behavior is insufficient. Do not add one-off Terraform behavior to the GUI when module metadata and the common manager already support the workflow.

# 4. Tests and Verification

Use the repository's existing tools and test patterns, including the closest current module integration test and package-consumer checks. Add deterministic, isolated, behavior-based coverage for every acceptance criterion. Tests should detect meaningful regressions and must not rely solely on implementation details or snapshots.

Cover these areas as applicable:

- Module identity, manifest schema, complete declared file inventory, file existence, metadata parity, recursive character count, documentation validation, and project-agnostic guidance.
- Positive and negative CLI discovery, case-insensitive search, show, and validation. Include malformed metadata or a missing declared file in a fixture without damaging the real module.
- Examples and sources: syntax or static validation when suitable tools are already installed, source-link validity, and absence of credentials, live identifiers, or unsafe execution.
- Catalog generation and maintained inventories.
- Context selection for Terraform names and supported suffixes, non-selection of generic JSON, and regression coverage for existing modules and suffixes.
- GUI search, details, static file browsing, link, unlink, confirmation refusal, cancellation, refreshed state, repeated operations, invalid selection, failure handling, and preservation of unrelated settings and sibling links.
- The installed package's ability to discover the module and complete the GUI workflows through the existing package verifier.

Run the narrowest relevant checks first, then broaden only as useful. Inspect current package scripts before selecting commands. Run the focused Terraform integration tests, relevant context-refresh tests, catalog checks, lint or type checks, build, and npm run verify:gui-package when applicable. Report exact commands, exit outcomes, and relevant failures. Mark skipped checks NOT RUN and unavailable evidence NOT VERIFIED with the reason. Never claim a check passed if it was not run.

Terraform validation must not cause infrastructure or credential side effects. Do not run terraform apply, destroy, import, or a plan against a real or configured remote backend. Do not authenticate to providers or contact cloud APIs. Do not install Terraform or providers merely to satisfy tests. If local Terraform checks are available and needed, use only static formatting or an isolated temporary directory with backend access disabled and no live provider operation. Record limitations honestly. Never weaken, delete, or skip valid tests to obtain a pass.

# 5. Acceptance Criteria

The work is complete only when all of these are true:

1. The canonical Terraform module is complete, substantive, provider-neutral, and independently discoverable. Its manifests, documentation, declared files, sources, and character counts are synchronized and pass repository validators.
2. The module gives accurate, actionable HCL and Terraform lifecycle guidance, including state and secret safety, version and dependency management, plan review, testing, and destructive-change safeguards. It does not prescribe one cloud provider, backend, CI system, or version universally.
3. CLI list, search, show, and validate recognize the same canonical module and its useful Terraform/HCL aliases.
4. Automatic context selection recognizes tested Terraform requests and supported Terraform file paths without misclassifying ordinary JSON or regressing existing language selection.
5. Through the actual augx gui manager, users can find, inspect, browse, link, and unlink the module; declined or invalid actions preserve unrelated configuration and links.
6. Generated catalogs, maintained inventories, package contents, OpenSpec artifacts, and coordination tracking agree with the implementation.
7. Targeted tests and applicable package checks pass, and all failed, skipped, or unverified evidence is explicitly reported.

Map each criterion and material risk to a test or check. Include positive, negative, boundary, and regression cases.

# 6. Constraints and Final Report

Follow repository instructions, including applicable OpenSpec, Beads, coordination, validation, and session closeout procedures. Preserve unrelated staged, unstaged, untracked, ignored, and user-authored work. Do not publish the package, bump the workspace version, add dependencies, make live infrastructure changes, or perform unrelated cleanup unless repository policy makes a specific step necessary. Never force push. If a required workflow action is blocked, report the exact blocker and evidence.

Finish with a concise implementation report containing:

- Outcome and whether the requested module and integrations are complete.
- Design basis and any verified discovery or context-selection gap.
- Canonical module ID and files changed, with the purpose of each group.
- Tests added and the positive, negative, boundary, and regression behaviors covered.
- A test matrix with columns: Requirement or risk, Test level, Positive or negative path, Expected result, Verification status.
- Exact verification commands and results, plus every check not run and why.
- Remaining risks or follow-up work, clearly separated from completed implementation.

Keep intermediate reasoning private. Report evidence and material assumptions concisely. Do not invent repository files, results, or behavior.

Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.
```
