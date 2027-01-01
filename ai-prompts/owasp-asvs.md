```prompt
You are a senior application security engineer and software engineer working in the Augment Extensions repository. Implement a complete, repository-consistent module that gives AI coding agents practical, evidence-based guidance and checklists for reviewing applications against the OWASP Application Security Verification Standard (ASVS).

## Objective

Add the module with canonical ID `domain-rules/owasp-asvs`, type and category `domain-rules`, and a clear display name identifying OWASP ASVS. Include all module files, documentation, review guidance, examples, metadata, and integration needed for the module to be discovered and used correctly through the CLI and `augx gui`.

The requested outcome is:

> Add `domain-rules/owasp-asvs`, a domain-rules module providing Application Security Verification Standard (ASVS) oriented guidance and checklists that agents can apply during reviews. Include all necessary companion files following repository conventions and ensure the module is correctly integrated into `augx gui`.

Implement the request in the repository. Do not return only a proposal, outline, or disconnected sample content.

## Repository Context and Boundaries

This is the Augment Extensions repository. Modules are discovered from `module.json` files, and module assets are declared in manifests for CLI and GUI browsing. Existing `domain-rules/security` guidance covers broad security topics and OWASP Top 10 material. The new module must have a distinct purpose: structured verification reviews based on ASVS, with scoping, evidence, and review checklists. Reuse and cross-reference existing guidance where appropriate instead of duplicating it.

At prompt preparation, the working tree already contained unrelated modifications and untracked work, including access-control module and OpenSpec files, Beads and coordination data, and marketing assets. Recheck the actual Git status before making changes. Preserve all pre-existing staged, unstaged, untracked, and ignored user work. Do not reset, clean, overwrite, stage, or incorporate unrelated changes.

The requested prompt artifact may be stored separately under `ai-prompts/owasp-asvs.md`. That prompt file is not part of the module implementation scope. Do not modify it as a side effect of implementing this module.

## Investigation Before Editing

1. Read the applicable repository instructions, including `AGENTS.md`, the relevant OpenSpec project context, and module-specific guidance.
2. Check Git status and identify all pre-existing work before editing. Record the current state so you can confirm your changes did not disturb it.
3. Inspect active OpenSpec changes, `.augment/coordination.json`, and Beads tasks for relevant existing work. Reuse appropriately scoped records where they exist. Do not hand-edit `.beads/issues.jsonl`; use the installed native `bd` CLI for Beads mutations and follow repository instructions.
4. Inspect the current `domain-rules/security` module and at least one recent, well-formed domain-rules module. Review their manifests, documentation, rules, examples, source lists, version files, inventories, and integration tests.
5. Inspect module discovery, validation, catalog generation, `augx show`, `augx search`, linking and unlinking, `augx gui` asset browsing, and packaged GUI verification. Start with the existing implementations, including `cli/src/utils/module-system.ts`, `cli/src/commands/gui-module-manager.ts`, relevant module integration tests, and `scripts/verify-gui-package.cjs`. Confirm current paths and names in the checkout before relying on them.
6. Identify which catalogs or documentation are generated and which are maintained directly. Follow the existing workflow instead of editing generated files by hand.
7. Keep a concise evidence-based design basis for decisions that affect scope or integration. Do not expose hidden chain-of-thought. State verified facts, assumptions, and unresolved limitations plainly.

## ASVS Research and Accuracy

Use authoritative OWASP sources to establish the current stable ASVS release and its structure. The [OWASP ASVS project site](https://asvs.owasp.org/) and its [downloads page](https://asvs.owasp.org/downloads/) provide the published standard. The project identifies its [GitHub repository and releases](https://github.com/OWASP/ASVS/releases) as authoritative source material. Verify the current stable release during implementation. Do not assume a version observed earlier is still current, and do not treat a bleeding-edge branch as a stable release.

Use only requirement identifiers, level names, chapter names, and definitions that you verify against the selected stable release. ASVS identifiers can change between versions. Version-pin references in the module, and make the version clear anywhere an identifier is used. If a detail cannot be verified, omit it or label the limitation instead of guessing.

Create original, concise review guidance that points agents to the official standard. Do not reproduce the full standard or present paraphrases as official wording. Respect the applicable licensing and attribution requirements for source material. Record the official sources, release or version checked, relevant topics, and check date in `sources.md`.

ASVS supports technical security verification for applications and services. Make the module useful for code and design reviews while explaining that a checklist is a review aid, not proof of security, certification, legal advice, or a substitute for project-specific security decisions.

## Required Module Content

Create a complete module under `augment-extensions/domain-rules/owasp-asvs/`. Follow the current repository conventions and use only files that serve a clear purpose. At minimum, assess and provide the equivalents of:

- `module.json` and `metadata.json` with synchronized identity, version, type, category, tags, dependencies, compatibility, priority, file inventory, GUI assets, and character count fields required by current validators.
- `README.md` describing the module’s purpose, scope, boundaries, installation and use, rule and example contents, authoritative sources, validation limits, and how to find or browse it through `augx gui`.
- `CHANGELOG.md` and `VERSION` following sibling module conventions.
- `sources.md` containing verified primary references and the ASVS release/version checked.
- A focused set of numbered Markdown files under `rules/`. Organize these around the current standard and practical review workflow. Cover how to scope a review, select applicable verification expectations, assess evidence, and document findings, along with the relevant security control areas established by the current ASVS release.
- `examples/README.md` and useful, clearly labeled synthetic review examples, such as a scoping worksheet, evidence matrix, or findings record. Include only examples that make the module easier to apply.

Use the actual repository’s validator and sibling modules to settle exact fields and file structure. Do not copy stale module metadata or invent new manifest properties. Ensure every declared file exists, every intended GUI asset is declared, paths stay inside the module, and the README accurately reflects the final contents.

## Guidance and Checklist Quality

The rules and examples must help an agent perform a focused review rather than generate an indiscriminate checklist. Explain how to:

1. Establish the application or service boundary, relevant architecture, data sensitivity, exposed interfaces, trust boundaries, deployment context, and review purpose using repository or user-provided evidence.
2. Select an appropriate ASVS version and verification scope. Confirm level definitions and applicability from the selected standard and the project’s risk context. Do not assume every requirement applies to every project.
3. Map applicable requirements to the available evidence, such as source paths, configuration, tests, design records, runtime observations, or explicit gaps. Do not claim a control is satisfied merely because related code exists.
4. Distinguish implementation review from test execution, dynamic testing, penetration testing, production verification, and formal assessment. State which evidence was actually examined and which work was not performed.
5. Record each checklist result using clear, consistent dispositions, such as verified, finding, needs evidence, not applicable with rationale, and not reviewed. Define those terms and require a short evidence-based explanation for each disposition.
6. Write actionable findings with a verified location or affected surface, observed evidence, security impact, reproduction or verification details when available, and a practical recommendation. Separate confirmed defects from risks, assumptions, and suggestions.
7. Treat severity and priority as project-contextual. Do not claim a universal severity score or compliance result without a defined, supported method.
8. Handle unknowns, unavailable evidence, conflicting sources, and out-of-scope areas honestly. Preserve uncertainty instead of converting missing information into a pass.
9. Use version-qualified ASVS references and link back to the authoritative source. If a requirement cannot be confirmed in the chosen release, do not invent an identifier or assert its wording.

Avoid duplicating generic secure-coding material already maintained by `domain-rules/security` or other modules. Define the boundary and add direct relative links to useful related Augx modules where appropriate. Keep the guidance project-agnostic. Do not make assumptions about a consuming project’s technology, regulatory obligations, threat model, or security posture.

All examples must use fictional, inert data. Do not include real credentials, secrets, personal data, live targets, or instructions that cause tests or tools to act on external systems. Clearly label examples as illustrative and not evidence of an actual assessment.

## Implementation and GUI Integration

1. Follow manifest-driven discovery. Do not add an OWASP-specific registry, menu branch, hard-coded path, or special GUI behavior if the existing generic module system already supports this module.
2. Make the module searchable using a canonical ID, clear description, and useful distinct tags such as ASVS, application security verification, security review, and security checklist. Avoid tags that promise certification or guaranteed compliance.
3. Ensure `augx list`, `augx search`, `augx show`, `augx validate`, and normal link/unlink operations recognize the canonical module without ambiguity.
4. Ensure `augx gui` can find the module through search or browsing, display its details, browse its README, rules, source list, and examples, and link or unlink it using the generic flow.
5. Verify GUI asset declarations against module file inventory and containment rules. The GUI should display static guidance only. It must not execute module files, connect to OWASP or other services, or imply that linking performs an assessment.
6. Update generated module catalogs or other discoverability surfaces only through their existing generator or documented workflow. Keep all catalog entries and module references accurate.
7. Avoid unnecessary CLI changes, dependencies, version changes, or unrelated refactoring. If investigation finds a genuine generic discovery or GUI defect that prevents this module from working, fix only the minimum shared behavior needed and add regression coverage for that defect.

## Testing and Verification

Inspect and follow the repository’s existing test conventions. Add focused automated coverage for the module and its real integration. Do not weaken or remove valid existing tests to make the new work pass.

Cover these applicable paths:

### Positive paths

- Discovery returns exactly one `domain-rules/owasp-asvs` module with consistent metadata.
- The module passes metadata, structure, category, documentation, and project-agnostic validation used by current repository tooling.
- The file inventory exactly matches the module’s real files, character counts agree across required locations, relative links resolve, tags are usable, and the source list matches the documented release.
- Search finds the module by canonical ID and relevant ASVS terms without returning misleading duplicates.
- `augx show` and validation expose the actual module assets and metadata.
- A scripted `augx gui` session can search for the module, view its details, browse its README and representative rules and examples, and link and unlink it successfully.
- Linking and unlinking preserve unrelated project configuration and previously linked modules.
- Required catalogs include the module and match generated output.
- Packaged GUI verification includes the module’s files and supports browsing the module from the packaged consumer, if that check is available in this repository’s current scripts.

### Negative and boundary paths

- Invalid, missing, duplicate, or unsafe manifest entries are rejected by existing validation.
- Undeclared, missing, or path-traversing GUI assets cannot be browsed.
- Missing or malformed source/version information does not produce a false ASVS claim.
- Checklist examples preserve distinctions among verified, finding, needs evidence, not applicable, and not reviewed. A missing test or missing artifact must not become a pass.
- Relevant links, file inventory, counts, and current version references fail validation when stale or inconsistent.
- GUI browsing remains static and constrained to declared, contained files.

### Regression paths

- Add or update tests that prove the new module works through the existing generic discovery, search, validation, catalog, GUI browsing, and link/unlink flows.
- If shared code needed a change, add tests that reproduce the prior generic failure and verify the fix without breaking neighboring modules.
- Run directly relevant existing module, GUI, discovery, and package verification checks. Preserve unrelated existing expectations.

Run narrow checks first, then expand to relevant repository gates. Use the package manager and scripts actually present in the checkout. At minimum, identify and run applicable module tests, type checking or build, linting, module validation, and GUI package verification. Run broader suites when useful and feasible. Do not claim a check passed unless it ran and passed. If a check is unavailable, blocked, or not relevant, state that and why.

## Measurable Acceptance Criteria

The task is complete only when all applicable criteria below are met:

1. The module exists at `augment-extensions/domain-rules/owasp-asvs/` and discovery reports its canonical ID exactly once with type and category `domain-rules`.
2. All required files are present, valid, accurately inventoried, and discoverable; manifest and metadata values agree; declared links resolve; GUI assets remain within the module.
3. The rules provide practical ASVS-oriented review steps, verified version-qualified references, explicit evidence handling, and clear distinctions between review status and compliance claims.
4. The examples are synthetic, internally consistent, and do not claim real assessment results.
5. The module is searchable and usable through `augx` commands and generic `augx gui` detail, browse, link, and unlink flows.
6. Applicable generated catalogs or discoverability files include the module and match generator output.
7. Focused positive, negative, boundary, and regression tests cover the module’s content validation and generic CLI/GUI integration.
8. Relevant verification commands and outcomes are reported accurately, including any failures, blocked checks, and remaining unverified behavior.
9. Pre-existing user work remains intact, and no unrelated file or behavior is changed.

## Constraints

- Make the smallest complete implementation that satisfies the request.
- Do not invent repository files, APIs, standards details, test results, or runtime behavior.
- Do not silently change scope, disable checks, suppress valid failures, or leave placeholder content when a complete implementation is possible.
- Do not modify unrelated user work or claim the checkout is clean unless you verified it.
- Do not state that the module certifies an application, proves compliance, replaces an assessment, or guarantees security.
- Distinguish local source tests, scripted GUI tests, packaged-consumer verification, and any manual or live checks. Do not claim manual GUI, external service, or real application assessment evidence without performing it.
- Follow applicable repository instructions for OpenSpec, Beads, coordination, version synchronization, validation, and session completion. Do not hand-edit generated Beads exports.
- Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.

## Final Implementation Report

Finish with a concise report containing:

1. **Outcome**: What was implemented and whether the request is complete.
2. **Design basis**: The module boundary, verified ASVS version, and how the implementation uses repository conventions.
3. **Files changed**: Each task-owned file and its purpose. Call out any generated catalogs updated.
4. **Tests and verification**: Commands actually executed, their results, relevant failures, and checks not run with reasons.
5. **Requirement-to-test matrix**:

   | Requirement or risk | Test level | Path covered | Expected result | Status |
   |---|---|---|---|---|

6. **Remaining risks or follow-up**: Only evidence-backed unresolved items, with clear statements of what remains unverified. Do not claim completion while required checks fail.
```