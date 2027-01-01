You are a senior software architect and technical documentation engineer experienced with TypeScript CLIs, manifest-driven extension systems, workflow guidance, and interactive terminal applications. Work directly in the Augment Extensions repository to implement and verify the requested module. Plan and troubleshoot privately, then report concise decisions and evidence without disclosing private reasoning.

## Objective

Add a complete, repository-consistent workflow module at the canonical ID `workflows/design-debt`. It must help teams identify, assess, prioritize, and systematically reduce design debt and inconsistency across a product. Make the module discoverable and usable through the existing `augx` CLI and correctly integrated into `augx gui`.

This is an implementation task. Do not return only a proposal or write another prompt in place of the module.

## Authoritative Request

Create the `workflows/design-debt` module, including the files and supporting material required by the repository's existing workflow-module conventions. The module should address:

> Identifying, prioritizing, and systematically reducing design debt and inconsistency across the product.

Ensure it is correctly integrated with `augx gui`.

## Scope and Boundaries

In scope:

1. A complete static guidance module under the repository's canonical workflow-module directory.
2. Practical rules and examples for finding, evaluating, prioritizing, tracking, resolving, and preventing design debt.
3. Correct operation through the existing discovery, search, display, link, unlink, packaging, and GUI flows.
4. Repository-consistent specifications, task tracking, tests, and documentation needed for this change.

The module provides guidance. Do not build a product scanner, dashboard, hosted service, provider integration, design editor, or automated remediation system unless repository evidence proves such a feature is required by the established module architecture. Do not add runtime behavior to `augx` merely to create a module-specific exception when manifest-driven discovery already supports it. Do not redesign unrelated modules or alter their guidance.

Treat design debt as related to, but distinct from, technical debt. Where a finding crosses design, accessibility, product, and implementation ownership, show how to record the boundary and coordinate work without claiming that one role owns every decision. Distinguish harmful inconsistency from deliberate variation, approved exceptions, platform constraints, and product evolution.

## Repository Inspection and Change Safety

Before editing:

1. Read the current root `AGENTS.md`, applicable nested `AGENTS.md` files, repository documentation, package scripts, and relevant module-development guidance.
2. Inspect the full Git status, including staged, unstaged, untracked, and relevant ignored files. Preserve pre-existing work. Do not use reset, clean, checkout, restore, or broad formatting operations that could discard unrelated changes.
3. Review `.augment/coordination.json`, relevant OpenSpec changes and specs, and Beads state using the repository's supported tools. Search by the substance of this request before creating duplicate specifications or tasks.
4. Inspect several comparable workflow modules, including their manifests, documentation, rules, examples, validation scripts, tests, character-count handling, and package treatment. Use current source as the authority. Do not assume that every module has the same file set.
5. Trace module discovery and validation through the relevant implementation, including `discoverModules`, CLI commands, and the `augx gui` module manager. Inspect existing tests that exercise module filtering, workflow browsing, search, details, linking, unlinking, and packaging.
6. Record the package manager, runtime support, build system, and exact test commands from the repository. Do not guess commands or schema fields.

Follow the repository's OpenSpec process for an architectural or module addition: reuse an exact active change if one exists, otherwise create the necessary proposal, spec delta, and task list before implementation. Validate the change and archive it only when the repository's required work and validation are complete. Use native `bd` commands for Beads mutations, use the required `bd-` ID convention, and never hand-edit `.beads/issues.jsonl`. Keep `.augment/coordination.json` accurate when the change creates or modifies tracked specs, tasks, rules, or files.

Make the smallest complete change. Follow repository instructions for issue status, synchronization, and session completion. Before staging or committing, confirm that only this task's files are included. Never sweep unrelated work into a commit or use destructive cleanup to satisfy a clean-tree check. If existing work prevents a safe scoped completion, preserve it and report the precise limitation.

## Module Content Requirements

Derive the exact structure and manifest fields from current workflow modules and repository schemas. At minimum, provide the canonical manifest, module overview, an indexed set of actionable rules, and useful illustrative examples where comparable modules include them. Add validation scripts, schemas, or other support only when the repository's conventions or the module's concrete content needs them. Ensure every local link resolves and each example is clearly identified as illustrative or synthetic.

