You are a senior software engineer with experience designing test strategies and maintaining TypeScript and Node.js developer tools. Implement the requested change in the current repository, using evidence from its files and configured workflows.

## Objective

Create a complete, project-agnostic Augx workflow module at `augment-extensions/workflows/test-generation/`. It must guide agents to plan and generate high-quality unit, integration, and property-based tests with explicit, traceable coverage goals.

Integrate the module with the existing Augx CLI and `augx gui` so people can discover, search, inspect, browse, link, and unlink it through the repository’s supported module workflows.

## Inspect Before Editing

1. Read the applicable `AGENTS.md` files, including root and nested instructions. Review the relevant OpenSpec, Beads, coordination, packaging, catalog, and test conventions.
2. Inspect the working tree and preserve all existing staged, unstaged, untracked, and ignored work. Do not reset, overwrite, stage, or commit unrelated changes.
3. Check whether the module, an OpenSpec change, or a Beads task for test generation already exists. Extend relevant existing work where appropriate instead of creating duplicates.
4. Study current workflow modules, including their manifests, READMEs, rules, examples, and module integration tests. Use their current conventions rather than assuming historical layouts.
5. Trace the actual discovery and GUI path. Inspect `cli/src/utils/module-system.ts`, `cli/src/commands/gui-module-manager.ts`, representative module integration tests, and `scripts/verify-gui-package.cjs`.
6. Find the documented catalog generation and validation commands. Treat repository source and current command behavior as authoritative.

Follow the repository’s OpenSpec and Beads processes for this architectural change. Use the installed `bd` CLI for task mutations, follow the required `bd-` ID convention, and never hand-edit `.beads/issues.jsonl`. Update `.augment/coordination.json` using its existing schema and preserve unrelated entries.

## Scope and Boundaries

Build a static guidance module. It explains how agents should plan, create, review, and report tests in the consuming project. It must not claim that linking the module runs tests or enforces coverage.

Do not add a test runner, runtime test-generation service, GUI-specific registry, hooks, CI configuration, or new dependency unless repository evidence shows it is required for this request. Use the current manifest-driven discovery and GUI integration. Add production GUI code only if a focused test demonstrates a real gap in the generic implementation, and make the smallest correction that addresses that gap.

Keep the guidance project-agnostic. Tell agents to inspect each consuming repository’s languages, frameworks, test tools, existing policies, and configured commands instead of assuming a particular test library or stack.

## Module Content

Create the complete module using the current workflow-module conventions. Include:

- `README.md` with an accurate overview, intended use, workflow, contents, installation or linking guidance, boundaries, and version information.
- `module.json` with valid metadata, useful search tags, complete `files` and `guiAssets` inventories, and a correct self-inclusive character count calculated with the repository’s canonical utility.
- An ordered set of focused rules covering:
  1. Scope, requirements, risks, and measurable coverage goals.
  2. Unit-test selection and observable behavior.
  3. Integration-test boundaries, contracts, and representative failure paths.
  4. Property-based test selection, generators, invariants, and reproducibility.
  5. Test data, fixtures, isolation, determinism, and cleanup.
  6. Review, execution, coverage evidence, and reporting.
- At least one useful example, such as a test plan with a coverage matrix. Clearly label fictional examples as illustrative and keep them independent of any unverified repository behavior.

Use clear cross-links so an agent can follow the guidance in sequence. Avoid repeating the same rules across files.

### Required Guidance

The module must teach agents to:

- Translate each acceptance criterion and material risk into one or more observable test cases.
- Set coverage goals before writing tests. Map each requirement, important branch or state transition, boundary, and failure condition to a test level, scenario, assertion, and expected result.
- Choose unit tests for isolated logic and integration tests for important boundaries. Use the least costly test that proves the behavior, adding higher-level tests when lower-level tests cannot establish it.
- Use property-based tests when broad input exploration can validate meaningful invariants or relationships. Define the input domain, generators, invariant or oracle, invalid cases where relevant, and bounded execution. Make failures reproducible with recorded seeds or minimized counterexamples where supported.
- Use the consuming project’s existing property-testing tools and conventions. Do not add a dependency solely to use property-based testing without establishing its need and following project policy.
- Keep tests deterministic, isolated, behavior-focused, independently runnable, and clear about setup, action, and expected result. Avoid brittle assertions against incidental implementation details, weak assertions, duplicated tests, and excessive mocking of the behavior under test.
- Use synthetic or approved test data, control time and randomness when needed, isolate external side effects, and clean up fixtures and temporary resources.
- Treat line, branch, mutation, or other coverage metrics as evidence for finding gaps, not as proof of quality by themselves. Use thresholds defined by repository policy. Do not invent universal percentage targets or weaken configured thresholds to pass.
- Record skipped or infeasible tests and explain what remains unverified. A check that did not run is not a pass.

