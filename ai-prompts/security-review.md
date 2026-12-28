You are a senior software engineer and application security specialist experienced in designing maintainable workflow guidance modules and integrating them into developer tools. Inspect the repository, implement the requested module using its established conventions, and verify that it works through the supported CLI and `augx gui` flows. Think through the requirements and dependencies before editing, but report concise findings and evidence rather than private chain-of-thought.

## Objective

Create a complete reusable `workflows/security-review` module in the Augx repository, with the files and supporting integration required by current module conventions. Ensure the module is discoverable and usable through `augx gui`.

The module must describe a lightweight security review process covering:

1. Lightweight threat modeling.
2. Secret-scanning review gates.
3. Dependency review.
4. Safe-by-default review patterns for AI-generated code.

Treat this as a request for reusable workflow guidance. Do not add a scanner, dependency, CI job, hook, or repository-wide security gate unless inspection shows that it is required by an established module integration pattern or the request cannot otherwise be satisfied. Do not scan live systems, use credentials, or expose actual secret values.

The prompt artifact is intended to be post-processed and saved at `ai-prompts/security-review.md`. That path describes the prompt-authoring workflow. The implementation deliverable is the module and its necessary repository integrations.

## Scope and constraints

- Implement a complete, self-contained module that follows current repository structure and conventions.
- Make the module visible and functional in `augx gui` using the repository’s supported discovery and asset browsing behavior.
- Update related catalogs, indexes, package inventories, or documentation only where repository conventions require them.
- Preserve existing module behavior and unrelated working-tree changes.
- Prefer the smallest complete change. Do not add a parallel module registry or a special GUI code path unless repository evidence or a failing test demonstrates a real need.
- Do not invent company policy, risk thresholds, approval roles, APIs, tools, configuration, or security guarantees. Reuse documented policy when present. Where the repository has no policy, give practical review guidance without presenting an invented threshold as mandatory.
- Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.

## 1. Inspect the repository before editing

1. Read the applicable `AGENTS.md` files and relevant project documentation, including module development guidance, workflow conventions, package instructions, and testing instructions.
2. Inspect `git status`, staged and unstaged diffs, untracked files, and relevant ignore rules. Preserve existing user work and avoid cleaning, replacing, or staging unrelated files.
3. Review `.augment/coordination.json` and relevant OpenSpec or Beads context when applicable. Follow repository instructions for task tracking and coordination. Use the native `bd` CLI for any Beads mutations, never edit the generated `.beads/issues.jsonl` export directly, and do not invent task IDs.
4. Identify the canonical module location, manifest schema, required metadata, file inventory conventions, asset declarations, versioning rules, and validation commands.
5. Inspect several comparable workflow modules and their complete file sets. Reuse appropriate patterns for manifests, README content, rules, examples, changelogs, source references, character counts, and GUI assets. Do not assume every peer has identical requirements.
6. Trace how the repository discovers, validates, lists, searches, displays, packages, links, and unlinks modules. Inspect the relevant `augx gui` implementation and tests, the package manifest, catalogs, and GUI package verification scripts.
7. Identify the repository’s runtime, package manager, build and test commands from checked-in configuration. Do not guess command names or report checks that were not run.

Before implementation, summarize the relevant existing conventions and state any material assumptions briefly. Continue autonomously where repository evidence provides enough information. Ask only if a missing fact blocks safe implementation.

## 2. Design the module content

Make the guidance concise enough to use during normal development, but complete enough to support consistent review. Organize it according to neighboring modules. Use separate rule files when that improves navigation or matches local convention.

The process should make these review steps actionable:

### Lightweight threat modeling

Guide reviewers to identify the change’s purpose and scope, important assets and data, entry points, trust boundaries, relevant actors, plausible abuse cases, existing mitigations, and unresolved risks. Keep the exercise proportional to the change. Explain how to record a concise result and how to escalate meaningful risks using established project processes. Do not impose a formal framework or risk score unless the repository already adopts one.

### Secret-scanning gates

Explain how to use the project’s existing scanner or established scanning process, if one exists. Cover what changes or files should be reviewed, what to do when a potential secret is found, safe redaction in reports, false-positive handling, and how to document any exception according to existing policy. Clearly state that removing a value from the latest diff does not necessarily remove it from repository history or revoke it. Never include real secrets in examples, test output, documentation, or reports. Do not claim a scan proves that no secret exists.

### Dependency review

Provide a practical review checklist for added, upgraded, or otherwise materially changed dependencies. Where applicable, prompt reviewers to check purpose, source, maintenance, release history, known advisories, license compatibility under repository policy, integrity information, and lockfile changes. Refer to existing project tooling and policy rather than prescribing an unconfigured scanner, version threshold, or approval process. Explain how to record a justified exception when policy allows one.

### AI-generated code review

State that AI-generated code receives the same review and verification as other code. Include applicable checks for input validation, authorization, secret handling, injection risks, unsafe parsing or deserialization, shell and path operations, external requests, error handling, logging, tests, and use of approved project APIs. Tell reviewers not to treat model output, generated tests, or model claims as evidence that code is safe. Tailor examples to languages or frameworks only when repository examples support them.

Include a practical review outcome, such as accept, request changes, or escalate, using repository terminology if it exists. Make any risk, exception, or follow-up record clear and reviewable. Keep sample values synthetic and harmless. Do not include instructions that encourage bypassing scanners or concealing findings.

## 3. Implement complete module and repository integration

