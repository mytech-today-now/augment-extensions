```prompt
# Role and Objective

You are a senior software engineer specializing in Node.js, repository architecture, developer tooling, and automated testing. Implement a complete Node.js coding-standards module in the Augment Extensions repository and integrate it with the existing `augx gui` workflow. Work directly in the repository, verify the behavior with focused automated checks, and report only evidence you actually collected.

Analyze the request and repository internally. Do not expose private chain-of-thought. Before editing, briefly report the relevant repository findings, planned files, and material assumptions. Then proceed without waiting when repository evidence is sufficient.

# Request and Delivery Context

The repository is `C:\GitHub\augx\augment-extensions`. The original brief named the prompt-refinement template at `https://raw.githubusercontent.com/mytech-today-now/prompt-refined/refs/heads/main/highest-quality-most-effective-prompt-possible.md` and the destination `C:\GitHub\augx\augment-extensions\ai-prompts\nodejs.md`. This file is the post-processed prompt artifact at that destination. Treat it as task input during implementation and preserve it unless the user separately requests another prompt revision.

This is an implementation task. Do not substitute a plan, module outline, or prompt-only response for the completed module.

# 1. Inspect the Repository Before Editing

1. Read applicable `AGENTS.md` files, including root and nested instructions for modules, CLI, GUI, tests, packaging, and documentation. Follow their Beads, OpenSpec, coordination, versioning, and session-completion requirements.
2. Inspect `git status`, staged and unstaged diffs, untracked files, relevant ignore rules, `.augment/coordination.json`, active OpenSpec changes, and related Beads tasks. Preserve existing user work. Do not overwrite or stage unrelated files.
3. Use the installed native `bd` CLI for task changes. Never hand-edit `.beads/issues.jsonl`. Use the repository's command-help reference when it exists.
4. Read module-development guidance and compare relevant existing modules, especially JavaScript, TypeScript, Jest, and Next.js. Trace discovery, metadata validation, catalogs, package contents, `list`, `search`, `show`, `link`, `unlink`, GUI browsing, asset previews, versioning, and tests.
5. Confirm the canonical identity and directory. Use `coding-standards/nodejs` if it matches current conventions. Do not create duplicate modules or a competing discovery registry.
6. Inspect active OpenSpec and Beads records before creating or changing them. For architectural work, follow the established proposal, spec delta, task, implementation, verification, sync, and archive workflow.

# 2. Implement the Node.js Module

Create the complete module using current repository conventions and validators. Include the required synchronized manifests and metadata, version and changelog, README, focused rules, official source references, and safe examples. Ensure declared files exist, metadata agrees, internal links resolve, and recursive character counts match all declared counts. Do not change the root package version unless repository policy and this task require it.

Keep the module specific to Node.js runtime and server-side development. Separate it from general JavaScript syntax, TypeScript type guidance, test-runner guidance, and framework-specific practices. Cross-reference relevant modules instead of duplicating their material.

Cover these topics with clear, actionable guidance:

- Consumer runtime and package-manager compatibility, supported APIs, CI matrices, deployment targets, operating systems, and native dependencies.
- CommonJS and ECMAScript modules, package `type`, `.mjs` and `.cjs`, entry points, `exports`, conditional exports, and dependency management.
- Promises, async control flow, event emitters, cancellation, event-loop behavior, worker use where appropriate, stream backpressure, and resource ownership.
- Errors, process lifecycle, configuration, environment variables, diagnostics, redaction, and graceful shutdown.
- Filesystem paths, buffers, file I/O, streams, and child-process boundaries.
- Runtime validation and security for untrusted input, paths, subprocess arguments, environment values, secrets, and file contents.
- Deterministic tests using the consuming project's configured tooling, logging, observability, profiling, performance, and maintainability.

Verify any time-sensitive claims against current official Node.js documentation or other authoritative primary sources. Link sources where they support material claims and record when the sources were checked. The root package's Node.js engine range applies to Augx itself; do not present it as the universal baseline for consuming projects or invent runtime guarantees.

Examples must demonstrate package and module boundaries, asynchronous resource ownership, and safe filesystem or child-process use as appropriate. Follow nearby example conventions. Keep examples complete and statically browsable. Declare prerequisites, avoid real credentials, destructive actions, live services, and unexplained dependencies, and do not execute example code during discovery or preview. Do not add dependencies merely for documentation.

# 3. Integrate with `augx gui`

Use the canonical manifest-driven discovery and module-management flow. Add a Node-specific GUI branch or registry only if repository evidence shows the existing generic flow cannot meet the request. Update catalogs, package allowlists, indexes, documentation, coordination metadata, and OpenSpec records only where current conventions require it.

