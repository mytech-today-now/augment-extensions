# Design

## Context

Module discovery, CLI commands, GUI browsing, linking, packaging, and catalog generation already operate from module manifests. The AWS coding standards module provides a nearby cloud-platform example. See `proposal.md` for motivation and `specs/coding-standards/azure/spec.md` for externally observable requirements.

## Goals / Non-Goals

**Goals:**

- Follow existing module conventions while keeping Azure guidance independent of programming-language mappings.
- Reuse generic discovery, search, GUI, package, and catalog paths.
- Make examples reviewable as static files and test them without cloud access.

**Non-Goals:**

- Add Azure-specific CLI or GUI branches, dependencies, or runtime integrations.
- Provision, deploy, or validate resources against a live Azure subscription.
- Replace project-specific architecture, compliance, SDK-version, or infrastructure-tool decisions.

## Decisions

1. **Use a manifest-first `coding-standards/azure` module.** The manifest and metadata carry the same identity, tags, inventory, and exact recursive character count. No language or extension mapping is declared. This lets existing generic discovery and search expose Azure without registry changes. A dedicated GUI entry or a synthetic language mapping was considered and rejected because neither is needed for discovery and the latter would misrepresent Azure as a programming language.

2. **Organize platform advice into six flat rule files.** The files cover identity and authorization; managed identities and SDK reliability; data protection and network boundaries; resilience and recovery; infrastructure change safety; and observability, cost, and verification. This keeps related guidance navigable while leaving concrete language/framework choices to existing project standards. Rules link version-sensitive recommendations to Microsoft Learn primary documentation.

3. **Keep examples static and placeholder-only.** Include a narrowly scoped custom RBAC role and a secure ARM storage-account template. Validate JSON and security-sensitive settings locally, and state assumptions and omissions beside the examples. Executing examples, installing Azure tools, fetching credentials, and cloud validation are excluded. A private endpoint and DNS configuration were considered for the storage template but omitted because they require environment-specific networking inputs and would imply a more deployment-ready artifact than this module provides.

4. **Extend existing regression seams.** A focused module integration test covers CLI discovery and the scripted GUI flow; the existing fresh-package verifier covers installed consumer discovery, assets, and browsing. No GUI implementation change is planned unless these generic paths fail. The package check uses an isolated disposable local consumer and does not contact Azure.

5. **Regenerate maintained outputs from their owners.** Update the curated module index and root README, then use the built CLI catalog command for `cli/MODULES.md`. Record affected files and rule/task relationships in the coordination manifest. Do not change workspace version or package release metadata.

## Risks / Trade-offs

- **Azure behavior or service APIs may evolve** → Link recommendations to Microsoft Learn and keep API-version claims explicit and reviewable.
- **A static ARM sample may be mistaken for a deployable baseline** → Document placeholders, review requirements, and omitted private networking; tests only parse and inspect it.
- **The recursive count includes files that state the count** → Normalize module files to LF and recalculate until manifest, metadata, and README agree with the discovered inventory.
- **Generic GUI/package tests may alter other module selections if fixtures are shared** → Run against disposable state and assert unrelated selections, pins, and user configuration survive link/unlink.

## Migration Plan

No user-data or service migration is required. Add the module files, update catalog and coordination metadata, build and run focused local verification, then archive the OpenSpec change and close/synchronize its Beads task. Rollback consists of removing the new module and its dedicated references/tests, then regenerating the CLI catalog; no cloud resources are created.