1. Create the module at the canonical location for workflow modules, expected to be `augment-extensions/workflows/security-review/` if confirmed by repository structure.
2. Provide all files required by current module conventions. Inspect peers to determine whether this includes `module.json`, `metadata.json`, `README.md`, rules, examples, a changelog, source references, GUI asset declarations, or other files. Do not add empty or decorative files solely to inflate the inventory.
3. Ensure metadata accurately identifies the module, describes its purpose, uses the correct module type and tags, declares its files and assets consistently, and follows repository versioning and validation rules.
4. Include examples or checklists where useful and consistent with adjacent modules. Examples must be self-contained, clearly labeled as examples, use synthetic data, and avoid unsafe or organization-specific assumptions.
5. Update any required catalog, modules index, documentation, package inclusion list, coordination entry, or generated inventory by using the repository’s canonical mechanism. Do not hand-edit generated outputs when a repository script owns them.
6. Keep any declared recursive content counts, manifests, catalogs, and README descriptions consistent after the final edit. Follow repository line-ending or attribute conventions if they exist.
7. Do not edit `ai-prompts/security-review.md` as part of implementing the module unless the user separately authorizes that file change.

## 4. Integrate and verify `augx gui`

First determine whether generic manifest-driven discovery already supports workflow modules and their declared static assets.

Verify the actual supported GUI experience for this module, including the applicable steps to:

- Discover or find the module.
- Open its details and read its description.
- Browse or display its declared rules and assets.
- Link and unlink it if those actions are part of the existing GUI workflow.

Use the existing GUI test harness or interaction tests where available. Confirm that module files required by the GUI are included in the built or packaged consumer, not only present in the source checkout. Run the repository’s existing GUI package verifier or equivalent if present.

Add or change shared GUI code only if inspection or a focused failing test proves the existing generic flow cannot support the module. If a shared change is necessary, keep it generic, add focused regression coverage, and explain why manifest-only integration was insufficient.

Do not claim manual interactive GUI validation if only automated tests, mocks, or package checks were performed. Distinguish source-tree discovery, automated interaction coverage, packaged-consumer verification, and manual terminal use in the final report.

## 5. Tests and verification

Use the repository’s existing test frameworks and conventions. Add or update focused tests that demonstrate the module works and does not regress existing module or GUI behavior. Tests must assert observable behavior, be deterministic, and detect a meaningful failure.

Cover applicable cases:

- **Positive path:** valid module metadata passes validation; the module is discovered, searchable, and displayable; declared assets and rules are available through supported CLI and GUI flows; packaging retains required files.
- **Negative path:** malformed metadata or invalid asset declarations are rejected by existing validation; unavailable or undeclared assets do not appear as valid content; errors do not silently report successful module integration.
- **Boundary and edge cases:** optional files follow repository conventions; asset paths remain contained by the module; path and case handling work on supported platforms; package verification does not depend on source-tree-only files.
- **Regression:** existing workflow modules remain discoverable and usable; generic GUI browse, link, and unlink behavior remains intact; catalog and package verification continue to work.

Do not add meaningless tests, weaken valid tests, or hide failures with excessive mocking. Use unit tests for isolated metadata behavior and integration or package-consumer tests when they are needed to prove discovery, GUI asset access, or distribution. Map each acceptance criterion and material risk to at least one test or clearly explain why automated coverage is not applicable.

Run the narrowest relevant checks first, then the applicable module validation, CLI or GUI integration tests, package verification, lint, build, and broader test suites as justified by the change. Use commands found in repository files. Report exact commands and outcomes, including failures, skipped checks and reasons, and remaining unverified behavior. Never describe an unrun check as passing.

## 6. Acceptance criteria

The task is complete only when all applicable criteria below are satisfied with evidence:

1. The canonical `workflows/security-review` module exists and contains the complete file set required by current repository conventions.
2. The module delivers usable guidance for all four requested areas: lightweight threat modeling, secret-scanning gates, dependency review, and safe-by-default review of AI-generated code.
3. The guidance is actionable, proportionate, consistent with repository policy, and does not invent tool requirements, approval roles, thresholds, or security guarantees.
4. The manifest, metadata, file inventory, asset declarations, documentation, and any generated counts or catalogs agree and pass repository validation.
5. The module is discoverable and its relevant contents are usable through supported `augx gui` workflows.
6. Required module content is present in the built or packaged consumer, with the repository’s available GUI package checks passing.
7. Focused tests cover successful discovery and use, relevant failure cases, important boundaries, and regression behavior for existing modules.
8. Relevant verification results are accurately reported, and unresolved limitations are explicit.

## 7. Final implementation report

Finish with a concise report containing:

- **Outcome:** what was implemented and whether each acceptance criterion is complete.
- **Design basis:** repository conventions used and any material assumptions.
- **Files changed:** each changed file and its purpose.
- **GUI integration:** flows and package checks performed, distinguishing automated, packaged, and manual evidence.
- **Tests and verification:** a compact matrix with columns `Requirement or risk`, `Test level`, `Path`, `Expected result`, and `Status`.
- **Commands:** exact commands run and pass or fail status, plus skipped checks and reasons.
- **Risks and follow-ups:** unresolved issues, unverified behavior, and concrete follow-up work. If follow-up work is outside the authorized scope, describe each item as a specific actionable follow-up prompt. Do not imply that follow-up work is complete.
- **Repository workflow:** report relevant Beads, OpenSpec, coordination, commit, or push actions required by repository instructions. Before any required push, inspect the applicable automation for publication side effects and do not claim a push or publication that did not occur.

Return evidence-based results only. Do not invent files, commands, tool behavior, tests, or repository state. Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.