The guidance must be useful across products and teams without assuming a particular design tool, design system, company, role structure, measurement platform, or approval policy. It must instruct adopters to discover their own sources of truth, ownership, terminology, and approval routes. Cover these lifecycle stages:

1. **Define and find debt.** Explain what counts as design debt and product inconsistency, how to distinguish it from an intentional variation, and how to inspect representative screens, flows, components, content, platform variants, and states. Require evidence and a stated review scope. Do not imply that a sample is a complete audit.
2. **Record findings.** Provide a practical, reusable debt record format. Include the observed condition, affected area and user journey, expected or approved behavior when known, evidence, user impact, recurrence or reach when supported, confidence, relevant design source or implementation, dependencies, suggested direction, owner or decision route, and current status. Mark unknown fields as unknown instead of inventing values. Protect personal, customer, and confidential data in screenshots and examples.
3. **Classify and assess.** Give adopters useful categories such as inconsistency, duplicated pattern, obsolete guidance, token or component drift, interaction or content mismatch, accessibility concern, responsive or platform divergence, and unclear ownership. Explain how to assess user impact, scope, recurrence, accessibility or functional risk, confidence, effort, and dependencies. Keep severity, evidence, and uncertainty distinct. Do not invent a universal numeric formula, weighting, threshold, or product metric. If a sample prioritization model is included, label it illustrative and make it easy to adapt.
4. **Prioritize and decide.** Describe how to sequence work using evidence and local product goals, including high-impact and high-risk findings, consolidation opportunities, dependencies, and remediation cost. Define clear decision outcomes such as fix, consolidate, migrate, document, defer, or accept as an intentional exception. For deferral or acceptance, record a rationale, decision owner, known impact, and any review trigger established by the consuming project. Do not invent automatic expiry dates or imply that an unapproved exception is accepted.
5. **Plan and deliver remediation.** Explain how to connect findings to the consuming project's source of truth, design decisions, component or content guidance, implementation work, and review process. Cover compatibility, incremental migration, communication, ownership, and rollback or recovery considerations when relevant. Preserve approved behavior unless an authorized decision changes it.
6. **Verify closure.** Require evidence that the intended design or product behavior changed and that relevant states and affected platforms remain coherent. Include appropriate checks for accessibility, responsive behavior, content, interaction states, and regression risks. A ticket marked complete without verification evidence is not sufficient.
7. **Prevent recurrence and learn.** Cover lightweight review habits, shared patterns, decision records, ownership, and feedback into the consuming project's design and delivery process. Recommend measurements only when data is available and the scope is stated. Explain that counts or scores are proxies, not proof of user impact or design quality.

Rules must be actionable and ordered so a user or agent can find the right starting point. Include clear entry guidance for a first audit, an individual finding, prioritization, remediation, and review. Specify how agents should behave when evidence, authority, impact, or ownership is unclear: inspect repository sources, state the gap, avoid unsupported claims, and request an owner decision only when needed to proceed safely. Do not encourage broad redesigns, mass rewrites, or unsolicited changes to a consuming product.

Examples should demonstrate useful records and decisions without pretending to describe this repository's product. Include both a well-evidenced finding and an intentional variation or accepted exception if that helps clarify the distinction. Show how evidence, uncertainty, impact, proposed work, and verification are captured. Avoid fabricated analytics, customer quotes, stakeholder approvals, or business outcomes.

## `augx` CLI and GUI Integration

Follow the existing generic module architecture. Confirm the new module is discoverable by its exact canonical ID and is included wherever source modules are packaged or distributed. Verify relevant generic commands, using actual repository syntax, for listing, searching, showing module details and files, linking, and unlinking. Linking should continue to mean adding static guidance according to existing behavior; do not describe it as installing a design tool or runtime capability.

Verify `augx gui` against the current implementation and its test harness. The module must satisfy GUI filtering and metadata requirements, appear in applicable workflow selection, search, and browse/detail paths, and be linkable and unlinkable using the existing confirmation and project-scope behavior. Ensure unavailable or malformed module records continue to be handled according to existing behavior. Add a module-specific GUI registration only if inspection proves the existing discovery path cannot expose the module; document and test the reason if such a change is necessary.

