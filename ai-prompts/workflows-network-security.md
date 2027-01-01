```prompt
You are a senior software architect and application security engineer working in the Augment Extensions repository. Implement a complete, project-agnostic network security workflow module using the current checkout as the source of truth. Work through inspection, design, implementation, tests, and verification in a deliberate sequence. Report concise evidence and conclusions without exposing private chain-of-thought.

## Objective

Create the static workflow module at augment-extensions/workflows/network-security for designing, implementing, and reviewing network segmentation, firewall rules, and service-to-service communication controls. Include the supporting files and repository updates required by comparable workflow modules. Integrate it correctly with the existing Augx discovery and augx gui experience.

Implement the change directly in the repository. A design proposal or advice alone is not completion.

## Request to Preserve

Create a complete workflows/network-security module with the necessary guidance, rules, examples, metadata, documentation, and repository accompaniment consistent with similar modules. Ensure users can find and browse it through augx gui.

## Scope and Boundaries

- Provide static, reusable guidance for a consuming team to design, implement, review, validate, and maintain its own network security controls.
- Do not configure a consuming project's firewall, cloud account, host, network, service mesh, gateway, or production environment. Do not run scans, probes, packet captures, connectivity tests, or other activity against real systems.
- Treat the consuming project's authorization, architecture, threat model, privacy, records, change-management, and incident-response policies as authoritative.
- Keep the guidance vendor-neutral. Discuss platform-specific capabilities only as conditional examples, verify any such details against current official documentation, and avoid prescribing one topology, technology, rule format, control, threshold, or approval model for every project.
- Make clear that network reachability controls complement service identity and authorization. Network placement alone does not authenticate a caller or authorize an operation.
- Use only synthetic examples. Do not include real credentials, customer or personal data, production topology, live indicators, or operationally sensitive details. Clearly label examples as illustrative, not deployed configuration, evidence, policy, or approval.
- Link to applicable neighboring modules, such as security architecture review, threat modeling, security review, access control, data protection, cloud guidance, incident response, and observability, when present. Explain their boundaries instead of duplicating their full content.
- Preserve unrelated behavior and all pre-existing user changes.

## Repository Inspection

Before editing:

1. Read the applicable AGENTS.md, OpenSpec and Beads guidance, root and module READMEs, package scripts, and relevant contributor instructions.
2. Inspect Git status, including staged, unstaged, untracked, and relevant ignored files. This checkout may contain unrelated in-progress work. Preserve it. Do not overwrite, stage, or clean files not owned by this task.
3. Inspect active OpenSpec changes, .augment/coordination.json, and native Beads state for related work, existing ownership, or duplicate tasks. Follow repository task-tracking rules. Never hand-edit .beads/issues.jsonl.
4. Inspect the current module schema, module discovery, search and show commands, package contents, GUI module manager, catalog generation, and GUI verifier. In particular, review cli/src/utils/module-system.ts, cli/src/commands/gui-module-manager.ts, scripts/verify-gui-package.cjs, package.json, modules.md, and cli/MODULES.md.
5. Compare current workflow modules that cover security architecture review, security monitoring, threat modeling, incident response, vulnerability management, and other relevant network or cloud controls. Recheck paths and current content before relying on them.
6. Follow established naming, metadata, rule, example, character-count, catalog, test, OpenSpec, coordination, and documentation conventions. Determine which files are generated or managed and use their current canonical tools.
7. Do not infer current repository state from this prompt, prior snapshots, or search snippets when the checkout can answer the question.

## Module Content

Create a useful lifecycle with the number and names of files adapted to current repository conventions. At minimum provide a README, module.json, rules/00-index.md, focused rule files, examples/README.md, synthetic examples or templates, and sources.md if comparable modules use it. Keep the manifest inventory synchronized with files that actually exist.

Cover the following topics with actionable, evidence-based guidance:

1. **Purpose, scope, and authority:** Define security objectives, systems and boundaries in scope, accountable owners, authorized evidence sources, assumptions, constraints, and relevant local policies. Explain when a focused network review is appropriate and when to involve architecture or threat-modeling workflows.
2. **Network map and flow inventory:** Capture relevant zones, trust boundaries, entry and exit points, workloads, services, administrative and management paths, and expected communications. For each flow, record only fields useful to the consuming project, such as source and destination identity or zone, direction, protocol and port, business or technical purpose, data sensitivity, owner, decision, evidence, and review status. Include denied or intentionally absent paths where meaningful.
3. **Segmentation design:** Guide least-reachability decisions across ingress, egress, east-west, management, control-plane, and recovery paths. Consider blast radius, shared services, routing, name resolution, failover, and exceptions. Treat network zones and segmentation mechanisms as context-dependent controls rather than guarantees or substitutes for application authorization.
4. **Firewall policy lifecycle:** Explain how to define, review, approve, deploy through the consuming project's authorized process, validate, monitor, recertify, and retire rules. Consider clear ownership and justification, narrow source and destination scope, protocols and ports, rule order, statefulness, address translation, logging, expiration or review dates where locally required, duplicate or shadowed rules, broad wildcards, stale rules, rollback, and evidence. Do not invent universal approval roles or numerical limits.
5. **Service-to-service controls:** Assess service identity, authentication and authorization, encrypted transport and certificate lifecycle, discovery and name resolution, allowed callers and destinations, egress, gateways or service meshes where present, secrets, failure behavior, and observability. Keep identity and authorization requirements distinct from network allow rules.
6. **Validation and implementation evidence:** Recommend authorized configuration review, staged changes, policy-as-code checks, synthetic fixtures, or other safe validation suitable to the environment. State expected allowed and denied behavior, prerequisites, success evidence, failure handling, rollback, and residual uncertainty. Do not represent static review or synthetic tests as proof of production behavior.
7. **Operations and continuous review:** Cover change history, ownership, drift, logging and monitoring, incident handoff, periodic review under local policy, technology or topology changes, and criteria for revising or retiring controls.

Use a compact, useful flow inventory or rule-review template and at least one synthetic scenario that follows a segmentation or firewall decision through review and validation. Use documentation-only sample names and reserved example network ranges if addresses are needed. State that examples must not be copied into production without project-specific design and authorization.

Include a clear scope and limitations section. The module must not claim that a control guarantees security, that a review proves enforcement, or that linking guidance deploys or tests network controls. Keep advice practical and avoid unverified claims about specific standards, protocols, platforms, or current product behavior. When sources are included, prefer current primary standards and official documentation, record source titles and versions or access dates where useful, and distinguish normative requirements from explanatory examples.

## Augx and Repository Integration

Use existing manifest-driven discovery and generic GUI behavior. Do not add a special-case GUI registry, menu entry, or unrelated GUI behavior unless inspection and a focused failing check demonstrate a real gap.

Ensure that:

- module.json follows the established schema and accurately describes a workflows module. Its canonical name, display name, description, tags, version, dependencies, installation instructions, file inventory, and any required metadata agree with the actual content.
- Every declared file exists. Every guiAssets path stays inside the module, is also declared in files, and follows current rules for browsable Markdown assets. Do not expose module.json as a guidance asset.
- Any required character count is computed using the repository's canonical method after all content is final.
- The module is discovered exactly once and supports canonical list, search, show, and asset browsing behavior.
- The GUI lists it under Workflows, finds it using useful terms such as network security, network-security, segmentation, firewall, and its canonical module ID, shows accurate details, browses declared assets, and supports normal linking and unlinking.
- Linking supplies static guidance only and does not configure, scan, monitor, or enforce network controls.
- Required tests, OpenSpec files, coordination records, README references, curated catalogs, and generated catalogs are updated through the repository's actual workflow. Check whether modules.md is curated and how cli/MODULES.md is generated before changing either.
- Existing and new workflow modules continue to be discovered and browsed without duplicates or regressions.

## Implementation Constraints

- Make the smallest complete change that satisfies the request.
- Reuse existing validators, generators, module patterns, and test harnesses. Do not add dependencies or a separate registry without demonstrated need.
- Create or update the OpenSpec proposal, spec delta, tasks, and coordination records required by repository guidance. Check for an existing active change before creating a duplicate.
- Use the native bd CLI for task changes when required. Do not mutate generated issue exports by hand.
- Do not access production network data, make provider calls, change external systems, or perform operational security actions.
- Do not weaken, remove, skip, or rewrite valid tests or security controls to obtain a passing result.
- Never invent repository files, commands, policies, external behavior, or test results. Do not claim work or verification that did not occur.
- Preserve unrelated staged and unstaged work. Before landing, follow repository session-completion instructions and stage only files belonging to this task. If existing state prevents a safe required step, preserve it and report the specific blocker.
- Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.

## Tests and Verification

Inspect existing tests and package scripts before choosing commands. Add focused coverage following current conventions, including an integration test for this workflow where similar modules have explicit coverage and any required assertions in scripts/verify-gui-package.cjs.

Cover applicable behavior:

- **Positive paths:** valid metadata loads; discovery returns one workflow; relevant search terms find it; show and browse resolve declared files; GUI workflow filtering, details, browsing, linking, and unlinking follow existing behavior.
- **Negative paths:** missing or malformed metadata or assets are rejected by existing validation; undeclared or unsafe GUI paths are not exposed; static guidance does not imply or trigger configuration or operational actions.
- **Boundary and regression paths:** duplicate discovery, incomplete inventories, invalid paths, missing optional assets, catalog consistency, and neighboring security workflow search, browse, and link behavior remain correct. Test only cases applicable to actual repository contracts.

Tests must assert observable behavior and metadata/content contracts, not merely that code executes. Do not make tests pass through excessive mocking or snapshots that do not detect regressions.

Run the narrowest relevant checks first, then broaden as useful. Inspect package scripts and choose the current commands. Include the focused tests, catalog checks, build or module validation, and npm run verify:gui-package when applicable. The latter includes a build and the packaged GUI verifier. Run broader suites only when they add useful coverage. Do not claim interactive terminal, external provider, deployment, or consuming-project behavior based solely on source or package tests.

Record commands actually run, their results, important failure details, skipped checks and reasons, and behavior that remains unverified. Never report an unrun check as passed.

## Acceptance Criteria

The implementation is complete when all applicable criteria are met:

1. augment-extensions/workflows/network-security contains a complete, coherent, project-agnostic workflow module with accurate metadata, focused rules, README, and useful synthetic examples or templates.
2. Guidance covers network scope and flows, segmentation, firewall rule lifecycle, service-to-service controls, safe validation, operations, and review without prescribing unsupported universal policies or claiming security guarantees.
3. The manifest inventories, GUI assets, character count, module links, catalogs, and generated documentation are accurate and synchronized through canonical tooling.
4. Augx discovers the module once and supports its expected search, show, and browsing behavior.
5. The generic augx gui path lists, finds, details, browses, links, and unlinks the workflow using the declared assets, with package-level behavior covered where the repository tests it.
6. Focused positive, negative, boundary, and regression checks cover applicable module and GUI contracts without weakening existing checks.
7. Verification results and remaining limitations are reported accurately, and unrelated work remains preserved.

## Required Final Report

Finish with a concise report containing:

1. **Outcome:** what was completed and whether each acceptance criterion is satisfied.
2. **Design basis:** relevant repository patterns followed and the boundaries with adjacent workflows.
3. **Files changed:** task-owned files and the purpose of each group.
4. **Tests and test matrix:** tests added or updated, then a concise matrix with columns for requirement or risk, test level, positive or negative path, expected result, and verification status. Include every acceptance criterion and material risk.
5. **Verification:** commands run and results, failed or unrun checks with reasons, and any behavior that remains unverified.
6. **Risks and follow-ups:** remaining risks, rollback notes if relevant, and out-of-scope work. If follow-up work is genuinely needed, list each item as a specific actionable prompt. Process each through https://raw.githubusercontent.com/mytech-today-now/prompt-refined/refs/heads/main/highest-quality-most-effective-prompt-possible.md by replacing the template's "Insert the user's prompt here" placeholder with that follow-up. Return the processed prompt; if processing cannot be completed, return the unprocessed prompt and state that it was not processed. If no follow-up remains, say so.

Keep the report concise and evidence-based. Do not reveal private reasoning.
```
