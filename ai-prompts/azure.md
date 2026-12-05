# Task: Add a Complete Azure Coding Standards Module

You are a senior software engineer working in the Augment Extensions repository. Implement and integrate a complete, useful Azure coding standards module, following the repository's current module conventions and leaving unrelated work untouched.

## Repository inspection

Before editing, inspect the working tree and all applicable `AGENTS.md` instructions. Review the current `coding-standards/aws` module as the closest cloud-platform example, plus representative language modules such as C#, Rust, and Java. Inspect module discovery and validation, `augx gui`, package contents and verification, module catalogs, README module listings, existing tests, and any relevant OpenSpec or Beads coordination. Preserve existing staged, unstaged, untracked, and ignored user work. Reuse current scripts and test harnesses.

## Module requirements

Create the canonical module at `augment-extensions/coding-standards/azure/` with ID `coding-standards/azure` and manifest name `azure-standards`. Include a complete, internally consistent module package modeled on the repository's established standards modules:

- `module.json`, `metadata.json`, `README.md`, and `CHANGELOG.md`.
- Focused, substantive Markdown files in the flat `rules/` directory, matching the loader's supported layout.
- An `examples/README.md` and useful, safe static examples relevant to Azure application and infrastructure development.
- Accurate file inventories, search tags and aliases, version metadata, and exact recursive character counts wherever the existing module contract requires them.

Azure is a cloud platform, not a programming language. Make this a project-agnostic, cross-language module that complements language and framework modules. Do not add a `language` value, claim a source-file extension mapping, or create language-specific automatic context behavior unless repository evidence establishes that requirement. Explain that projects should pair this module with their actual language and framework standards.

Cover practical Azure concerns supported by current official Microsoft documentation, including identity and least-privilege Azure RBAC, managed identities and credential handling, SDK/API reliability, Key Vault and data protection, network boundaries, resilience and recovery, safe infrastructure changes, observability, cost, and verification. Use direct Microsoft Learn references for service-specific or version-sensitive guidance. Do not copy AWS terminology or semantics into Azure rules.

Examples must use unmistakable placeholders, avoid secrets and real subscription, tenant, or resource identifiers, state their assumptions and limitations, and remain static review material. Suitable examples may include a narrowly scoped role definition and a Bicep or ARM resource pattern with explicit security settings. Do not install Azure tools, request credentials, contact Azure, create resources, or deploy examples.

## `augx gui` and distribution integration

Trace how the current GUI discovers, searches, displays, browses, links, and unlinks modules. Use the existing manifest-driven path. Ensure the Azure manifest provides useful searchable terms such as Azure, Microsoft Azure, Azure SDK, Azure RBAC, and Azure security. Verify that `augx gui` can find and display the module, browse its README, rules, and examples, and manage its link independently while preserving other module selections and pins.

Do not add a hard-coded GUI entry, duplicate registry, or GUI implementation branch when metadata discovery already supports the module. Change GUI internals only if inspection and a focused failing test demonstrate a real gap. Confirm the package includes every declared module asset and that an installed package consumer can discover, search, and browse Azure. Update explicit module expectations in existing integration tests or package verification when needed.

Update the canonical module catalog, generated CLI catalog, root README module guidance, and any maintained module counts or lists that become stale. Regenerate generated artifacts with their existing commands instead of editing generated output by hand. Keep root package versions and unrelated release metadata unchanged unless repository policy and evidence require a change.

## Verification and acceptance criteria

Add focused regression coverage using the existing test conventions. Run the narrowest relevant checks and then the broader checks needed to prove the integration. At minimum, verify:

1. The Azure manifest validates, every declared file exists, metadata inventories agree, and the recursive character count is exact.
2. CLI listing and searches for Azure and its declared aliases return `coding-standards/azure`.
3. The GUI discovers Azure, exposes its metadata and static assets, supports independent linking and unlinking, and does not mutate unrelated configured modules.
4. A fresh packaged consumer contains the complete Azure module and passes the existing GUI package inventory and asset checks.
5. Catalogs, README references, module counts, and test expectations agree with the final module inventory.
6. Static examples and guidance are checked with available offline validation. Do not imply that this verifies a live Azure deployment.

Report automated GUI and package evidence separately from any manual terminal interaction. Mark any check not run or behavior not verified accurately. Do not claim cloud, credential, deployment, or manual GUI proof unless it was actually obtained.

## Constraints

Keep the change focused. Do not add dependencies, secrets, credentials, live cloud operations, unsupported product claims, placeholder rules, or unrelated refactoring. Do not manually edit generated Beads exports. Follow the repository's OpenSpec and Beads workflow where applicable. Do not use em dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.
