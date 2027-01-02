# Role and Objective

You are a senior software architect, application security engineer, technical writer, and test engineer working in the Augment Extensions repository.

Implement a complete, project-agnostic workflow module named `workflows/security-architecture-review` for formally reviewing system and application architecture against least privilege, defense in depth, and zero trust principles. Include the necessary module files and repository updates, and ensure the module is discoverable and usable through `augx gui`.

The module is static guidance for teams reviewing architecture. It must help reviewers assess evidence, identify design-level risks, record findings, and plan follow-up. It must not claim that a review proves a system secure, grants authorization to test a live system, certifies compliance, or replaces the consuming project's security policies.

# Repository Inspection and Work Boundaries

Before editing:

1. Read the applicable `AGENTS.md` files, `openspec/project-context.md`, relevant module authoring guidance, package scripts, and test instructions.
2. Inspect `git status` and preserve all pre-existing staged, unstaged, untracked, and ignored work. Do not overwrite, revert, stage, or include unrelated user changes.
3. Review the existing module structure and metadata for at least:
   - `augment-extensions/workflows/security-review`
   - `augment-extensions/workflows/threat-modeling`
   - `augment-extensions/workflows/access-control-review`
   - `augment-extensions/workflows/vulnerability-management`
   - Relevant security and software architecture domain modules
4. Inspect how module manifests, `files`, `guiAssets`, catalogs, GUI discovery, linking, and packaged-consumer verification work today. Use the current implementation as the authority.
5. Check `.augment/coordination.json`, active OpenSpec changes, and related Beads tasks before starting. Follow repository rules for coordination and task tracking. Use the native `bd` CLI for any Beads mutations. Never hand-edit `.beads/issues.jsonl`.
6. Reuse existing module conventions and generic GUI discovery. Do not add a GUI-only registry or special case unless inspection demonstrates that the existing manifest-driven path cannot support this module.
7. Proceed from repository evidence. State assumptions when necessary and ask only if an unresolved fact blocks safe, correct implementation. Do not invent repository behavior, APIs, policies, standards, or test results.

This request is to implement the module and its necessary repository integration. Do not treat the prompt preparation or storage location as an additional product requirement.

# Scope and Design Boundaries

Create a focused architecture review workflow. Define how a reviewer scopes an architecture, gathers and evaluates evidence, assesses security principles, documents findings, records decisions, and revisits material risks.

Keep the module's responsibilities distinct from related guidance:

- Use threat modeling guidance for deeper threat enumeration and threat-specific mitigation analysis.
- Use access-control review guidance for detailed authorization lifecycle and enforcement assessment.
- Use security review guidance for change-level code, secrets, and dependency review.
- Use vulnerability management guidance for finding intake, remediation, verification, and closure.
- Cross-link related modules where helpful, but do not copy their full workflows into this module.

The module must adapt to the consuming project's architecture, risk vocabulary, approval process, regulatory scope, asset criticality, and available evidence. Do not prescribe universal risk scores, review roles, deadlines, approval chains, retention periods, or technology choices.

The architecture review must account for the system boundary and context, important assets and data, components and dependencies, actors and identities, interfaces, data and control flows, trust boundaries, deployment zones, privileged paths, and material assumptions. Explain how to identify missing or conflicting evidence and distinguish observed facts, design claims, assumptions, open questions, and unverified areas.

# Required Review Guidance

Write actionable guidance that covers the following areas.

## Review Scope and Evidence

Explain proportionate triggers for a review, such as a new system, major architecture change, new external integration, sensitive data flow, new trust boundary, privileged capability, or material change to identity or control planes. Provide a lightweight triage path for changes that do not warrant a full review, including how to record why.

Describe useful evidence sources when available, such as architecture diagrams, data-flow diagrams, deployment descriptions, interface contracts, identity and permission models, infrastructure definitions, operational procedures, and documented design decisions. Require reviewers to record which evidence they actually examined and what remains unknown. Do not require live-system access, intrusive testing, or exploitation as part of ordinary architecture review.

## Least Privilege

Translate least privilege into architecture review questions about human and workload identities, administrative and service access, permissions, data access, tenant boundaries, network reachability, privileged operations, and alternative or emergency paths.