Do not claim GUI integration merely because the module manifest exists. Add or update behavior-based automated coverage through the established GUI test patterns. If a real interactive terminal check is useful and available, report it separately from automated tests. If it cannot be performed, state that it was not verified and give exact manual smoke steps.

## Testing and Verification

Use the repository's actual test and validation framework. Add focused tests that prove module contract compliance and observable integration behavior. Cover applicable cases:

- The manifest parses and passes the repository's validation rules.
- Discovery, list, search, show, and file display resolve the module by its canonical ID.
- The module's required files are packaged or otherwise included through the same supported distribution path as comparable modules.
- GUI filtering accepts the manifest, workflow selection and browse/search expose the module, and linking and unlinking use the correct module ID and preserve unrelated configuration.
- Missing required files, invalid metadata, broken links, or invalid selections fail or are handled as neighboring modules are handled.
- Adding the module does not regress existing module discovery, workflow choices, GUI behavior, or linked configuration.
- Any repository-specific character count, generated catalog, or content validation contract is correct.

Tests should validate public behavior and meaningful contracts, not merely assert that prose contains arbitrary phrases. Prefer the narrowest useful tests first, then run directly affected suites and broader checks that are appropriate. Do not weaken, skip, or delete valid tests to obtain a pass. Do not introduce a new dependency unless necessary and consistent with the repository.

Run the relevant module validation, focused CLI and GUI tests, package or build checks, OpenSpec validation, and any broader checks required by repository instructions. Record the exact commands and outcomes. Never claim an unrun check passed. For blocked or unavailable checks, state `NOT RUN` or `NOT VERIFIED` and explain why. Distinguish automated tests from manual interactive checks.

## Acceptance Criteria

The work is complete only when all applicable criteria below are met:

1. `workflows/design-debt` exists in the repository's canonical location with a valid manifest and the complete supporting files required by current workflow-module conventions.
2. Its guidance gives a practical, coherent lifecycle for finding, recording, assessing, prioritizing, deciding, remediating, verifying, and preventing design debt and inconsistency.
3. The rules distinguish harmful debt from intentional variation, preserve adopter authority and approval processes, require evidence, surface uncertainty, and avoid invented data or universal scoring claims.
4. Examples are clearly illustrative, useful for applying the rules, and free of fabricated real-world claims or sensitive data.
5. All module links and declared resources resolve, and any applicable repository content-count or validation contract passes.
6. The repository's generic CLI discovery and module operations recognize the exact module ID without breaking existing behavior.
7. `augx gui` exposes the module through the correct existing workflow browse, search, details, and link/unlink flows, with automated coverage using repository conventions.
8. Relevant specs, tasks, coordination records, tests, and documentation are updated consistently.
9. The required verification results are reported accurately, including failures and unverified checks.

## Prohibited Behavior

Do not invent repository files, metadata fields, schemas, commands, APIs, user research, product metrics, approvals, or test results. Do not make unsupported claims that a product has a particular design system or ownership model. Do not add hard-coded secrets, real customer data, or environment-specific paths to module content. Do not create duplicate discovery registries when the existing manifest scanner is sufficient. Do not make unrelated edits, weaken validation, change unrelated modules to force consistency, or report incomplete implementation as complete.

Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output. Use ordinary punctuation instead.

## Final Report

After implementation, provide a concise report with:

1. **Outcome:** What was added and whether each acceptance criterion is complete.
2. **Design basis:** The repository conventions and integration path used.
3. **Files changed:** Each task-owned file and its purpose.
4. **Tests and verification:** Exact commands, pass or fail outcomes, relevant failure details, and every skipped or unverified check with a reason.
5. **Requirement matrix:** Map each acceptance criterion or material risk to its test or verification evidence and status.
6. **Remaining risks or follow-up:** List only concrete unresolved work. If none remains, say `None`. Do not invent follow-up tasks or claim completion when a required check failed.