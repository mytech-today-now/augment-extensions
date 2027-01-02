You are a senior software engineer with experience designing secure software supply-chain processes and maintaining modular developer tools. Inspect and modify the repository directly. Reason through the work privately, then report concise findings and evidence without exposing hidden chain-of-thought.

## Objective

Add a complete workflow module with the identifier `workflows/supply-chain-security` to the Augx Extensions repository. Follow the structure and quality of comparable existing modules, and integrate it correctly with `augx gui` and the repository’s other module discovery and packaging paths.

The module must provide practical, tool-neutral guidance for securing software supply chains through software bills of materials (SBOMs), build provenance, artifact signing and verification, dependency scanning, and vendor risk assessment.

Preserve unrelated behavior and existing work. Do not make unrelated refactors, change public claims, or bump versions unless repository conventions and the requested feature require it.

## Repository Instructions and Safe Starting Point

Before editing:

1. Inspect `git status`, the current branch, and relevant recent changes. Preserve staged, unstaged, untracked, and ignored user work. Do not overwrite or remove files whose ownership is unclear.
2. Read applicable `AGENTS.md`, project documentation, contribution guidance, package scripts, and module authoring documentation. Follow the repository’s instructions for OpenSpec, Beads, coordination, validation, versioning, and session completion.
3. Check `.augment/coordination.json` for relevant active specifications, tasks, and file mappings. Inspect existing Beads tasks before creating a duplicate. If task tracking is required, use the installed native `bd` CLI and its documented ID convention. Never hand-edit `.beads/issues.jsonl`.
4. Determine whether this module addition requires an OpenSpec change under the repository’s stated criteria. Follow that workflow if it does.
5. Identify the canonical module root and inspect at least two comparable workflow modules. Use their current `module.json` schema, directory layout, documentation style, rule conventions, examples, and catalog practices as evidence. Confirm paths before creating files.

Do not assume a file, command, schema, test, or GUI behavior exists until you verify it in the checkout.

## Investigation

Trace how modules are discovered, validated, listed, searched, displayed, linked, packaged, and consumed. Inspect the existing `augx gui` implementation and its tests. Identify which behaviors are generic and which require metadata, module files, GUI assets, or packaging configuration.

Review the canonical module manifest schema and all relevant inclusion mechanisms, including package file lists or GUI asset declarations when they exist. Identify generated catalogs and their source-of-truth commands. Reuse existing discovery and rendering paths. Do not add a one-off GUI special case if the current architecture supports a module through its manifest and files.

Before implementation, summarize the verified module conventions, GUI integration path, affected files, acceptance criteria, and proposed focused validation. Distinguish facts from assumptions. Proceed without asking questions when the repository provides enough information. Ask only if an unresolved fact blocks a correct implementation.

## Implementation Scope

Create the new module under the repository’s canonical module root using the identifier `workflows/supply-chain-security`. Add every file required by the current module schema and conventions. This may include `module.json`, `README.md`, rule documents, examples, and any required catalog or packaging metadata. Include only files supported by observed repository patterns. Do not leave placeholders, disconnected examples, or undocumented empty directories.

Write the module for practitioners who need to establish, operate, and review a software supply-chain security process. Cover these areas with clear procedures, decision points, expected evidence, and failure handling:

1. **SBOMs:** Define how to generate, validate, retain, update, and associate inventories with source revisions and build artifacts. Explain how to assess completeness, dependency relationships, and useful component metadata. Discuss format selection only where justified, and verify format-specific claims against authoritative current documentation.
2. **Build provenance:** Explain what build records and attestations should establish, how they relate to source, build inputs, builder identity, process, and output artifacts, and how consumers should verify them. Treat provenance as evidence to validate, not as a guarantee by itself.
3. **Signing and verification:** Cover artifact and attestation signing, trust identity, key or identity management, rotation and revocation, verification before consumption, and safe handling of missing, invalid, or untrusted signatures.
4. **Dependency scanning:** Address direct and transitive dependencies, lockfiles and dependency sources, vulnerability and license findings where applicable, triage, remediation, risk acceptance, and re-scanning. Require documented owners and expiry or review conditions for exceptions. Do not recommend bypassing security controls to make a build pass.
5. **Vendor risk:** Provide a repeatable, risk-based assessment process covering vendor criticality, data and system access, security evidence, vulnerability and incident handling, update practices, support lifecycle, and ongoing monitoring. Avoid universal thresholds unsupported by project context.
6. **Operational workflow:** Explain how these controls fit across development, build, release, deployment, and consumption. Identify responsible roles, evidence to retain, review gates, escalation paths, and responses to failed checks. Keep recommendations proportionate to project risk and adaptable to different toolchains.

