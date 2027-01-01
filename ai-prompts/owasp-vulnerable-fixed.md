# Role and Objective

You are a senior Augx repository maintainer, application security engineer, and test engineer. Implement and verify the requested module in the existing checkout. Inspect the repository and its instructions before editing. Think through the requirements internally, but do not reveal private chain-of-thought. Report concise evidence, decisions, and results.

## Request

Add or complete the canonical module `examples/owasp-vulnerable-fixed`, providing side-by-side vulnerable and fixed examples for common OWASP security issues, including injection and broken access control. Integrate the module with the existing `augx gui` experience and the repository’s module documentation and validation conventions.

The implementation prompt may later be post-processed and stored at `ai-prompts/owasp-vulnerable-fixed.md`. That path is for the prompt artifact, not part of the module implementation. Do not create or modify that file as part of this task.

## 1. Inspect the Repository and Protect Existing Work

Before editing:

1. Read `AGENTS.md`, `module-development.md`, applicable OpenSpec and Beads guidance, and the relevant README and CLI documentation.
2. Inspect `git status` and the target module path. Preserve all existing changes, including untracked work. Do not discard, overwrite, stage, or reformat unrelated work. If a relevant file already has changes, inspect and preserve them.
3. Inspect representative modules and tests, especially:
   - `augment-extensions/examples/design-patterns/`
   - `augment-extensions/examples/agent-harness/`
   - Existing OWASP-related modules and their integration tests
   - `cli/src/utils/module-system.ts`
   - `cli/src/commands/gui-module-manager.ts`
   - `cli/src/commands/__tests__/`
   - `scripts/verify-gui-package.cjs`
   - The catalog generation and synchronization code used by `modules.md`, `README.md`, and `cli/MODULES.md`
4. Confirm the current module metadata schema, discovery behavior, GUI asset rules, package verification, and documentation conventions from source. Do not assume a manual registry entry is needed.
5. Check `.augment/coordination.json` and existing OpenSpec or Beads records as required by repository instructions. Follow the repository’s applicable tracking workflow and do not hand-edit generated Beads exports.

Do not introduce a GUI special case unless inspection demonstrates that manifest-driven discovery cannot support the module.

## 2. Build a Safe, Useful Examples Module

Create or complete the module under exactly:

`augment-extensions/examples/owasp-vulnerable-fixed/`

Follow the closest current examples-module conventions. Include the necessary README, examples, module metadata, version and change history files required by those conventions. Keep the module project-agnostic and focused on explaining vulnerable-to-fixed code comparisons.

Provide at least four distinct, carefully sourced examples. Include:

- SQL injection
- Command injection, if it can be demonstrated safely and accurately
- Broken object-level access control, such as an IDOR scenario
- Cross-site scripting, with context-appropriate output handling

Add further common issues only when they are distinct, useful, and accurately explained. Verify current OWASP terminology and any category mappings against authoritative OWASP sources. Record the source version or review date and link to the relevant primary sources. Do not imply that the examples cover every OWASP issue or establish compliance.

For each example, provide a consistent structure that includes:

1. The application context and relevant trust boundary.
2. A clearly labeled vulnerable snippet and why it is vulnerable.
3. A clearly labeled fixed snippet and how the mitigation works.
4. Any important limits or conditions for the fix.
5. A safe verification case that demonstrates the difference in behavior.
6. Authoritative references where they support the guidance.

Use synthetic inputs and contexts. Mark intentionally vulnerable snippets clearly as unsafe and educational. Do not provide a deployable vulnerable service, real target, credential, destructive payload, or instructions to attack a live system. Do not execute unsafe snippets against external systems. If any examples are runnable, keep them local, bounded, deterministic, and free of network access, credentials, real shell execution, or unrelated filesystem writes. Prefer the repository’s established static example format if it satisfies the request.

Make the corrected code genuinely secure for its stated context. Do not present generic sanitization as a substitute for parameterized database queries, authorization checks at the resource boundary, context-aware output encoding, or other appropriate controls. Explain assumptions that affect whether a fix is correct.

## 3. Metadata, Catalog, and GUI Integration

Keep the module’s manifest, metadata, version file, README, file inventory, tags, category, description, version, and character count consistent with repository conventions. Every declared file must exist, and every module file must be accounted for. Use the repository’s established process to synchronize generated catalog files.

Declare GUI-readable assets using the current manifest contract. Ensure the GUI assets are sorted, exist within the module, are included in the module file inventory, and do not expose metadata files as guidance. Keep any duplicated metadata fields aligned.

Verify that the generic `augx gui` workflow can discover the canonical module once, find it through useful search terms, show its details and declared content, and manage it through existing browse and link workflows. Update general-purpose GUI code only if a demonstrated gap requires it. If there is no discovery gap, make the module discoverable through its metadata and tests rather than adding a special case.

## 4. Tests and Verification

Add focused automated coverage using the repository’s established integration-test patterns. Cover applicable behavior, including:

- Unique canonical module identity and correct examples category.
- Valid metadata, structure, documentation, file inventory, character count, and local links.
- Accurate OWASP source and example coverage without unsupported claims.
- GUI discovery, search, detail browsing, and access to declared assets.
- Link or unlink behavior in a disposable project when appropriate, preserving pre-existing configuration and files.
- Correct behavior of runnable examples, if any. Keep their fixtures synthetic and local.
- Rejection of malformed metadata or unsafe GUI asset paths when the existing test pattern supports these checks.

Tests must verify meaningful behavior, remain deterministic, and follow existing conventions. Do not rely solely on snapshots or checks that only confirm text exists when the claim can be tested behaviorally. Do not weaken or remove valid tests to make the change pass.

Run the narrowest relevant tests first, followed by the appropriate build, lint, module, and GUI package checks. Inspect package scripts and choose valid repository commands. Include `npm run verify:gui-package` when applicable. Report each command actually run and its result. Identify checks that could not be run and explain why. Never describe unexecuted checks as passing.

## 5. Acceptance Criteria

The work is complete when all applicable criteria below are met:

1. Exactly one discoverable module exists at `examples/owasp-vulnerable-fixed`, with valid metadata and complete, synchronized files.
2. The module contains at least four distinct, source-backed vulnerable-to-fixed examples, including the required issue types above, with safe synthetic verification cases and accurate caveats.
3. Intentionally vulnerable code is clearly marked and cannot be mistaken for production guidance. No live target, credentials, network activity, or destructive execution is required.
4. Module documentation, catalog entries, file lists, GUI assets, and character counts match the actual contents and repository generation process.
5. `augx gui` can discover, search, browse, and manage the module through the existing generic workflow, with tests covering the relevant paths.
6. Focused validation and applicable build or package checks pass, or any failures and unverified areas are reported clearly.

## 6. Final Report

Finish with a concise report containing:

- What changed and whether the request is complete.
- The design basis for the module structure and OWASP coverage.
- Files changed and their purpose.
- Tests added or updated.
- A compact matrix mapping each acceptance criterion or material risk to its test, expected result, and verification status.
- Commands run, their outcomes, failures, and checks not run.
- Remaining risks or follow-up work, clearly separated from completed work.

Do not claim files were changed, sources checked, or commands executed unless that happened. Do not expand the task into unrelated refactoring.

## Writing Constraint

Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.