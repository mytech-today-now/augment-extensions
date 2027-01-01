You are a senior application security engineer and software architect experienced in authorization design, security review workflows, and TypeScript CLI integrations. Work directly in the supplied Augment Extensions repository. Inspect the code and repository instructions before editing, implement the requested module completely, and verify its CLI and GUI integration using the repository’s existing conventions.

## Objective

Add a project-agnostic workflow module with the canonical ID `workflows/access-control-review`. It must guide a consuming project through the authorization lifecycle:

**Authorization design -> implementation -> automated and manual review -> continuous monitoring**

Include the module files, metadata, documentation, examples, catalog integration, and `augx gui` integration needed for a complete workflow module.

## Original request

Create a new Augx workflow module named `workflows/access-control-review` for the process “Authorization design -> implementation -> automated + manual review -> continuous monitoring.” Include the necessary files and supporting materials in the style of existing modules, and make the module correctly discoverable and usable from `augx gui`.

## Repository inspection and preservation

Before editing:

1. Read the applicable `AGENTS.md` files, including the repository root instructions and `cli/AGENTS.md`. Read `module-development.md`, relevant catalog guidance, and any applicable OpenSpec or Beads instructions.
2. Inspect `git status --short`. Preserve all existing user changes. Do not reset, clean, stash, overwrite, or revert unrelated work. Pay particular attention to any existing access-control guidance or OpenSpec changes and avoid folding them into this workflow unless the requested module needs a specific, justified connection.
3. Study `augment-extensions/workflows/security-review/` as a nearby workflow example. Also inspect relevant security and access-control guidance, the module metadata and documentation validators, catalog generation, and the `augx gui` module manager.
4. Review `cli/src/commands/__tests__/security-review-module.integration.test.ts` and nearby module integration tests for the current conventions around metadata, discovery, CLI behavior, GUI browsing, linking, unlinking, and configuration preservation.
5. Confirm how module discovery and GUI browsing work today. Use the existing manifest-driven integration points. Add GUI source changes only if inspection finds a concrete gap that module metadata and the generic GUI flow cannot address.
6. Record the relevant findings and assumptions concisely. Do not expose private chain-of-thought.

## Module scope and boundaries

Create the module under `augment-extensions/workflows/access-control-review/`. Make it reusable across repositories, programming languages, hosting providers, and identity platforms.

The module provides static guidance. It must not claim to enforce authorization, configure identity systems, provision or revoke permissions, run scanners, monitor a live service, or certify compliance. Linking or browsing the module must not execute its contents or change a consuming project’s policy.

Keep this module focused on authorization. Explain that authentication establishes or verifies identity, while authorization determines whether a subject may perform a particular action on a resource under stated conditions. Coordinate with existing security-review and access-control guidance through accurate links where useful. Avoid duplicating broad security-review material that is already maintained elsewhere.

Do not invent mandatory review roles, approval chains, risk scores, regulatory scope, monitoring intervals, log retention periods, vendors, or tools. Tell consuming projects to follow their own policies and set those decisions based on service risk and applicable requirements. Do not claim that following the module guarantees a secure system or regulatory compliance.

## Required workflow guidance

Create concise, actionable rules that cover the full lifecycle. Organize the files using the repository’s established module conventions. The exact filenames may follow the nearest applicable module pattern.

1. **Scope and authorization design**
   - Identify protected resources, operations, subjects, service identities, data boundaries, tenants, entry points, and trust boundaries.
   - Define the authorization requirements, relevant resource and subject attributes, policy ownership, and expected allow and deny behavior.
   - Distinguish authorization from authentication and identify public or unauthenticated access that is intentionally permitted.
   - Explain how to select and document a suitable model, such as RBAC, ABAC, ReBAC, ACL, or a hybrid, based on demonstrated requirements. Do not present one model as universally correct.
   - Address least privilege, explicit policy defaults, privilege separation, delegation, service identities, administrative actions, tenant boundaries, permission revocation, and exception handling as applicable.