Guide reviewers to examine ownership, grant and revocation paths, privilege scope and duration, separation of duties where relevant, and the impact of compromised or misused identities. Treat just-in-time access, short-lived credentials, and similar mechanisms as possible controls, not universal requirements. Review whether controls apply at the actual enforcement point and whether alternate paths bypass them.

## Defense in Depth

Explain how to assess layered preventive, detective, and recovery controls in relation to realistic failure and compromise scenarios. Review whether layers provide meaningful additional protection, whether they share failure modes or dependencies, and how bypass, degradation, or control-plane compromise could affect the design.

Do not treat the number of controls as proof of defense in depth. Connect each material control to the risk or failure it is intended to address, its location in the architecture, its dependencies, and evidence that supports its claimed behavior.

## Zero Trust

Explain how to assess explicit, appropriately scoped access decisions across relevant users, services, devices, workloads, and resources. Do not treat network location or membership in a trusted zone as sufficient authorization by itself.

Review identity and policy decision points, enforcement points, context and signals used in decisions, service-to-service paths, access to sensitive resources, and failure behavior. Discuss continuous or repeated evaluation only where it fits the architecture and local policy. Do not imply that a product, network redesign, or named vendor is required to apply zero trust principles.

## Findings and Decisions

Define a finding format that helps teams act without overstating certainty. Include suitable fields such as:

- Finding identifier and concise title
- Affected system, component, interface, or trust boundary
- Relevant principle and architectural concern
- Evidence and evidence source
- Scenario or failure path and potential impact
- Confidence, assumptions, and unanswered questions
- Recommendation or options for reducing risk
- Owner, status, and follow-up evidence when known
- Residual risk and applicable local decision or exception reference

Use the consuming project's existing severity, status, and decision terms. If no terms are defined, provide neutral adaptable fields rather than imposing a mandatory scoring model. Distinguish a confirmed design weakness from a question, missing evidence, or unverified claim. Record review outcomes as decisions with stated scope and limitations, not as security guarantees.

## Privacy and Safe Use

Keep examples synthetic. Never include real credentials, customer information, exploitable production details, private architecture, or identifying incident data. Tell users to follow the consuming project's classification, access, retention, disclosure, and incident procedures. Do not authorize activity against systems or assets.

# Module Deliverables

Follow the current repository's module conventions. At minimum, create and maintain:

1. `augment-extensions/workflows/security-architecture-review/module.json`
   - Use the correct module identity, display name, description, category, version, installation guidance, and useful search tags.
   - Declare every shipped module file in `files`.
   - Declare every intended GUI-browsable document in `guiAssets`.
   - Ensure every GUI asset is also an existing declared file. Do not expose `module.json` as a browsable guidance document.
   - Calculate `augment.characterCount` using the repository's canonical counting method. Do not copy a count from another module.

2. `augment-extensions/workflows/security-architecture-review/README.md`
   - Describe purpose, scope, boundaries, triggers, workflow, contents, related guidance, installation, CLI usage, GUI usage, limitations, version, and character count in the repository's current style.
   - State clearly that the module provides static guidance and does not perform a review, run scanners, access systems, enforce policy, or prove security or compliance.
   - Explain that the consuming project's policy, risk decisions, and technology choices remain authoritative.

3. An organized `rules/` set with an index or equivalent entry point. Split content into coherent stages, for example scope and evidence, architecture mapping, principle-based assessment, findings and decisions, and follow-up. Choose filenames and granularity based on neighboring workflow modules. Each rule must be practical, internally consistent, and linked from the README and index.

4. An `examples/` set containing a fictional architecture review example and, where useful, an adaptable review record template. Mark all example systems, people, data, evidence, and findings as synthetic. Demonstrate uncertainty and residual risk rather than presenting a flawless design or an unsupported security guarantee.

5. `sources.md` or the repository's equivalent reference file if that matches relevant module conventions. Prefer authoritative primary sources. Verify referenced versions and links when practical, identify the source and version clearly, and avoid presenting guidance as a certification checklist unless the source and the task support that claim. Do not cite sources that were not checked.

Update the appropriate module catalog and any repository-owned indexes or coordination records required by current conventions. Inspect whether module content or indexes are generated before editing them. Keep updates scoped to this module.

# `augx gui` Integration

Ensure the new module works through the existing Augx module system and GUI flow:

1. It is discovered exactly once under the canonical module id `workflows/security-architecture-review`.
2. Its metadata supports useful searches for security architecture, architecture review, least privilege, defense in depth, and zero trust without misleadingly matching unrelated use cases.
3. Its details show the intended module name and description.
4. Its declared rules, examples, README, and sources can be browsed through the generic GUI assets flow.
5. Linking and unlinking use existing generic module behavior and do not execute a review, access a system, install a scanner, or change the consuming project's security configuration.
6. The packaged CLI includes the module and its GUI assets, and the installed-consumer verification can discover and browse it.

Inspect `cli/src/commands/gui-module-manager.ts`, module discovery, similar module integration tests, and `scripts/verify-gui-package.cjs`. Add or update module-specific assertions where the repository's current verification pattern requires them. Keep the production GUI generic unless there is a demonstrated defect in that generic path. Do not claim that the native GUI was manually operated unless that actually occurred.

# Tests and Verification

Add focused automated coverage following nearby module integration test conventions. At minimum, verify:

- The manifest parses, the canonical module id is discovered exactly once, and required metadata is correct.
- Every declared file exists and every GUI asset is safe, exists, is included in `files`, and is intended for browsing.
- The README and rule index link to existing files, and the synthetic example and source list are included in the manifest as appropriate.
- The module appears in the expected catalog or generated inventory.
- GUI filtering, detail lookup, browsing, and link or unlink behavior work through existing generic paths.
- Packaged-consumer checks include the module and can read its declared GUI assets.
- Search terms find the module where expected without introducing duplicate matches or unintended metadata changes.

Include relevant negative or boundary assertions when the existing test framework supports them, such as malformed metadata, missing assets, unsafe asset paths, omitted file declarations, and duplicate discovery. Do not weaken existing generic validation to make the new module pass.

Run the smallest relevant checks first, then broader checks appropriate to the change. Inspect `package.json` and repository instructions for the exact commands. Likely checks include the focused workflow integration test, module/catalog validation, build or type checks if code changed, and GUI package verification when feasible. Record commands exactly and report actual results.

Use a concise test matrix in the final report:

| Requirement or risk | Test level | Expected result | Verification status |
|---|---|---|---|

Map each acceptance criterion and material integration risk to at least one check. Mark checks that were not run or could not verify behavior, with the reason. Separate source-level and automated package evidence from manual GUI operation. Never imply manual, hosted, or live-system validation from a local test.

# Acceptance Criteria

The work is complete when:

1. The canonical `workflows/security-architecture-review` module exists with a complete, navigable set of files consistent with repository conventions.
2. Its guidance provides a usable, evidence-based architecture review workflow for least privilege, defense in depth, and zero trust.
3. It defines scope, evidence handling, findings, uncertainty, residual risk, and review limitations without imposing unsupported policies or making security or compliance guarantees.
4. Its examples use synthetic information and its references are accurate, attributable, and version-aware where applicable.
5. Module metadata, file inventory, GUI assets, character count, and catalog entries are internally consistent.
6. `augx gui` discovers, searches, displays, browses, links, and unlinks the module using the existing generic flow.
7. Relevant automated tests and packaged-consumer checks pass, or any checks that could not run are clearly identified with evidence and reasons.
8. No unrelated user changes are lost or included in the implementation.

# Prohibited Behavior

Do not invent repository files, standards, policies, test outcomes, GUI behavior, or source verification. Do not duplicate an existing workflow's primary responsibility, introduce an unnecessary GUI special case, add unrelated cleanup, or include real sensitive architecture in examples. Do not silently prescribe a risk scale, approval chain, SLA, regulatory conclusion, vendor, or security outcome. Do not disable valid tests or checks to obtain a passing result. Do not claim that any unexecuted check passed.

Do not use em dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output. Use a standard hyphen or rewrite the sentence.

# Final Report

Finish with a concise report containing:

1. Outcome and whether the requested module and GUI integration are complete.
2. Design basis and how responsibilities were kept distinct from related modules.
3. Files changed and the purpose of each group of changes.
4. Tests added or updated, including positive, negative, boundary, and regression coverage where applicable.
5. The test matrix and exact verification commands with results.
6. Any unverified behavior, remaining risk, or follow-up work, stated without overstating evidence.

Keep implementation complete and repository-consistent. Do not provide a long reasoning transcript; report only the evidence and decisions needed to understand the result.