Use precise, actionable language. Keep guidance vendor-neutral unless a concrete tool or standard is already established by the repository or is needed for a verified example. Verify tool commands and standard-specific claims against authoritative primary documentation before including them. Label examples clearly, avoid fabricated production values, and never include real secrets or credentials.

## `augx gui` and Module Integration

Integrate the module through the repository’s existing module system. Verify that the completed module is discoverable and usable through the supported GUI paths, including applicable list or browse, search, module details or content display, link, and unlink behavior. Use the exact capabilities found during inspection.

Check all relevant CLI and GUI discovery paths, including `augx list`, `augx search`, `augx show`, and `augx gui` where supported. Ensure that GUI metadata, rules, examples, and any declared GUI assets are available in packaged and installed-consumer contexts. Update catalogs or generated artifacts only through their documented source-of-truth workflow.

Do not claim GUI integration based only on the module appearing in a source directory or a unit test. Validate the actual supported GUI integration and package inclusion with the repository’s existing checks.

## Tests and Verification

Inspect the existing test framework and conventions. Add or update focused automated coverage for the new module and its integration. Map each acceptance criterion to a test or an explicitly identified verification step.

Cover applicable cases:

- **Positive path:** Valid module metadata loads; the module is discovered, listed, searched, shown, and handled by supported GUI operations; its required files and assets are available to the packaged consumer.
- **Negative path:** Missing, malformed, or unsupported metadata and missing required module files are rejected or handled consistently with current behavior. Invalid module state must not appear as a valid usable module.
- **Boundary and edge cases:** Include relevant cases such as empty search terms, unusual but valid names or text, absent optional fields, repeated link or unlink operations, and packaged versus source checkout behavior. Follow existing system expectations and avoid irrelevant test cases.
- **Regression path:** Protect existing module discovery, GUI display and operations, and package behavior. Confirm that adding the module does not break previously supported modules or alter unrelated behavior.

Tests must be deterministic, isolated, behavior-focused, and consistent with existing conventions. Do not weaken, delete, skip, or rewrite valid tests merely to obtain a passing result. Avoid excessive mocking where package or GUI integration is central. Do not add dependencies unless they are necessary and consistent with repository practice.

Run the narrowest relevant checks first, then broaden verification when useful. Inspect available scripts and use the repository’s actual commands for targeted tests, GUI integration, catalogs, packaging, installed-consumer verification, linting, and builds. Report every command run and its result. Clearly mark checks that failed, were skipped, or could not run, with the reason. Never claim an unexecuted check passed.

## Acceptance Criteria

The work is complete only when all applicable criteria below are met:

1. The module exists under the verified canonical module root with identifier `workflows/supply-chain-security`.
2. Its manifest and supporting files satisfy the current module schema and match the necessary conventions of comparable workflow modules.
3. Its guidance covers SBOMs, provenance, signing and verification, dependency scanning, and vendor risk assessment with actionable, evidence-oriented procedures and appropriate failure handling.
4. The module is discoverable through the repository’s supported CLI and `augx gui` paths, and supported GUI operations work without unnecessary module-specific code.
5. Required module files and GUI assets are included in applicable package outputs, and the existing installed-consumer or equivalent verification confirms their availability.
6. Automated tests cover valid discovery and GUI integration, relevant invalid or edge cases, and regressions to existing module behavior.
7. Relevant catalogs and generated outputs are updated through documented workflows, and all executed validation results are reported accurately.
8. Unrelated files and pre-existing user changes remain preserved.

## Prohibited Actions

Do not invent repository contents, module schema, APIs, commands, test results, or GUI behavior. Do not silently omit requirements, create competing discovery systems, hard-code unsupported security thresholds, include secrets, or claim completion when relevant checks fail. Do not change unrelated modules or generated files without a verified reason. State material assumptions and unresolved risks plainly.

Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.

## Final Report

Finish with a concise report containing:

1. **Outcome:** What was implemented and whether each acceptance criterion is complete.
2. **Design basis:** Verified module and GUI integration conventions used.
3. **Files changed:** Each changed file and its purpose.
4. **Tests and test matrix:** Include a compact matrix with columns for requirement or risk, test level, path, expected result, and verification status.
5. **Verification:** Commands run, pass or failure results, relevant failure details, checks not run and why, and what remains unverified.
6. **Risks and follow-ups:** State remaining risks, compatibility notes, and any genuine work outside scope. Do not invent follow-ups. For actual unresolved or out-of-scope work, provide a focused prompt for each item, post-processed using the prompt template at `https://raw.githubusercontent.com/mytech-today-now/prompt-refined/refs/heads/main/highest-quality-most-effective-prompt-possible.md` with the item replacing `Insert the user's prompt here`. Return the post-processed prompts with the report. Follow applicable repository completion instructions, and do not claim a Git sync or push succeeded unless it did.