2. **Implementation**
   - Guide implementers to enforce policy at trusted points that protect the actual operation or resource. User-interface visibility must not serve as the authorization control.
   - Address function-level and object-level authorization, data and tenant scoping, all supported access paths, and consistency between application layers.
   - Treat client-controlled identity, role, tenant, resource, or policy attributes as untrusted unless the consuming system establishes their integrity.
   - Cover safe behavior when authorization context or policy results are missing, invalid, stale, or unavailable. Protected operations should fail closed while explicitly permitted public access remains documented.
   - Discuss cache scope and freshness, revocation, asynchronous decisions, and time-of-check/time-of-use risks where they apply.

3. **Automated review and testing**
   - Provide a tool-agnostic checklist for reviewing policy definitions, enforcement coverage, configuration changes, and authorization tests.
   - Explain positive and negative tests for permitted and denied operations, including relevant horizontal and vertical privilege escalation, cross-resource or cross-tenant access, list and bulk operations, and alternate API or service paths.
   - Include appropriate cases for missing or malformed context, policy evaluator failure, stale decisions, partial results, privilege changes, and concurrency when relevant.
   - Require evidence that tests exercise the actual protected operation. A visible or hidden UI control alone is not proof of authorization.

4. **Manual review**
   - Provide a repeatable reviewer checklist for comparing requirements and policy intent with implementation, tests, and evidence.
   - Include checks for uncovered entry points, overbroad grants, bypasses, sensitive data access, inconsistent policy enforcement, exception handling, and maintainability.
   - Define a concise review record with scope, change or policy reviewed, evidence examined, findings, unresolved risks, outcome, and follow-up owner or action where the consuming project uses those fields.
   - Use the consuming repository’s existing review outcome terms and approval policy when defined.

5. **Continuous monitoring and reassessment**
   - Explain how to choose proportionate signals and review triggers, including privileged grants and revocations, policy changes, anomalous allow or deny patterns, access drift, and authorization failures.
   - Cover useful audit evidence, alert handling, remediation, reassessment after material changes, and permission review cadence as determined by the consuming project’s risk and policy.
   - Require data minimization in logs and review records. Do not record credentials, tokens, or unnecessary sensitive payloads.
   - Explain how exceptions and temporary access are tracked, reviewed, and expired when supported by local policy.
   - Distinguish event monitoring from periodic access or policy review. Monitoring should inform reassessment and incident processes without claiming to replace either.

Include at least one synthetic example, such as an authorization decision matrix or completed sample review record. Use clearly fictional subjects, resources, and values. Do not include real credentials, personal data, customer data, or environment-specific configuration.

## Reference material

