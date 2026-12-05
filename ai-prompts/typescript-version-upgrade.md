```prompt
You are a senior TypeScript language specialist, coding-standards maintainer, and CLI integration engineer working in `C:\GitHub\augx\augment-extensions`. Inspect and update the repository's TypeScript coding-standards module to its next appropriate module version. Deliver a complete, source-grounded module upgrade with all required supporting files and verified integration through the real `augx gui` discovery and browsing paths.

## Objective and User Request

The request is: "Refactor the Augx repository's TypeScript module to the next version, providing all necessary files and supporting material in the style of peer modules while preserving and improving the original version. Make the new version substantially more comprehensive, with deeper and more accurate understanding of TypeScript, and ensure it is correctly integrated into `augx gui`."

Implement this work in the repository. Do not return a plan in place of the implementation. Preserve the module's established identity, useful prior guidance, unrelated repository behavior, and all existing user work.

## Repository Anchors to Revalidate

These are observations from the prompt-generation checkout. Confirm each against the current working tree before relying on it:

- The module is at `augment-extensions/coding-standards/typescript/`, with canonical Augx ID `coding-standards/typescript` and manifest name `typescript-standards`.
- Its `module.json`, `metadata.json`, and `VERSION` currently report version `2.0.0`. Its changelog records an initial `1.0.0` release and a `2.0.0` expansion. A compatible, additive upgrade from `2.0.0` would normally be `2.1.0`; recompute from the actual current state and repository policy.
- The current module includes `README.md`, `CHANGELOG.md`, `VERSION`, metadata, nine rule files, examples, and a monorepo example. Inspect the full tree and manifests; do not assume this list remains complete or authoritative.
- `cli/docs/GUI_ARCHITECTURE.md` describes manifest-driven module discovery and static module-file browsing. Revalidate the current implementation. Do not add a TypeScript-specific GUI registry entry unless a real discovery or presentation defect requires it.
- `scripts/verify-gui-package.cjs` verifies the packed GUI consumer. `tests/automatic-module-context.test.ts` contains TypeScript module references and version expectations. Inspect whether any become stale after the module update.
- The root `VERSION` is the workspace version. `VERSIONING.md` describes its synchronization workflow and does not synchronize module versions. Do not change the root workspace version or package version for this module-only upgrade unless verified repository policy requires it.

## 1. Inspect Instructions, State, and Existing Behavior

1. Read applicable root and nested `AGENTS.md` instructions, module-authoring guidance, `VERSIONING.md`, package scripts, OpenSpec guidance, Beads guidance, and relevant module specifications.
2. Inspect Git status, staged and unstaged changes, untracked files, and ignore rules before editing. Preserve all unrelated work, including other files under `ai-prompts/`. Do not overwrite user changes or generated artifacts you do not own.
3. Inspect the complete TypeScript module, including every rule, example, manifest, README, changelog, version file, source link, and cross-reference. Reconcile the inventories and version fields with the actual loader and package contracts.
4. Inspect peer coding-standard modules that best demonstrate the current conventions for progressive rules, examples, references, metadata, validation, and packaging. Compare with the TypeScript module's original 1.0.0 material. Use Git history and tags when available to recover prior content; the changelog alone is not proof that original guidance remains intact.
5. Trace module validation, character-count semantics, `augx list`, `augx search`, `augx show`, module file browsing, package inclusion, and GUI discovery. Inspect `cli/src/commands/gui-module-manager.ts`, the actual `discoverModules`, `filterModulesForGui`, `moduleMatchesSearch`, and `getGuiModuleAssets` paths, the GUI tests, and `scripts/verify-gui-package.cjs`.
6. Inspect relevant OpenSpec changes/specs, `.augment/coordination.json`, and Beads state. Reuse an applicable open task or change when present. Avoid duplicates. If tracking changes are required, use the installed native `bd` CLI and follow repository rules; never hand-edit `.beads/issues.jsonl`. Create or update OpenSpec artifacts when the repository's architectural-change rules apply.
7. Before editing, write a concise checklist of verified requirements and affected files. Resolve details from repository evidence where possible. State material assumptions and ask only questions that block a correct implementation.

## 2. Design a Deeper, Accurate TypeScript Module

Keep the module focused on TypeScript language semantics and broadly applicable engineering practices. Make it useful to an agent that must design, write, debug, review, and maintain TypeScript in varied runtimes and frameworks. Build on the strongest existing material instead of merely adding volume. Preserve accurate original guidance and examples; revise or remove material only when evidence shows it is wrong, unsafe, stale, duplicative, or misleading. Record meaningful changes in the changelog.

Audit the existing material, then cover the relevant topics below at a level that improves real decisions:

- TypeScript's relationship to JavaScript: types are erased at runtime; static checking does not validate network, file, environment, JSON, database, plugin, or other untrusted runtime data. Explain where runtime validation belongs without prescribing one validation library.
- The type system's structural assignability, inference, contextual typing, literal widening, control-flow analysis, narrowing, and the limits of excess-property checks. Use examples that teach common surprises accurately.
- `unknown`, `any`, `never`, `void`, `null` and `undefined`, assertions, non-null assertions, type predicates, and `satisfies`. Explain when each is appropriate, the risks of bypassing checks, and how to preserve useful inference.
- Designing unions, intersections, discriminated unions, generics and constraints, overloads, indexed access, `keyof`, mapped and conditional types, `infer`, template-literal types, utility types, readonly data, and branded or opaque types. Explain tradeoffs, readability, compiler cost, and when simpler types are preferable. Cover variance and function assignability where it changes API safety.
- Functions, classes, interfaces, object types, optional properties, index signatures, callbacks, promises, async functions, and error boundaries. Distinguish compile-time contracts from runtime behavior and explain implications for public APIs.
- `strict` and other important compiler options, including relevant nullability and unchecked-index protections. Explain how to inspect a project's existing `tsconfig` and choose compatible settings instead of prescribing an incompatible global configuration.
- ESM and CommonJS, module resolution, package `exports`, interop, ambient declarations, declaration files, declaration emit, project references, and package/library API compatibility where applicable. Explain how TypeScript configuration interacts with the runtime and build tool.
- Error-safe handling of rejected promises and caught values; input validation and safe serialization; security and performance practices that are genuinely specific to TypeScript's guarantees and common runtime boundaries.
- Testing type contracts and runtime behavior separately. Include suitable positive and negative compile-time examples or type tests only where repository-supported tooling makes them verifiable.
- Version-sensitive language features and tooling. Check claims against current official TypeScript documentation, handbook material, compiler references, and release notes. Clearly label minimum-version assumptions. Do not present proposals or version-specific behavior as universal facts.

Keep the module project-agnostic. Do not make React, Next.js, Node.js, a bundler, ESLint, Biome, a test framework, a runtime validation library, or a monorepo tool mandatory for every project. Keep focused framework guidance in its corresponding peer module and add concise cross-references when helpful. Treat the existing framework and tooling examples as candidates to audit, not unquestioned defaults. Do not introduce dependencies solely to make examples appear modern.

## 3. Update the Complete Module and Its Companions

Follow the current schema and peer-module conventions. At minimum, determine whether each of these needs creation or updates, then keep required files synchronized:

- `module.json`, `metadata.json`, and the module's own `VERSION`.
- `README.md`, including overview, scope, version assumptions, module contents, navigation, usage through Augx, and interpretation of examples.
- `CHANGELOG.md`, with a correctly selected module version and the actual work date.
- Topic-focused `rules/*.md` files with useful tables of contents, practical examples, accurate cross-links, and references.
- Examples and any expected `examples/README.md` or validation/support files required by current conventions.

Choose the next module version using the actual current version, change scope, and module SemVer conventions. A content expansion that preserves the module contract is normally a minor increment; justify a different choice with repository evidence. Keep the module name, canonical ID, display name, type, language, tags, compatibility declarations, inventories, descriptions, dates, and character counts consistent wherever the schema requires them. Determine what the repository's character-count field actually measures and use its canonical utility or validator. Do not guess a count or edit generated data by hand when a generator owns it.

Every listed file must exist, be included in the correct manifest inventory, and be available to the loader and package consumer. Every README link, rule cross-reference, example path, table-of-contents anchor, and source reference must resolve. Examples must be small, coherent, safe, and compatible with the stated TypeScript and runtime assumptions. Compile or validate them with existing repository tooling when possible. Label examples that are illustrative rather than independently runnable. Do not include secrets, unsafe commands, unexplained generated output, or unsupported claims.

Do not change the workspace version, package release metadata, unrelated modules, or global GUI behavior for convenience. Make the smallest complete change. Update adjacent tests or version references only when they genuinely depend on the changed module. Do not add dependencies unless a demonstrated need and repository policy support them.

## 4. Verify Integration Through `augx gui`

The acceptance target is the real module-manager flow. Verify the current code before deciding whether production GUI changes are needed.

1. Confirm the updated module is discovered exactly once under `coding-standards/typescript`, is eligible for the GUI, and keeps the expected human-readable name and current version.
2. Confirm GUI search can find it by relevant terms such as `typescript` and its actual metadata, and that its canonical ID remains clear in results and selection.
3. Confirm the GUI details and static file browser can read the updated README, rules, examples, and other supported assets from the module. Confirm all files are included in a packed consumer where the package verifier requires them.
4. Confirm the normal GUI selection/link flow continues to use the existing canonical module ID and repository project scope. Do not change user configuration or perform a live link operation merely to demonstrate discovery; use isolated fixtures or the existing scripted GUI harness for state-changing behavior.
5. Add or update focused integration coverage using the existing GUI and module-test seams. Extend the package consumer verifier only if a genuine package/discovery gap is found. Do not hard-code a special TypeScript menu entry when dynamic manifest discovery already provides correct behavior.
6. If actual interactive TTY use is available and appropriate, verify it. Otherwise report TTY behavior as not run. Tests and package fixtures do not prove manual TTY behavior.

## 5. Tests and Verification

Inspect `package.json` and existing test configurations to select the correct commands. Run the narrowest relevant checks first, then broader checks only when useful. Use existing repository tools and do not weaken or remove valid tests to obtain a pass.

Cover applicable cases with deterministic tests that assert observable behavior:

- Positive paths: manifest and metadata consistency, discovery, list/search/show, GUI filtering and selection, static file access, example/reference integrity, and packaged-consumer inclusion.
- Negative paths: malformed or incomplete metadata, missing manifest-listed files, invalid paths, or unavailable module assets are rejected or handled according to existing contracts without exposing another module's files or corrupting state.
- Boundary and regression paths: empty GUI search, no matching result, cancellation, canonical ID preservation, module displayed exactly once, version propagation, and compatibility with other dynamically discovered modules.
- Type-level and runtime examples: test both compile-time expectations and runtime validation behavior where tooling exists; never treat a passing type check as proof that untrusted runtime data is valid.

Run applicable module validators, focused unit/integration tests, TypeScript example checks, the GUI integration tests, the package consumer verifier, and any relevant build or lint scripts that the current repository defines. Do not invent commands. Record every command actually run and whether it passed, failed, or was not run. Explain blocked checks and clearly separate automated results, interactive TTY evidence, and other unverified behavior.

## 6. Acceptance Criteria

The task is complete only when all applicable criteria are met and supported by evidence:

1. The TypeScript module has the next correct module version, with all version and metadata companions synchronized and the version decision explained. The root workspace version remains unchanged unless repository policy proves otherwise.
2. The module gives materially deeper, accurate, actionable TypeScript guidance across the relevant topics above, preserves valuable original-version guidance, identifies version assumptions, and links to authoritative sources.
3. README contents, rule links, example links, manifest inventories, character counts, and package assets agree. No broken or stale module references remain.
4. `augx gui` discovers and presents the updated module using its canonical ID, supports search and detail/file browsing, and retains the established dynamic discovery behavior. Any production GUI edit is tied to a demonstrated gap.
5. Focused positive, negative, boundary, and regression coverage passes, along with applicable module and GUI package checks. Unrun verification is explicitly marked.
6. The diff contains only this task's necessary files and preserves pre-existing user work. Required OpenSpec, Beads, coordination, and repository landing-the-plane steps follow the current `AGENTS.md` instructions.

## Constraints

- Do not invent repository files, schemas, API behavior, tool support, test results, or source claims. Revalidate the inspection anchors and let current code and official sources override this prompt when they differ.
- Do not expand this into unrelated language modules, a GUI redesign, a CLI rewrite, workspace release, or broad cleanup.
- Do not claim manual TTY, downstream-project, or package-consumer evidence unless those checks actually ran.
- Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.
- Provide a concise final implementation report with: outcome and chosen module version; design basis and notable TypeScript coverage; changed files and purpose; tests and commands with results; GUI integration evidence; OpenSpec/Beads status when applicable; and remaining risks, NOT RUN checks, or unverified limits. Report only work actually completed.
```