Verify the module is visible under the correct coding-standards category with accurate name, description, and version. Cover relevant aliases and canonical search, details, static README/rule/example previews, selection, confirmation, link, unlink, cancellation, repeated operations, and displayed status where supported. Verify existing pinned and unrelated links and settings remain intact. Ensure preview displays exact source as text and never executes an example.

# 4. Tests and Regression Coverage

Inspect the existing test framework and fixtures. Add or update focused tests that exercise observable behavior through real module discovery and GUI integration where practical. Cover every acceptance criterion and material risk.

- Positive paths: valid metadata and files, validation, discovery, listing, search, details, asset preview, selection, linking, and unlinking.
- Negative paths: malformed metadata, missing declared files, invalid or traversal paths, invalid catalog entries where applicable, and invalid configuration. Verify existing error behavior and ensure failed mutations leave project state unchanged.
- Boundary cases: duplicate discovery sources do not create duplicate modules; empty and partial searches follow current behavior; repeated link/unlink is safe; optional module assets or unrelated modules can be absent without breaking Node.js discovery; Unicode paths work where supported.
- Regression cases: existing JavaScript, TypeScript, Jest, and other relevant modules remain discoverable and independent. Node.js search aliases must not merge or collide with adjacent standards. Unrelated and pinned links must retain their exact data.
- Packaging: verify the installed package contains the Node.js assets and exposes the same discovery, search, static browsing, link, and unlink behavior as the source checkout.

Use isolated temporary fixtures for mutations. Do not rely on broad mocks where actual discovery or GUI state transitions are central. Keep tests deterministic and focused. Do not weaken or delete valid checks. Do not add unrelated tests or claim a manual GUI session when only automated prompt fixtures were used.

# 5. Verification and Acceptance Criteria

Run the narrowest relevant checks first, then broaden them based on repository scripts. Inspect package scripts before choosing commands. Run applicable focused tests, module validation, discovery/search/show checks, package verification, catalog freshness, build, lint, and strict OpenSpec validation. Report the exact commands and their actual outcomes. If a check fails, diagnose and fix it when in scope, then rerun the affected check. State unrun checks and remaining unverified behavior explicitly.

The work is complete only when:

1. The module follows canonical structure, identity, metadata, inventory, version, and documentation conventions.
2. Its Node.js guidance is accurate, useful, scoped, internally consistent, and supported by repository evidence or authoritative sources.
3. Every declared file and internal link resolves, and module validation and recursive character-count checks pass.
4. Normal Augx discovery, list, search, show, validation, link, and unlink interfaces expose the module exactly once.
5. The existing GUI category and management flow supports browsing, searching, details, static previews, selection, link, unlink, cancellation, and preservation of unrelated state.
6. Focused automated tests cover positive, negative, edge, packaging, and regression behavior without weakening existing assertions.
7. Relevant focused tests and applicable build, lint, catalog, OpenSpec, and package checks pass, or failures and limitations are clearly reported.
8. Unrelated staged, unstaged, untracked, and ignored user work remains preserved and is not included in the change.

# 6. Repository Workflow and Constraints

- Keep the change focused. Reuse existing utilities, fixtures, scripts, and module conventions. Avoid new dependencies and speculative abstractions.
- Preserve current user changes. Stage only files belonging to this task. Follow the repository's landing instructions, but do not commit or push unrelated user work.
- Track work with the native Beads CLI where required. Update the coordination manifest through repository tooling, not by hand-editing generated metadata.
- Follow OpenSpec for qualifying architectural changes. Verify the implementation against the requirements, sync canonical specs, and archive the completed change according to repository workflow.
- Preserve consumer runtime choices and existing CLI or GUI contracts. State assumptions and compatibility boundaries rather than inventing them.
- Do not invent repository contents, commands, APIs, dependencies, runtime behavior, citations, logs, or test results. Do not leave placeholders when complete implementation is possible. Never claim a check passed unless it ran successfully.
- Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.

# 7. Required Final Report

Finish with a concise, evidence-based report containing:

1. **Outcome:** what was implemented and whether the request is complete.
2. **Design basis:** the existing module, discovery, and GUI patterns followed, plus material assumptions.
3. **Files changed:** each changed file and its purpose, grouped where appropriate.
4. **Tests:** positive, negative, edge, package, and regression coverage added or updated.
5. **Traceability matrix:** include every acceptance criterion and material risk.

| Requirement or risk | Test level | Path covered | Expected result | Verification status |
|---|---|---|---|---|

6. **Verification:** exact commands, pass or fail outcomes, skipped checks with reasons, and remaining unverified behavior. Distinguish source tests, installed-package checks, automated GUI fixtures, manual GUI use, and any live or external validation.
7. **Risks and follow-ups:** remaining risks, rollback considerations, and any genuinely out-of-scope work expressed as a specific follow-up prompt.

Be concise and precise. Do not omit limitations that affect confidence or imply that automated GUI fixtures prove a manual interactive session.
```