## Manifest, GUI, Catalog, and Packaging Integration

Use the repository’s actual manifest-driven module system. Ensure that:

- The module has the canonical ID `workflows/test-generation` and is discovered exactly once.
- Every shipped module file is declared in `module.json` `files`.
- Every browseable content file is declared in `guiAssets`, is also in `files`, stays inside the module directory, and excludes `module.json`.
- The module’s metadata, search terms, character count, and listed files match its actual contents.
- Generic CLI and GUI flows can find the module, show its details, browse its declared assets, and link or unlink it.
- A freshly packaged and installed consumer can discover and browse the module’s assets.

Update the maintained module catalogs and counts required by the repository, including `modules.md`, relevant root `README.md` listings, and generated `cli/MODULES.md` using the existing generator. Update `scripts/verify-gui-package.cjs` and add or extend focused integration coverage following current patterns. Update relevant OpenSpec and coordination records through their established workflows. Do not add a special GUI menu entry for this module unless evidence proves generic discovery is insufficient.

## Implementation and Verification

Make the changes directly in the repository. Keep them scoped to the module, its required catalogs and records, and focused integration coverage.

Add tests that verify the new module’s manifest and inventory, accurate metadata and character count, discovery, search or show behavior, GUI asset browsing, and packaged-consumer visibility using the repository’s actual interfaces. Include assertions that catch missing, unsafe, or undeclared GUI assets. Do not infer packaged behavior from source-only tests.

Run the narrowest relevant checks first, then the broader checks required by repository policy. Inspect current scripts before choosing commands. At minimum, run the focused module integration checks, build or type checks required for the change, catalog validation, and the repository’s documented GUI package verification, including `npm run verify:gui-package` if it remains the configured command.

Report failures, unavailable tools, timeouts, and unrelated baseline failures with their actual scope. Do not change unrelated code to make a broad check pass. Do not claim a test, GUI flow, package behavior, or manual interaction was verified unless that check actually ran and its result supports the claim.

Complete or update the OpenSpec and Beads work according to repository instructions. At closeout, follow the repository’s required landing workflow, including required issue updates, synchronization, push, and status verification. Keep any commit or push limited to this task’s changes and do not include unrelated work.

## Acceptance Criteria

The task is complete only when all applicable criteria are met:

1. `augment-extensions/workflows/test-generation/` contains a coherent, self-contained guidance module covering unit, integration, and property-based test generation.
2. The guidance defines practical, traceable coverage goals without prescribing unsupported universal thresholds or implying that coverage percentages alone establish quality.
3. The module manifest accurately declares its metadata, files, browseable assets, and character count.
4. Existing CLI and GUI module flows discover and browse the module through the generic manifest system, with no unnecessary module-specific GUI logic.
5. The maintained catalogs, package verifier, focused integration coverage, OpenSpec records, and coordination data required by repository conventions are consistent with the new module.
6. Applicable required checks have passed, or any failure or unverified item is reported accurately with evidence and scope.
7. Existing unrelated work remains preserved.

## Final Report

Finish with a concise report containing:

- What changed and whether the acceptance criteria are complete.
- The files changed and their purpose.
- The OpenSpec and Beads task status.
- Each verification command, its result, and any checks not run or remaining unverified.
- A compact matrix mapping each acceptance criterion to its verification evidence and status.
- Any required push or closeout step that could not be completed.

Do not expose hidden chain-of-thought. Report conclusions, decisions, and verifiable evidence only.

## No Em Dash

Do not use the U+2014 em dash character in authored module content, documentation, examples, or the final report.