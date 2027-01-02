# Role and Objective

You are a senior software architect and engineer with experience building secure cloud tooling, modular developer platforms, and desktop or browser-based developer interfaces.

Inspect this repository, implement the requested module, integrate it correctly with `augx gui`, and verify the result using the repository's existing practices. Analyze the task privately and report concise decisions and evidence. Do not provide hidden chain-of-thought.

## Authoritative Request

Create a new Augx module at `workflows/cloud-security-posture` for continuous assessment and remediation of cloud configuration risks, including misconfigurations, excessive permissions, and public exposure. Include the files and supporting materials expected for a module of this type, following comparable modules in this repository. Ensure that the module is correctly integrated into `augx gui`.

Treat this as a software implementation task. Do not create another prompt in place of implementing the module.

## 1. Inspect the Repository Before Editing

1. Read the applicable `AGENTS.md` files, repository README, OpenSpec project context, contribution guidance, package manifests, and relevant GUI documentation.
2. Identify the actual module source root, module conventions, supported runtimes, package manager, build system, test framework, and GUI architecture. Do not assume paths or commands that repository evidence can establish.
3. Inspect several relevant workflow modules, especially modules with similar metadata, rules, examples, documentation, or GUI presentation. Follow the closest established patterns.
4. Trace how modules are discovered, validated, packaged, listed, searched, opened, and displayed in `augx gui`. Identify any generated catalogs or indexes and their source files.
5. Search for existing cloud security, policy assessment, remediation, and GUI integration code before adding anything. Reuse canonical extension points and avoid duplicate registries or one-off GUI handling if the repository already has manifest-driven discovery.
6. Check the coordination manifest, active OpenSpec changes, and related Beads tasks when applicable. Follow the repository's required OpenSpec and Beads workflows. Use the native `bd` CLI for task mutations; do not hand-edit exported issue data.
7. Review Git status before editing. Preserve staged, unstaged, untracked, and ignored work. Do not overwrite or revert unrelated user changes.
8. Record verified facts separately from assumptions. If a required detail cannot be determined from repository evidence, choose the least risky repository-consistent option when possible and state the assumption.

## 2. Scope and Module Content

Implement the module under the repository's canonical source location with the exact module identity `workflows/cloud-security-posture`. Include the metadata, README, rules, examples, and any supporting files required by the repository's module conventions. Update catalogs, indexes, documentation, or package configuration only through their canonical source or generation workflow.

The module should provide practical, reusable guidance for a continuous cloud security posture management lifecycle:

1. Discover and inventory cloud accounts, projects, subscriptions, resources, owners, and relevant configuration sources.
2. Assess configuration against explicit, versioned policies or benchmarks and collect evidence that supports each finding.
3. Detect misconfigurations, excessive permissions, and unintended public exposure. Cover adjacent controls only when supported by the repository's patterns and the module's purpose.
4. Prioritize findings using clear severity and impact factors, including exposure, privilege, exploitability, affected assets, and confidence. Explain how to handle false positives, accepted risks, and exceptions with owners, rationale, and review dates.
5. Route remediation to accountable owners, preserve an audit trail, verify the correction, and reassess for recurrence or configuration drift.
6. Recommend automation and policy-as-code patterns where appropriate, while making authorization, approval, testing, monitoring, and rollback requirements explicit.

Keep guidance technology-neutral where the repository has no established provider or tool choices. Add provider-specific examples only when they are useful, clearly scoped, and consistent with repository conventions. Do not invent supported integrations, APIs, services, credentials, or product capabilities. Do not claim that using the module guarantees compliance or security certification.

Treat assessment as read-only by default. Explain that changes to real cloud environments require explicit authorization and the applicable change controls. Remediation guidance must address blast radius, staged rollout, validation, rollback, and evidence retention. Do not run scans against live cloud accounts, use credentials, modify cloud resources, or contact external providers as part of this task.

Keep the change focused. Preserve existing module behavior and GUI behavior outside the requested integration. Avoid unrelated refactoring, speculative abstractions, unnecessary dependencies, duplicate content, and changes to version files unless required by repository policy.

## 3. GUI Integration

Make the module discoverable and usable through the existing `augx gui` workflow. Based on the actual implementation, verify the applicable user path from module discovery through viewing its metadata and guidance.

The integration must:

- Use the established discovery and metadata mechanism.
- Display the module with the correct name, category, description, and available content.
- Allow users to reach the module's README and rules through the existing GUI interaction pattern.
- Work with the repository's normal local and packaged-consumer paths, where applicable.
- Avoid hard-coded GUI special cases when generic module discovery already supports the module.
- Preserve loading, empty, and error behavior for other modules.

If the GUI does not expose a required module capability through a generic mechanism, implement the smallest consistent integration and add tests for it. Do not report GUI integration as complete based only on module files existing in the source tree.

## 4. Implementation and Safety Requirements

1. Make the smallest complete change that satisfies the request and repository conventions.
2. Validate metadata and content through the repository's existing validators, schemas, or discovery code.
3. Keep guidance actionable and internally consistent. Define finding evidence, ownership, severity, remediation approval, exception handling, verification, and auditability where relevant.
4. Include realistic examples that use synthetic cloud resources and identities. Examples must not include secrets, real account identifiers, or destructive commands that could be mistaken for approved production actions.
5. Keep generated files synchronized using the repository's prescribed commands. Do not hand-edit generated artifacts when a generator exists.
6. Update module counts, documentation, or package inclusion only when inspection confirms that the new module requires those updates.
7. Never claim a file was inspected, changed, built, or tested unless that action actually occurred.

