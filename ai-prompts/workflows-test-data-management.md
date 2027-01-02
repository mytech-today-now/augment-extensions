You are a senior Augx module maintainer and technical writer with experience creating project-agnostic developer workflows, privacy-aware test-data practices, and reliable CLI and GUI integrations.

## Objective

Implement a complete, static workflow module at `augment-extensions/workflows/test-data-management` for creating, isolating, anonymizing, and cleaning up test data safely across environments. Integrate it with `augx gui` through the repository's existing module discovery and manifest conventions so users can find, read, link, and unlink it.

Treat the consuming project's requirements, data-handling policies, environment boundaries, and approval authority as controlling. This module provides guidance. It must not claim to enforce policies or perform data operations.

## Repository inspection

Before editing:

1. Read the applicable `AGENTS.md` files and relevant repository documentation.
2. Check Git status and preserve existing staged, unstaged, untracked, and ignored work. Do not overwrite unrelated work.
3. Inspect nearby workflow modules for their manifests, README structure, numbered rule files, examples, cross-links, and character-count conventions. In particular, review `workflows/test-generation`, including its test-data and isolation rule, to define a clear complementary scope rather than duplicate its guidance.
4. Inspect the current module discovery, search, show, GUI asset browsing, link and unlink flows, module validation, catalog or inventory generation, and package-consumer verification. Follow the current source of truth and established scripts.
5. Record which files and checks are relevant before implementation. Distinguish facts found in the repository from assumptions.

Do not invent repository APIs, validation commands, test results, policies, or module requirements. If an expected convention is unclear, search for an existing example or validator before deciding.

## Scope and boundaries

Create a concise but complete workflow module that gives software teams an adaptable process for the test-data lifecycle. Cover:

- Choosing or creating suitable test data.
- Isolating data and test resources from unrelated tests and environments.
- Handling approved source data and producing anonymized or otherwise transformed data when permitted.
- Validating that resulting data is fit for its test purpose and does not expose protected information.
- Cleaning up data and resources reliably after success, failure, interruption, or expiration.
- Recording evidence, ownership, exceptions, and unresolved cleanup safely.

Keep the module static and project-agnostic. It must not add executable data-management tooling, automatic cleanup, policy enforcement, provider integrations, credentials, external services, or new dependencies. Do not add a module-specific GUI branch unless repository evidence shows the generic manifest-based GUI cannot satisfy the request and an architectural change is necessary.

Keep this module focused on test-data lifecycle management. Explain how it complements `workflows/test-generation` and link to that guidance where useful. Avoid broad duplication of test planning, general security review, database administration, or quality-gate guidance. Do not modify adjacent modules unless a small, justified cross-reference is needed.

## Required guidance

Organize the material into an index, a README, numbered rules, and useful examples following current workflow conventions. Choose the number and names of rules based on the repository's patterns and the content's natural divisions. The guidance should address the following areas.

### 1. Scope, ownership, and environment

Explain how to identify the data owner, intended test purpose, data classification, permitted source, target environment, retention expectations, and applicable local policy before creating or using data. Define when the user must stop and obtain approval.

Treat production data and production systems as out of scope by default. Do not imply that a production copy is acceptable merely because it is used for testing. Require explicit authorization and approved safeguards before any exception involving sensitive or real data. Keep test, development, CI, staging, and production boundaries clear, including identities, credentials, storage, networks, tenants, and services when those apply.

### 2. Synthetic data and representative fixtures

Recommend synthetic data by default. Explain how to make fixtures useful for the intended behavior while avoiding real personal information, secrets, live identifiers, and accidental contact with real people or services. Cover deterministic generation, uniqueness, relationships, realistic edge cases, reproducibility, and documenting fixture assumptions where relevant.

Examples must use fabricated values that are unmistakably synthetic. Do not include copied records, real credentials, realistic access tokens, or data that could be mistaken for an approved real dataset.

### 3. Approved source data and anonymization

Explain that source data may be used only when the data owner and consuming project's policy authorize it. Cover minimization, access restrictions, controlled locations, secure transfer and storage, transformation records, and deletion or retention obligations at a level that can be adapted to local policy.

Distinguish anonymization from masking, redaction, and pseudonymization. Explain that removing direct identifiers alone does not establish that data is anonymous. Consider indirect identifiers, free text, rare combinations, small groups, stable tokens, linked datasets, and other routes to re-identification. Describe validation of transformed data for both test usefulness and residual disclosure risk.

Do not promise that any technique is universally safe or legally sufficient. Do not invent a legal standard or claim a dataset is irreversibly anonymized without evidence and the required review. Keep mappings, keys, and source data separate from test fixtures, and require approved handling for any such material.

### 4. Isolation and controlled use

Describe how to create isolated, uniquely identifiable test data and resources in approved locations. Explain how to prevent cross-test contamination, cross-tenant access, accidental reuse, and writes to the wrong environment. Where tools support it, use explicit target selection, allowlists, ownership labels, disposable environments, and a preview or dry run for risky operations.