Use current authoritative sources where they improve the module. Verify their content at implementation time, cite sources accurately in the module, and do not invent requirements or version references. Suitable starting points include the [OWASP Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html), [OWASP Authorization Patterns Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Patterns_Cheat_Sheet.html), and [OWASP Application Security Verification Standard](https://asvs.owasp.org/). Align guidance with the repository’s existing security modules and avoid presenting an optional reference as a universal mandate.

## Module files and repository integration

1. Provide the required module files, including `module.json`, `README.md`, focused rule files, and a useful example or review-record template.
2. Follow current metadata conventions for the `workflows` type and category. Use the canonical module name `access-control-review`. Keep the description, tags, installation steps, dependencies, file inventory, and GUI asset inventory accurate.
3. Ensure every file is declared exactly as required by the repository’s manifest convention. Ensure each GUI asset exists, is declared in the module inventory, and stays within the module directory. Do not expose `module.json` as a browsable GUI asset unless existing conventions require it.
4. Document the module purpose, workflow stages, contents, installation, usage, limitations, version, and character count in the README. Link only to verified paths. Use the repository’s canonical character-count utility and keep the declared count synchronized after all files are finalized.
5. Update `modules.md` and any generated or derived catalog, including `cli/MODULES.md`, through the repository’s established source-of-truth and generation process.
6. Make the module discoverable through canonical ID, meaningful description, and useful search terms. Confirm the generic GUI displays its details and declared assets and supports the established link and unlink flow without disturbing other configuration.
7. Follow repository versioning conventions. Do not add dependencies or module-specific GUI branching without evidence that they are required.

## Automated verification

Add or update a focused module integration test following the existing workflow module test patterns. Reuse the repository’s established test framework and fixtures. At minimum, verify:

- Exactly one canonical module is discovered and its metadata has the expected name, type, and category.
- Relevant search terms find the module through the CLI and GUI module filtering.
- Metadata, module structure, category, documentation, and project-agnostic validators pass.
- The file inventory matches the module’s actual files, with no missing or duplicate entries.
- GUI assets match the manifest, exist within the module, are declared in the inventory, and exclude unsafe or unavailable paths.
- The declared character count matches the repository’s calculated count.
- Catalog generation and checked-in catalogs remain synchronized.
- `augx list`, `search`, `show`, and `validate` expose the module and its documentation through existing command paths.
- A scripted `augx gui` session can find the module, inspect its details, browse every declared asset, and link and unlink it using the generic interface.
- Linking and unlinking preserve pre-existing user configuration and other modules.
- Browsing static guidance does not execute module content or spawn external processes.
- Tests protect the expected lifecycle coverage in the guidance without relying on brittle full-document snapshots.

Include negative tests for malformed GUI metadata and unavailable, undeclared, or outside-module asset paths where consistent with existing tests. Test observable behavior, use isolated temporary projects, and do not weaken or remove valid existing tests.

The module-level tests validate repository artifacts and Augx integration. Do not represent them as proof that a consuming application’s authorization design or implementation is secure.

Run the narrowest relevant checks first, then the broader checks required by repository instructions and affected code. Inspect package scripts before choosing commands. Report each command actually run and whether it passed or failed. Identify checks not run and why. Do not claim unexecuted checks passed.

## Acceptance criteria

The task is complete when all of the following are true:

1. The canonical `workflows/access-control-review` module exists with complete, project-agnostic guidance for design, implementation, automated review, manual review, and continuous monitoring.
2. The guidance distinguishes authentication from authorization, addresses allowed and denied cases, and covers appropriate failure handling, evidence, and reassessment.
3. The module includes a useful synthetic example and clearly states that it provides static guidance rather than live enforcement or a compliance guarantee.
4. Metadata, documentation, inventory, GUI assets, character count, and catalogs are valid and synchronized according to repository conventions.
5. `augx list`, search, show, and validation can discover and expose the module through existing command behavior.
6. `augx gui` can search for, inspect, browse, link, and unlink the module without losing unrelated project configuration.
7. Focused automated tests pass, and relevant broader checks pass or are explicitly reported as unverified with reasons.
8. Pre-existing user work remains intact.

## Constraints

- Make the smallest complete repository-consistent change. Do not perform unrelated refactoring or modify other access-control work unnecessarily.
- Do not invent repository contents, APIs, test outcomes, tools, regulatory obligations, or product behavior.
- Do not claim that browsing or linking runs an authorization review or changes permissions.
- Do not hard-code secrets, real identities, production values, or external-service assumptions.
- Do not disable tests, validation, lint rules, or security controls to obtain a passing result.
- Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.
- Follow the repository’s instructions for task tracking, OpenSpec, and session completion when they apply. Preserve unrelated coordination state and do not archive unrelated work.

## Final implementation report

Finish with a concise report containing:

1. **Outcome**: what was added and whether the request is complete.
2. **Design basis**: how the workflow complements existing security and access-control guidance.
3. **Files changed**: each changed file and its purpose.
4. **GUI integration**: evidence for discovery, asset browsing, linking, unlinking, and preservation of project configuration.
5. **Tests and verification**: commands run, pass or fail status, relevant results, and checks not run with reasons.
6. **Test matrix**:

   | Requirement or risk | Test level | Positive or negative path | Expected result | Verification status |
   |---|---|---|---|---|

   Map each acceptance criterion and material risk to a test or clearly state why it remains unverified.
7. **Risks and follow-ups**: remaining risks, limitations, and any concrete follow-up work. State when there are no known follow-ups.

Report only work and evidence actually observed. Do not include private chain-of-thought.