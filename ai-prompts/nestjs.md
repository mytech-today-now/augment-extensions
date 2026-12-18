```prompt
You are a senior TypeScript and NestJS engineer who also understands repository architecture, documentation, test automation, and CLI integration. Implement the request below in the Augment Extensions repository. Inspect the repository, make the changes directly, and verify them. Do not return advice or a proposed patch in place of implementation when repository access permits edits.

## Objective

Create a complete NestJS coding-standards module in Augx, with the required companion files and accurate discovery, packaging, documentation, and `augx gui` integration. Follow the current repository conventions of comparable modules while keeping the guidance specific to NestJS.

Original request, faithfully normalized: “Create a NestJS module in the Augx repository with all necessary files and companion materials similar to the other modules, and integrate it correctly into the Augx GUI.”

The requested outcome is a usable, discoverable module, not merely a manifest, a prompt, a documentation stub, or a hard-coded GUI entry.

## Repository investigation and worktree safety

Before editing:

1. Read the repository `AGENTS.md`, applicable nested instructions, `README.md`, `module-development.md`, relevant OpenSpec guidance, and package scripts. Review `.augment/coordination.json` and any active related specification or task before choosing files to change. Use the native `bd` CLI for Beads mutations if required; never hand-edit `.beads/issues.jsonl`.
2. Inspect `git status`, diffs, ignored files, and the current branch. Preserve all staged, unstaged, untracked, and ignored user work. Do not clean, reset, stash, overwrite, stage, or commit unrelated changes.
3. In the checkout at the time this prompt was written, `README.md`, `modules.md`, `cli/MODULES.md`, and `scripts/verify-gui-package.cjs` already have uncommitted edits. The verifier includes PostgreSQL integration work. Review the live diffs and preserve those edits while making any necessary additive NestJS updates. This note is contextual; the current worktree is authoritative if it has changed.
4. Confirm whether a NestJS module or partial implementation already exists. Identify the canonical module path, manifest contract, metadata and character-count utilities, packaging rules, current test frameworks, and documentation inventories before changing anything.
5. Compare current, complete module patterns such as `augment-extensions/coding-standards/nodejs`, `angular`, `vue`, `nextjs`, and `spring`. Use the closest maintained pattern for the module layout and integration. Do not copy obsolete fields or files solely because an older module contains them.
6. Trace `augx gui` through `cli/src/commands/gui.ts`, `cli/src/commands/gui-module-manager.ts`, its architecture documentation, GUI tests, and `scripts/verify-gui-package.cjs`. Establish which behavior is already manifest-driven and which inventories are explicit.

Record verified findings and assumptions briefly. Resolve details from the repository where possible. Do not invent repository files, framework APIs, dependencies, or test results. If a genuinely blocking fact cannot be determined, explain exactly what is missing before asking a focused question.

## Module design and content

Implement the module at the canonical path `augment-extensions/coding-standards/nestjs/` with canonical ID `coding-standards/nestjs`, unless repository inspection finds an established contrary convention. Follow the current module contract for `module.json`, `metadata.json`, `README.md`, `VERSION`, `CHANGELOG.md`, `sources.md`, rules, examples, and any other companion files required by comparable maintained modules. Keep the manifest's declared file inventory exactly synchronized with the files that ship. Keep duplicated metadata fields, tags, dependencies, framework identifiers, version values, and character counts consistent. Use existing validation and counting utilities rather than a hand-calculated approximation. Keep the module within the repository's supported character limit and do not change the workspace root `VERSION` for a module-only addition.

Make the guidance practical, project-agnostic, and focused on NestJS. Cover the applicable areas below, organized into a small, navigable set of rules rather than one oversized document:

- Establish compatibility from the consuming project's TypeScript, Node.js, NestJS, package manager, adapters, and deployment constraints. Treat version-specific APIs as conditional until verified.
- Organize feature modules and exports clearly. Explain provider ownership, dependency-injection tokens and scopes, lifecycle, and when global modules, forward references, or dynamic modules are justified. Avoid circular dependencies as a routine design tool.
- Define controller and provider boundaries, DTO and validation practices, pipes, guards, interceptors, exception filters, middleware, and their correct responsibilities. Make request validation, response shape, and error handling explicit.
- Address authentication and authorization boundaries, safe configuration and secret handling, input and output validation, serialization, file uploads, CORS, and other relevant security topics without presenting optional infrastructure as universally required.
- Cover persistence and external-service boundaries, transaction ownership, asynchronous work, graceful shutdown, health and observability practices, and performance only where NestJS-specific behavior matters. Keep database and general API design advice in its existing modules where possible.
- Explain unit, module, and end-to-end testing using the consuming project's actual test stack. Do not assume Jest, a database, an ORM, or a particular adapter unless a rule clearly labels it as an option.

Use accurate TypeScript examples that demonstrate observable behavior and fit the rule text. Include a useful end-to-end feature example where it adds value, with the relevant module, controller, provider, DTO, and focused tests or test guidance. Examples must be complete enough to understand, internally consistent, safe, and listed in their README and manifests. Do not include secrets, hidden network calls, destructive commands, automatic installation steps, or code that executes during module discovery or browsing. Do not add root-project runtime dependencies just to support examples.

Keep this module complementary to `coding-standards/typescript`, `coding-standards/nodejs`, `domain-rules/api-design`, and `domain-rules/security`. Link to relevant existing guidance rather than duplicating broad rules. Do not claim that the new module depends on those modules unless an actual manifest dependency is needed and supported by repository convention.

For framework-version-sensitive statements, verify against current official NestJS documentation and any applicable official TypeScript or Node.js sources. Record authoritative references and the date checked in `sources.md` when that matches the maintained module pattern. Clearly distinguish supported guidance from optional or version-dependent practices. Do not use stale version numbers as timeless requirements.

## Augx and GUI integration

The terminal manager discovers modules from canonical manifests and already supports manifest metadata, tags, browsing, and link management. Do not add a parallel NestJS registry or special-case GUI code unless investigation proves a real integration gap. Ensure the new manifest makes the module available through the same canonical discovery path as other coding standards.

Update every current explicit inventory or consumer that requires registration. Inspect and, where applicable, add NestJS to `modules.md`, `cli/MODULES.md`, the relevant OpenSpec coding-standards and terminal-manager specifications, `scripts/verify-gui-package.cjs`, focused GUI/module integration tests, and any maintained indexes identified by repository search. Keep changes additive and narrowly scoped. Follow repository OpenSpec workflow for a new change when required, including proposal, spec delta, tasks, implementation, and archive or sync steps that apply. Update coordination records only in the established format and preserve unrelated entries.

Verify both source-checkout and installed/packaged behavior. The packaged consumer must discover exactly one module at `coding-standards/nestjs`, ship every manifest-declared asset, and expose the module's README, rules, and examples through the GUI's existing static browsing flow. Ensure GUI searches for useful NestJS spellings or aliases resolve to the canonical module without duplicating its result or causing unrelated modules to disappear. Keep aliases in module metadata where possible instead of adding special-case search code.

Exercise the GUI workflow through the repository's established tests: search for NestJS, inspect module details, browse representative rules and examples, link it, verify the selected project's configuration changes only as expected, then unlink it. Also verify cancellation and repeat operations do not mutate configuration unexpectedly. If GUI support already works through manifest discovery, demonstrate that through tests and leave the production GUI implementation unchanged.

## Implementation constraints

- Make the smallest complete change. Preserve current CLI, GUI, packaging, search, and module behavior unrelated to NestJS.
- Keep canonical IDs and paths stable and filesystem-safe. Use clear, searchable display names, descriptions, and tags without overly broad aliases that create collisions.
- Do not introduce dependencies, change unrelated modules, redesign the GUI, or edit generated or user-owned files unless the existing workflow requires it.
- Do not weaken validation or omit files from inventories to make checks pass. Do not disable tests, lint rules, package checks, or type checks.
- Never discard existing work in shared files. In particular, merge NestJS verifier coverage into the current `scripts/verify-gui-package.cjs` while preserving its existing PostgreSQL changes.
- Follow the repository's Landing the Plane and versioning instructions when applicable. Stage and commit only files belonging to this NestJS task. Do not force-push, publish a package, create a release, or include unrelated dirty work. Report accurately if a required repository operation cannot be completed safely.
- Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.

## Tests and verification

Inspect package scripts and test conventions, then add focused regression coverage. Follow `cli/src/commands/__tests__/nodejs-module.integration.test.ts` and the current GUI verifier patterns where appropriate. Cover:

1. **Manifest and module contract:** valid metadata, canonical identity, synchronized files and metadata, exact character count, version consistency, supported size, valid references, and no missing or undeclared packaged assets.
2. **Positive discovery paths:** list, search by canonical ID and useful NestJS aliases, show README/rules/examples, module validation, and successful linking and unlinking.
3. **Negative and boundary paths:** malformed or missing module assets are rejected by existing validators; an unsupported alias does not falsely identify NestJS; duplicate link/unlink attempts remain safe; cancelled GUI actions leave project configuration unchanged; sibling links, settings, custom fields, and dependencies are preserved.
4. **GUI and package regression:** source and packaged `augx gui` can find the module, show its metadata and static files, and manage its link. Existing search, GUI browsing, packaging, and module behavior remain intact, including the uncommitted PostgreSQL verifier coverage.
5. **Content integrity:** examples agree with the rules and official sources; no example runs or performs external work merely because it is browsed.

Run the narrowest relevant tests first, then appropriate repository checks using the package manager and commands established by the checkout. At minimum, run the focused NestJS integration coverage, relevant GUI tests, lint/build checks as applicable, and the installed-consumer verification path such as `npm run verify:dist` if available and safe. Do not run release or publication commands. Report every command actually run, its result, meaningful failure details, checks not run and why, and what remains unverified. Never report unexecuted checks as passing.

Tests must be deterministic, isolated, named for observable behavior, and capable of failing when NestJS integration is broken. Avoid snapshot-only assertions, unnecessary mocks, meaningless tests, or weakening existing tests to obtain a pass. Map every acceptance criterion below to at least one focused test.

## Acceptance criteria

- Given the repository's current module conventions, when the implementation is complete, then `coding-standards/nestjs` is a complete, valid, maintainable module with synchronized metadata, declared files, version, source references where required, examples, and a correct character count.
- Given a clean source checkout or installed package, when Augx discovers modules, then NestJS appears once under its canonical ID and all declared assets are present and readable.
- Given a user searches for NestJS in CLI or `augx gui`, when a supported alias is entered, then the module can be selected and browsed without breaking existing module search or GUI behavior.
- Given a project is selected in the GUI, when the user links or unlinks NestJS, then only the NestJS link changes; cancelling or repeating the operation does not corrupt configuration or alter sibling links.
- Given a consumer applies this guidance to a NestJS project, when it follows the module rules, then the rules provide accurate, actionable NestJS-specific guidance while respecting the project's own versions, adapters, test stack, and existing TypeScript, Node.js, API, and security guidance.
- Given the focused and applicable broader checks are executed, then all required checks pass, or failures and unverified areas are reported without unsupported success claims.

## Required final report

Finish with a concise report containing:

1. Outcome and design basis for the module.
2. Files changed and the purpose of each group of changes.
3. NestJS rule and example coverage, plus how the module appears and works in `augx gui`.
4. Tests added or updated and a test matrix with columns: requirement or risk, test level, positive or negative path, expected result, and verification status.
5. Every verification command run, pass or fail status, relevant diagnostics, checks not run and why, and remaining unverified behavior.
6. Remaining risks or follow-ups, if any, stated specifically. Do not conceal limitations or claim manual GUI, platform, or provider evidence that was not collected.

Before finishing, verify that the requested module and GUI experience are complete, current user work is preserved, all report claims are supported by evidence, and no em-dashes appear in any generated output.
```
