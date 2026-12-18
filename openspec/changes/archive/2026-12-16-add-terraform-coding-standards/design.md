# Design

## Context

See proposal.md for motivation. The existing module loader discovers module.json files recursively under augment-extensions, validates declared relative files, and calculates character counts across every file in a module directory. The generic GUI searches canonical metadata and displays contained README, rule, and example files without executing them. The npm package already includes augment-extensions, while scripts/verify-gui-package.cjs has a curated expectation list for installed consumers.

Automatic context selection lives in cli/src/lib/context-refresh.ts. It tokenizes prompt file paths and maps path.extname values to language terms. There is no Terraform mapping. Since path.extname returns .json for both .tf.json and .tfvars.json, those suffixes need an explicit full-path suffix check. The focused context tests are in tests/automatic-module-context.test.ts. The Google Cloud module integration test provides the current source-level GUI prompt-seam pattern.

## Repository Findings Checklist

- [x] Confirmed the canonical Terraform module directory is absent.
- [x] Confirmed module discovery, metadata validation, declared-file validation, recursive counting, and documentation validation are implemented in the shared module system.
- [x] Confirmed the GUI already has manifest-driven search, metadata display, contained static asset browsing, and link/unlink workflows.
- [x] Confirmed the installed-package verifier requires explicit module and GUI expectations.
- [x] Confirmed package.json already includes augment-extensions in its package file list.
- [x] Confirmed Terraform source suffixes are absent from context-refresh selection and compound Terraform JSON suffixes currently resolve only as .json.
- [x] Confirmed the coding-standards OpenSpec index and root inventories need maintained entries; cli/MODULES.md is generated from discovered modules.
- [x] Confirmed Terraform is not installed in the current environment.

## Goals / Non-Goals

**Goals:**

- Add the canonical provider-neutral module with synchronized manifests, exact shipped inventory, reviewed primary references, and static examples.
- Select the linked Terraform module for explicit Terraform and HCL work and for .tf, .tfvars, .tf.json, and .tfvars.json paths without treating generic JSON as Terraform.
- Prove source and installed-package discovery, validation, search, GUI browsing, and safe link management.
- Keep maintained and generated catalogs, OpenSpec, Beads, and coordination records aligned.

**Non-Goals:**

- Add a Terraform-specific GUI menu, registry, renderer, installer, or execution path.
- Require a provider, backend, Terraform version, CI system, or cloud.
- Run Terraform, initialize a backend, install providers, access credentials, or provision infrastructure.
- Change the root workspace version or publish the npm package.

## Decisions

### Use the existing manifest-driven module and GUI contract

The module will use canonical ID coding-standards/terraform and include an explicit module.json files inventory. metadata.json will mirror identity fields, tags, dependencies, categorized file lists, and the exact recursive character count. README, CHANGELOG, sources, rules, and examples will be declared and counted. No GUI production code will change unless a focused behavior test demonstrates that the existing manager cannot expose one of these files.

**Alternative considered:** Add Terraform-specific GUI dispatch or rendering. The existing manager already searches metadata and presents contained files as static text, so a one-off branch would duplicate working behavior and make packaged consumers harder to maintain.

### Add exact Terraform suffix relevance

Map .tf and .tfvars in the existing extension terms. Before path.extname lookup, recognize case-insensitive paths ending exactly in .tf.json or .tfvars.json. Do not map .json. Tests will cover positive Terraform and HCL requests, every supported suffix, case variants, unrelated JSON, and existing nearby language suffixes.

**Alternative considered:** Map every JSON suffix to Terraform. That would misclassify ordinary JSON configuration and violate the resolver's evidence boundary.

### Keep examples provider-neutral and inert

Examples will show input types, validation, locals, outputs, and non-secret variable values using only configuration that does not need an external provider or cloud account. State, provider aliases, locking, remote backends, plan review, and lifecycle controls will be explained with explicitly illustrative fragments in rules. Examples and GUI browsing will remain static.

**Alternative considered:** Add a provider-specific resource example. That would narrow a cross-provider module and introduce provider installation or credentials as a misleading prerequisite.

### Base version-sensitive rules on dated HashiCorp sources

sources.md will record the official HashiCorp Developer URLs and a review date of 2026-12-16. Rules will separate Terraform-documented behavior from project recommendations. They will describe provider constraints separately from .terraform.lock.hcl, note that the lock file records provider selections rather than module versions, and explain that sensitive markings redact display but do not remove values from state or plan files.

**Alternative considered:** Copy rules from cloud-provider modules. Their service-specific assumptions do not establish Terraform language or state behavior.

### Validate the module without infrastructure side effects

The focused integration test will exercise module discovery, metadata parity, exact inventories, recursive counts, aliases, CLI list/search/show/validate, fixture failure paths, and the actual GUI prompt seam in a disposable project. The package verifier will exercise the installed consumer and GUI. Context tests will cover exact suffix behavior and regression cases. Existing catalog and OpenSpec commands will verify generated outputs and contracts.

Terraform CLI checks are conditional on a preinstalled binary. The current environment has no Terraform executable, and adding a tool or provider is outside scope, so no Terraform CLI validation will be claimed.

## Risks / Trade-offs

- [HashiCorp documentation changes over time] -> Record the source review date, keep claims scoped to their cited pages, and recheck links when the module is maintained.
- [Terraform tags can select more than one linked module] -> Keep platform-specific tags out of this module and test canonical module inclusion without changing existing tag matching.
- [Compound JSON suffix inference can over-select] -> Require exact .tf.json or .tfvars.json suffixes and test that ordinary .json does not add Terraform terms.
- [Self-inclusive character count changes after any module edit] -> Recalculate after the last content change and verify both manifests and README from the repository counter.
- [The package verifier builds and writes ignored CLI output] -> Preserve the pre-existing cli/dist tree and restore it after required build and installed-package checks.

## Migration Plan

No consuming-project migration is required. Projects can link coding-standards/terraform when they want the new guidance. The catalog and package verifier change with the source module. Archive the OpenSpec change only after source tests, installed-package verification, catalog checks, coordination, and strict OpenSpec validation are complete.
