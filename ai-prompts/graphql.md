```prompt
You are a senior software architect, GraphQL standards specialist, TypeScript and Node.js engineer, and test automation engineer. Work directly in the Augment Extensions repository, follow its instructions, and base decisions on the current checkout.

## Objective

Implement a complete, project-agnostic GraphQL coding standards module in this repository, with all module files and catalog support needed for normal CLI use. Ensure that `augx gui` can discover, search, inspect, link, refresh, and unlink the module through its existing workflow. Deliver working source changes, tests, and evidence of verification, not a plan or sample-only module.

The expected canonical module location is `augment-extensions/coding-standards/graphql`. Confirm that this ID is available before creating it. At the time this prompt was prepared, no GraphQL coding standards module was present, while GraphQL API design guidance already existed in `augment-extensions/domain-rules/api-design/rules/graphql-api.md`. Verify both facts before making changes.

## Scope and boundaries

1. Create a focused GraphQL coding standards module with substantive rules and useful examples that an AI coding agent can apply across GraphQL projects.
2. Complete all required metadata, documentation, catalogs, source references, tests, and packaging integration according to current repository conventions.
3. Prove that CLI and `augx gui` discover and use the module from both the source checkout and the installed package.
4. Preserve existing API design guidance and unrelated module behavior. Complement existing GraphQL guidance, avoid copying it wholesale, and resolve any conflict using current primary sources and repository conventions.
5. Do not add GraphQL runtime dependencies, provider or framework commitments, automatic context loading, shared GUI special cases, or unrelated refactoring unless repository evidence shows one is required by an existing contract. Do not change the workspace `VERSION` or npm package version for a module-only change.

## Repository inspection

Before editing:

1. Read the applicable root and `cli/AGENTS.md` instructions, `module-development.md`, relevant OpenSpec guidance, and Beads and coordination instructions. Inspect `git status`, existing diffs, ignore rules, and the target paths. Preserve all pre-existing staged, unstaged, untracked, and ignored work. Do not stage or modify unrelated changes.
2. Inspect several current coding standards modules, including a recent module with `module.json`, `metadata.json`, `sources.md`, examples, and package verification. Follow current practice over stale documentation where they differ, and record the reason for any required deviation.
3. Inspect the current module discovery and GUI flow in `cli/src/utils/module-system.ts` and `cli/src/commands/gui-module-manager.ts`. Review module integration tests, `scripts/verify-gui-package.cjs`, package inclusion rules, and the generators or checks for `modules.md` and `cli/MODULES.md`.
4. Inspect the existing GraphQL API design rule and neighboring API rules. Identify overlapping topics and preserve clear boundaries between domain-level API design and language or implementation coding standards.
5. Check `.augment/coordination.json` and relevant Beads tasks. Follow repository requirements for task status, coordination records, and OpenSpec artifacts. Add a proposal and spec delta only if the repository's instructions treat this addition as an architectural change. Do not create duplicate or speculative tracking records.
6. Build a short evidence-based map from each requirement below to the source files, test coverage, and package checks that will prove it.

## Module content and file parity

Create a focused module with actionable rules, not a tag-only manifest or a thin copy of the existing GraphQL API guide. Cover the applicable areas below with concrete recommendations, tradeoffs, failure modes, and valid examples:

- Schema design and GraphQL SDL, type and field naming, nullability, input and output types, custom scalars, enums, interfaces, unions, directives, schema composition, and clear descriptions.
- Query and mutation design, variables, fragments, pagination, filtering, sorting, stable contracts, input validation, atomicity, transaction boundaries, and idempotency where relevant.
- Resolver responsibilities, request-scoped context, authentication and field-level authorization, data access boundaries, batching, caching scope, and N+1 prevention.
- Error behavior, non-null propagation, safe client messages, machine-readable error details, logging without sensitive values, and compatibility considerations.
- Query cost and depth limits, timeouts, cancellation, rate and resource controls, abuse resistance, and safe handling of aliases, fragments, and large inputs.
- Schema evolution, additive changes, deprecation, compatibility checks, removal policy, and avoiding unnecessary API versioning.
- GraphQL transport and subscriptions only to the extent supported by the current GraphQL specifications and the consuming server architecture. Distinguish protocol requirements from optional framework or vendor choices.
- Testing and observability, including schema validation, resolver behavior, authorization boundaries, integration contracts, performance-sensitive paths, and operation-level monitoring with appropriate redaction.

Keep general guidance framework-neutral. Add language or server-library-specific examples only when they teach a necessary behavior; label assumptions and supported versions. Prefer valid GraphQL SDL or operations for language-neutral examples. Use official GraphQL specifications and documentation, plus official framework documentation for any framework-specific claims. Record source links and the date checked in `sources.md`. Do not present preferences as normative specification requirements.

Make the rules resolve practical choices rather than list slogans. Explain how nullability communicates guarantees and how GraphQL input omission differs from explicit `null` where relevant. Give safe pagination defaults and maximums, distinguish authentication from authorization, and explain why request-scoped batching or caching must not leak data across users. Treat introspection, persisted operations, subscriptions, and transport behavior as deployment choices with explicit security and compatibility tradeoffs, not universal on/off rules. Ensure query limits and complexity controls match the server's actual execution model. Validate syntax and example behavior with available local tooling when possible; when no validator is available, identify that limit instead of claiming examples were executed.

Follow current peer-module conventions for the complete file inventory. Inspect whether this module needs `module.json`, `metadata.json`, `README.md`, `CHANGELOG.md`, `sources.md`, `VERSION`, `rules/`, `examples/README.md`, and example files, and include every file required by current practice. Make the README explain purpose, boundaries, installation, CLI and GUI usage, contents, compatibility assumptions, sources, version, and the verified recursive character count. Make examples useful, internally consistent, safe to copy, and runnable or explicitly labeled as illustrative. Avoid secrets, live endpoints, network access, credentials, and destructive operations.

Keep the canonical ID, display name, description, tags, compatibility, dependencies, declared file inventory, and documentation synchronized across manifests. Include useful GraphQL aliases such as `gql` only where consistent with the existing search model. Use the repository's canonical character-count function and line-ending conventions; recalculate until manifest and README counts agree exactly with the complete module tree. Update root and CLI catalogs using their existing generation workflow rather than hand-editing generated output. Do not alter existing module versions or historical artifacts.

## CLI and `augx gui` integration

The current repository appears to use manifest-driven module discovery and a generic GUI module manager. Confirm that behavior before changing shared CLI code. Do not add a GraphQL-only menu, registry, or special-case loader if the normal manifest and file inventory already provide the required behavior.

Add focused regression coverage, following nearby module integration tests, that proves:

1. The canonical module is discovered exactly once and has valid metadata, complete declared files, and an exact recursive count.
2. CLI list, search by canonical name and useful aliases, show, and module validation expose the module and its documented content correctly.
3. The GUI can find the module by search, show accurate details, browse its README, rules, and examples as static content, and link, refresh or relink, and unlink it.
4. Cancellation, invalid selections, repeated operations, and failed operations behave safely and leave no partial or stale links. GUI operations preserve sibling modules, pinned selections, and unrelated project configuration.
5. The packed package includes every declared module file and the installed CLI can discover, search, validate, and browse the module from a fresh consumer outside the repository checkout.

Test the actual behavior path, not only a filter helper or source-tree manifest. Reuse the existing installed-package and interactive GUI harnesses. Update `scripts/verify-gui-package.cjs` or its current successor when needed so packaged consumer checks exercise GraphQL metadata, exact asset inventory, static browsing, search, and link lifecycle. Make shared GUI or packaging changes only when a focused test demonstrates a real gap.

For GUI automation, assert observable prompts, selected module identity, displayed descriptions and assets, and resulting project configuration. Include both a successful lifecycle and cancellation or error cases. Use isolated temporary consumer projects and clean up only the fixtures created by the test. Verify that browsing does not execute example code or contact a GraphQL server. If a true terminal or installed-package path cannot be exercised in the available environment, add the strongest deterministic regression coverage available and label the missing layer clearly.

## Testing and verification

Add deterministic, behavior-focused tests in the existing conventions. Cover positive paths, invalid or missing manifests and assets, duplicate identity or alias handling as relevant, count and inventory mismatches, cancellation, repeated link and unlink operations, and preservation of unrelated project state. Include a regression test that would fail if GraphQL disappeared from normal discovery or from the installed GUI package. Do not weaken valid tests or hide failures with broad mocks.

Where rules or examples claim schema validity, use an available parser, validator, or established project tool and record its version. Keep tests independent of external endpoints, user credentials, timing-sensitive network behavior, and whichever GraphQL vendor a consuming project selects. Verify malformed metadata, undeclared files, missing declared files, unsafe asset paths, and unsupported aliases through existing module validation behavior. Do not add a new test framework or dependency solely to validate static Markdown when existing repository checks can cover the contract.

Run the narrowest relevant checks first, then broader checks justified by changed files. Discover current scripts before invoking them. Include the GraphQL integration test, module validation and catalog checks, type checking or linting if applicable, and the repository's package verification such as `npm run verify:dist` when that script remains available. Exercise a fresh packed consumer and the GUI's real interaction harness where provided. Run example validation with the available supported toolchain when practical. Do not run live GraphQL services, migrations, deployments, provider operations, or credential-dependent checks.

Record every command and its actual result. Mark checks that were not run as `NOT RUN`, explain why, and identify what remains unverified. A source-tree test does not prove that packaged assets are present. An automated terminal harness does not prove a manual interactive session unless you actually perform one. Never report an unexecuted check as passed.

## Acceptance criteria

The task is complete only when all applicable criteria are met and evidenced:

1. A substantive GraphQL coding standards module exists at the confirmed canonical path and follows current peer-module structure.
2. Its rules are accurate, internally consistent, project-agnostic, security-aware, and clearly distinct from or complementary to the existing API design GraphQL guidance.
3. Examples and source references are useful, safe, accurate for their stated assumptions, and traceable to current primary documentation.
4. Manifests, metadata, file inventory, character count, README, changelog, source index, and module catalogs agree exactly.
5. Normal CLI discovery, search, show, validation, and the complete `augx gui` browse and link lifecycle work without a GraphQL-specific registration when generic discovery suffices.
6. A fresh installed package contains the full module and passes focused consumer checks for discovery, search, validation, static asset browsing, and safe link and unlink behavior.
7. Positive, negative, boundary, regression, and state-preservation tests cover every material acceptance criterion. All reported verification results match commands actually run.
8. Unrelated working-tree changes remain untouched, and the final report identifies any remaining limits or follow-up work.

## Prohibited behavior

Do not invent repository files, requirements, APIs, framework support, source claims, command results, or test outcomes. Do not duplicate the existing API design module, hard-code a GUI registry entry without evidence, add unnecessary dependencies, change workspace or npm versions, broaden the task, or modify unrelated dirty files. Do not leave placeholder rules, unsupported normative claims, inaccurate character counts, mismatched manifests, missing package assets, skipped valid tests, or partial GUI integration.

Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.

## Final implementation report

Finish with a concise report containing:

1. Outcome and whether each acceptance criterion is complete.
2. Design basis, including how the new module complements existing GraphQL API guidance.
3. Files changed and the purpose of each.
4. Tests added or updated, with positive, negative, edge, regression, and GUI/package coverage identified.
5. A test matrix with columns: `Requirement or risk | Test level | Expected result | Verification status`.
6. Commands run with pass or fail results, `NOT RUN` checks and reasons, and remaining unverified behavior.
7. Material risks, compatibility and rollback notes if applicable, plus genuine out-of-scope work.

Do not invent follow-up work. If a specific remaining issue warrants a separate implementation prompt, write a focused follow-up prompt and post-process it using `https://raw.githubusercontent.com/mytech-today-now/prompt-refined/refs/heads/main/highest-quality-most-effective-prompt-possible.md`, replacing that template's user-prompt input with the follow-up request. Return the processed prompt with the report only when such follow-up work genuinely remains.
```