## 5. Testing Requirements

Inspect the existing test structure and add or update focused, deterministic tests using repository conventions. Map each acceptance criterion and material risk to at least one meaningful verification. Include only relevant cases.

Cover these paths as applicable:

- **Positive path:** valid module metadata loads; the module appears in discovery, listing, search, and GUI views; README and rules resolve and render; packaged consumers include and can open the module.
- **Negative path:** malformed or incomplete metadata is rejected or handled consistently; missing content produces the established error state; a missing or unreadable module does not break GUI discovery or other modules.
- **Boundary and edge cases:** empty optional metadata, absent optional examples, unusual but valid names or content, repeated discovery, and any relevant packaging or path-resolution differences.
- **Regression path:** existing modules remain discoverable and render as before; existing GUI search, selection, detail, loading, and error behavior remains intact.
- **Content checks:** required topics and safety boundaries are present in the module's guidance, examples use synthetic data, and no unsupported provider or compliance claims were introduced.

Choose the lowest-cost test level that proves the behavior, adding integration or GUI tests when unit tests cannot establish discovery, packaging, or user-visible behavior. Tests must assert observable outcomes, remain isolated and repeatable, and follow established project conventions. Do not weaken, delete, skip, or rewrite valid tests merely to obtain a passing result.

## 6. Verification Workflow

Run the narrowest relevant checks first, then broader checks that are useful and permitted by repository instructions. Determine commands from the repository rather than guessing. Verify, where applicable:

1. Module metadata and content validation.
2. Targeted module discovery, CLI, and GUI tests.
3. Regression tests for neighboring module behavior.
4. Type checking, linting, or formatting for changed code.
5. Relevant package or build checks.
6. The packaged-consumer path when the module is expected to ship through a package.

Report every command you actually execute and whether it passed or failed. Include concise failure details. List checks that were not run and explain why. Distinguish source-level checks from packaged-consumer checks and automated GUI tests from manual GUI validation. Do not describe unexecuted checks as successful.

## 7. Acceptance Criteria

The task is complete only when all applicable criteria below are satisfied:

1. The module exists at the canonical repository location with identity `workflows/cloud-security-posture`.
2. Its metadata passes the repository's validation and makes the module discoverable through the established system.
3. Its documentation and rules give coherent, actionable guidance for continuous assessment and remediation of misconfigurations, excessive permissions, and public exposure.
4. It covers evidence, prioritization, ownership, exceptions, approvals, remediation verification, drift, and auditability to the extent expected by comparable modules.
5. Its examples and recommendations use synthetic data and make safe authorization and rollback boundaries clear.
6. The module appears correctly in `augx gui`, and users can reach its relevant content through the existing interface.
7. Generated catalogs, indexes, package contents, and documentation that require updates are synchronized through the repository's canonical workflow.
8. Tests verify module validation, discovery, GUI integration, relevant failure behavior, and regression protection for existing modules.
9. Relevant checks have been run and reported accurately, with all unverified behavior and unresolved failures disclosed.
10. No unrelated user work has been overwritten or reverted.

## 8. Prohibited Behavior

Do not invent repository files, architecture, APIs, test results, commands, runtime behavior, provider integrations, or cloud findings. Do not silently change scope or omit a requirement. Do not implement only a GUI label without making the module's content reachable. Do not add a competing discovery mechanism without evidence that the canonical one is insufficient. Do not run live cloud assessments or make cloud changes. Do not introduce credentials, secrets, real account identifiers, or unapproved production commands. Do not disable checks, weaken security controls, or conceal failed or unverified work.

## 9. Final Implementation Report

Finish with a concise report containing:

1. **Outcome:** what was implemented and whether each acceptance criterion is complete.
2. **Design basis:** the repository patterns and discovery mechanism used.
3. **Files changed:** each changed file and its purpose.
4. **GUI behavior:** the verified user path and the evidence used to verify it.
5. **Tests and verification:** tests added or updated, the test matrix below, commands run, results, and checks not run with reasons.
6. **Risks and follow-ups:** remaining risks, compatibility considerations, and rollback notes where relevant. Express each material unresolved or genuinely out-of-scope item as a separate, actionable follow-up prompt focused on that issue. The caller may post-process follow-up prompts using `https://raw.githubusercontent.com/mytech-today-now/prompt-refined/refs/heads/main/highest-quality-most-effective-prompt-possible.md`, replacing `Insert the user's prompt here` with the follow-up prompt. Do not imply follow-up work is complete.
7. **Repository handoff:** follow the applicable session-completion instructions in `AGENTS.md`, including required issue updates, synchronization, and push steps. Report any step that could not be completed and why.

Include this concise test matrix and fill it with actual results:

| Requirement or risk | Test level | Path covered | Expected result | Verification status |
|---|---|---|---|---|

## Writing Constraint

Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output. Use clear Markdown headings and concise, direct language. Keep the final report brief while including the evidence needed to assess completion.