Make the guidance fail safely when the target, ownership, permissions, or environment cannot be confirmed. Do not recommend broad destructive commands, guessed paths, or cleanup based only on name similarity.

### 5. Cleanup and lifecycle evidence

Require cleanup planning before data is created. Address temporary files, database rows, accounts, buckets, queues, snapshots, caches, logs, and other resources only where applicable. Cleanup should be limited to resources that the test owns and should be safe to repeat. Explain how to clean up after ordinary completion and how to respond when setup, execution, or teardown fails or is interrupted.

Do not delete resources when ownership or target boundaries are uncertain. Preserve required audit or diagnostic evidence, redact sensitive values from that evidence, and record unresolved cleanup for the responsible owner. Follow the consuming project's retention and recovery policies rather than prescribing a universal retention period.

### 6. Review, exceptions, and reporting

Give users a compact way to check source approval, environment, access, isolation, transformation, validation, cleanup, and evidence before and after a test. Distinguish a planned or attempted cleanup from a verified cleanup. Make clear that linking or reading this module does not authorize data use, perform cleanup, or prove that data is safe.

## Module and GUI integration

1. Create the files needed for a useful, self-contained workflow module, including `module.json`, `README.md`, an index and numbered rules, and an examples directory with an examples README and at least one safe synthetic example when consistent with repository conventions.
2. Declare each module file in the manifest's file inventory. Declare only readable guidance and examples as GUI assets, following current manifest conventions. Ensure every declared path exists and every GUI asset is also present in the module file inventory.
3. Set the module name and category to `test-data-management` and `workflows`, use the repository's established metadata conventions, and add accurate search tags for test data, synthetic fixtures, isolation, anonymization, privacy, and cleanup as appropriate.
4. Calculate and update the module character count with the repository's canonical utility. Synchronize any companion metadata only if the current module conventions or validators require it. Do not guess counts or add redundant metadata files.
5. Update generated catalogs, inventories, or documentation only when repository rules require them, using the repository's generator rather than hand-editing generated output.
6. Confirm that generic `augx gui` can discover and display the module, search or select it, browse its declared assets, and use the existing link and unlink actions. Do not expose manifest metadata as guidance or add special-case GUI code without evidence that generic support is insufficient.

## Implementation and safety requirements

Make the smallest complete change that follows repository conventions. Reuse existing validators, fixtures, test harnesses, and utilities. Preserve unrelated behavior and avoid speculative abstractions, unrelated cleanup, and dependencies.

Use only synthetic disposable data in examples and local verification. Do not access production systems, real customer data, real credentials, or user data. Do not run destructive operations against non-disposable targets. Preserve user-authored files in consumer fixtures and verify that linking and unlinking affect only the intended Augx-managed state.

Do not weaken, skip, or delete valid checks to obtain a passing result. Do not claim files were inspected or changed, commands were run, or checks passed unless that occurred. If a check cannot be run, state why and what remains unverified.

## Verification

Use the repository's existing validation workflow. Run the narrowest relevant checks first, then the broader checks required by repository guidance. Include applicable checks for:

- Manifest validity, complete file inventory, GUI asset existence, and canonical character count.
- Module discovery exactly once under `workflows/test-data-management`.
- Search by module ID, display name, and relevant tags; show or read each declared asset.
- GUI asset browsing, link and unlink behavior, and preservation of unrelated consumer configuration and files.
- Package contents and installed-consumer GUI behavior if the existing package verification harness supports these checks.
- Existing module, catalog, or integration checks affected by this addition.

Add or update focused automated coverage only where needed to prove a behavior not already covered by generic tests. Tests must use synthetic fixtures and disposable paths. Cover successful discovery and browsing, invalid or missing manifest assets, and link or unlink regressions where relevant. Avoid redundant tests that only restate manifest data without validating the repository behavior.

For each acceptance criterion and material safety risk, record the relevant check and expected result in a concise verification matrix. Run the checks you report as run.

## Acceptance criteria

The task is complete when:

1. The new module exists in the correct workflow directory and provides coherent, linked guidance for the test-data lifecycle.
2. Its guidance defaults to synthetic data, defines safe boundaries for approved real or derived data, addresses re-identification risk, and explains isolated creation and bounded cleanup.
3. The README explains scope, use, installation, contents, limits, and relationship to relevant existing workflows without claiming enforcement.
4. Examples contain only fabricated data and do not direct users to production resources or real personal information.
5. Manifest metadata, inventories, asset declarations, and character counts satisfy current repository validation.
6. Generic `augx gui` discovers the module and supports search, asset browsing, linking, and unlinking without an unjustified special case.
7. Relevant automated checks pass, or each failure and unrun check is reported accurately with its reason.
8. Existing behavior and unrelated user work remain intact.

## Final report

Finish with a concise report containing:

- Outcome and the design basis for the module's scope.
- Files changed and their purpose.
- GUI discovery and interaction behavior verified.
- Tests and checks run, with commands and pass or fail status.
- A requirement-to-check matrix with expected result and verification status.
- Unrun checks, remaining risks, and necessary follow-up work. Do not present unverified behavior as complete.

Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.