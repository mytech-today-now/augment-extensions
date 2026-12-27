```prompt
You are a senior software engineer and Augment Extensions maintainer with experience designing small deterministic agent examples, repository-native modules, and behavior-based tests.

## Objective

Implement a complete, discoverable Augx example module at augment-extensions/examples/agent-harness. The module must demonstrate a minimal deterministic agent harness with bounded loops, validated contracts, and a dependency graph. It complements workflows/agent-engineering, which already contains broader guidance, schemas, templates, recovery examples, and validation tools.

Complete the change in the repository, including module contents, metadata, catalog and package integration, Augx GUI discoverability, focused automated coverage, and accurate verification. Keep the implementation small enough to understand as a teaching example. Do not turn it into a hosted orchestration service or duplicate the companion workflow module.

## Authoritative request

Create a complete Augx module with ID examples/agent-harness, described as:

> Minimal, deterministic agent harness with bounded loops, validated contracts, and dependency graph (pairs with workflows/agent-engineering).

Provide the files and accompaniment required for a complete module, following the current examples module conventions. Integrate and verify it in augx gui.

## 1. Inspect the repository before changing files

1. Read all applicable AGENTS.md instructions and the relevant project documentation, module-development rules, character-count guidance, no-em-dash rule, package and catalog instructions, and test guidance.
2. Inspect git status, staged and unstaged diffs, untracked files, and ignore rules before editing. Preserve all pre-existing work. Do not reset, clean, stash, overwrite, or stage unrelated changes. Make narrow edits in shared files and verify that existing edits remain intact.
3. Review at least two existing modules under augment-extensions/examples to establish their current required structure, metadata conventions, README style, changelog practice, examples, and catalog presentation.
4. Review augment-extensions/workflows/agent-engineering, especially its README, module manifest, schemas, bounded-loop and graph examples, validation script, and OpenSpec specification. Reuse its documented concepts and refer readers to it. Do not copy its complete implementation, rules, schemas, durable state system, or recovery machinery into this example module.
5. Trace current module discovery, manifest and metadata validation, asset listing and display, search, linking, unlinking, package inclusion, and augx gui behavior. Inspect the generic module manager, representative module integration tests, package scripts, generated catalog workflow, and scripts/verify-gui-package.cjs as applicable.
6. Check .augment/coordination.json and the repository task/spec records for related work. Use the native bd CLI for any task mutation required by repository policy. Never edit .beads/issues.jsonl by hand. Do not invent task IDs or alter unrelated task state.
7. Establish the supported runtime, package manager, dependencies, and verification commands from the checked-in files. Do not rely on a globally installed augx executable when a checkout-local CLI or package consumer can prove the behavior.

Proceed autonomously when repository evidence answers implementation questions. State material assumptions in the final report. Ask the user only if a missing decision blocks a safe and correct implementation.

## 2. Implement the example module

Create the canonical module at augment-extensions/examples/agent-harness with the exact module ID examples/agent-harness. Follow the current examples category conventions for module.json, metadata.json, README.md, example assets, and CHANGELOG.md. Include only files that serve the module. Add rules or additional infrastructure only if peer modules and an observed user need justify them.

The example must be runnable and understandable from its documentation. Prefer a small local JavaScript or CommonJS implementation compatible with the repository supported runtime, if that matches current module conventions. Use existing runtime capabilities and dependencies. Do not add a dependency merely to validate a tiny fixed contract or graph.

Keep the example local, deterministic, and bounded:

- Use fixed in-memory task or agent functions and a fixed checker so the same declared input produces the same output and execution order.
- Do not make network calls, call model providers, launch unattended agents, read credentials, invoke production tools, or require an external service.
- Do not execute arbitrary user-provided commands or code. Use controlled example handlers with narrow inputs and outputs.
- Do not claim that the example is a production scheduler, sandbox, distributed worker system, exactly-once executor, or safe executor for untrusted code.
- Do not add persistence, concurrency, retries across process restarts, or other machinery already covered by workflows/agent-engineering unless the smallest runnable example cannot demonstrate the requested behavior without it.

Demonstrate the following observable behavior:

1. **Validated contracts:** Define a small task or agent input contract and output contract. Validate required fields, types, identifiers, and configured limits before running work. Reject malformed contracts with a clear typed or structured error. Reuse an existing schema or validator only when doing so does not make the example unnecessarily coupled or complex.
2. **Bounded loop:** Give the harness an explicit positive integer attempt or step limit with a documented default and a defensible maximum. The controller must never exceed the configured limit. Show a successful result and a rejected result that causes a retry or repair attempt, followed by a bounded terminal failure case. Invalid limits must fail before the handler runs.
3. **Dependency graph:** Represent a small graph of named tasks and explicit dependencies. Validate duplicate identifiers, unknown dependencies, self-dependencies, and cycles. Select a stable deterministic execution order. A node must not run before its dependencies succeed. Define and demonstrate what happens to dependent nodes after an upstream failure. Do not add a complex graph scheduler when a compact topological runner proves the contract.
4. **Determinism:** Repeated runs with identical inputs must produce identical outcomes and ordering. Avoid randomness, wall-clock decisions, unordered iteration assumptions, external state, and concurrency in the core example. If timing or environment data is displayed, keep it outside asserted behavior and clearly label it.
5. **Failure behavior:** Return structured success and failure results that identify the failed contract, attempt, or graph node without dumping sensitive or unbounded diagnostics. Ensure invalid input, exhausted attempts, and dependency failure terminate cleanly.

Keep the example concise. Put explanatory context in the module README and runnable files in an examples directory. Document exact prerequisites and commands, expected success and failure behavior, output shape, limits, and cleanup for any temporary output. If the program writes files, use an explicitly chosen disposable directory, validate paths, and never modify the repository or a consumer project outside that directory.

## 3. Integrate it as a complete Augx module

Use repository conventions and current validation tools to ensure the new module is complete and discoverable.

1. Keep module.json and metadata.json aligned on module ID, display name, description, type, tags, category, compatibility, version, and character count wherever those fields are used. Use type examples and the examples category as established by peer modules.
2. Keep declared asset inventories accurate. Every file exposed by the GUI must exist, be inside the module directory, and be declared according to the current manifest format. Ensure the module README directs consumers to workflows/agent-engineering for fuller guidance and states that the new module is a local educational reference.
3. Use a clear display name and searchable tags for agent harnesses, contracts, bounded loops, and dependency graphs. Do not claim support for vendors, runtimes, orchestration features, or production scenarios that the module does not implement.
4. Update only the required curated and generated integration surfaces. Inspect how README.md, modules.md, cli/MODULES.md, package.json allowlists, catalogs, and generated inventories are maintained. Use the repository generation or validation commands instead of hand-editing generated files when a tool exists.
5. Update .augment/coordination.json narrowly for files and relevant specs/tasks, following its existing schema and ownership rules. Preserve existing data and concurrent changes. Use OpenSpec artifacts when required by repository policy for architectural changes. Do not create unnecessary specs or change unrelated historical artifacts.
6. Ensure npm packaging includes every required module file and excludes local execution output. Verify package contents using the existing pack or package-consumer checks.

## 4. Prove augx gui integration

Treat GUI integration as required behavior, not a catalog-only change.

Using the repository generic GUI and module discovery flow:

- Confirm examples/agent-harness is discovered exactly once by the source checkout and package consumer.
- Confirm it appears in the module listing and is returned by searches using its ID and relevant tags.
- Confirm augx show can read its README and each declared example asset without path traversal or missing-file errors.
- Confirm the GUI can select and browse the module, display its metadata and example assets, and link it in a disposable test project using the established GUI flow.
- Confirm unlinking the module in that disposable project removes only Augx-owned artifacts and leaves user-authored or hand-edited files untouched.
- Confirm the packaged CLI exposes the same module and GUI assets after packaging. Use the existing GUI package verification script and add or extend a focused integration test following repository conventions.
- Do not add module-specific GUI branching if generic discovery and asset browsing already support the module. If a real generic integration gap is found, fix it narrowly and add regression coverage for the general behavior.
- If a visual or interactive GUI check cannot run in the available environment, report that limitation separately from automated package, CLI, and fixture evidence. Never describe a CLI integration test as a manual GUI check.

## 5. Tests and regression coverage

Add focused, deterministic automated tests using the established test framework. Tests must assert observable behavior, fail when the feature is absent or broken, and avoid dependence on the real user project, global CLI state, external services, or execution order.

Cover all applicable cases below:

### Module and GUI integration

- Valid module discovery with exact ID and no duplicate result.
- Valid manifest and metadata, matching character counts, valid file inventories, and every declared asset present.
- Listing, search by ID and tags, README display, and example asset display.
- GUI package inclusion and browsing in a disposable project.
- Link and unlink behavior, including preservation of unrelated or hand-edited files.
- Negative cases for missing declared assets, malformed metadata, unknown assets, and path traversal where supported by the current loader contract.

### Harness behavior

- Valid contract and graph produce the documented deterministic result.
- A rejected candidate is retried or repaired within the declared bound, and a valid candidate is accepted by the checker.
- The attempt or step limit is never exceeded, including exhaustion and invalid-limit cases.
- Missing fields, invalid types, duplicate task IDs, unknown dependencies, self-dependencies, and dependency cycles are rejected before unsafe work runs.
- Stable graph ordering is preserved across repeated identical runs.
- A failed prerequisite prevents dependent work from running, and independent work follows the documented failure policy.
- Boundary values at the smallest and largest allowed limits behave correctly.
- Handler exceptions become bounded structured failures and do not trigger an unbounded retry.
- Existing module discovery, search, browse, link, unlink, package, and GUI behavior for neighboring modules continues to pass.

Add or extend an integration test that exercises the new module through the same published package and GUI asset path used by the current repository. Prefer a test that would fail before the module existed. Do not weaken or remove valid tests to obtain a passing result.

## 6. Safe implementation and repository boundaries

- Make the smallest complete change. Reuse existing code and scripts when appropriate. Do not refactor unrelated modules or rewrite shared catalogs by hand.
- Keep the example safe to inspect and execute. Keep examples free of credentials and real customer data. Do not add network access or hidden side effects.
- Validate untrusted manifest paths and user-facing inputs using existing safe path resolution and validation mechanisms.
- Keep errors useful but bounded. Do not log environment variables, tokens, local secrets, or full arbitrary exception payloads.
- Preserve backward compatibility for existing modules and package consumers.
- Follow repository OpenSpec, coordination, Beads, validation, and landing workflow instructions. Update tasks through bd when required, never through direct JSONL edits. Do not stage, commit, or push unrelated pre-existing work. Report actual commit and push state accurately.
- Do not claim files were inspected, checks passed, GUI behavior worked, or package contents were verified unless you have direct evidence.

## 7. Verification sequence

Run the narrowest useful checks first, then broaden only as justified by the change. Derive exact commands from package scripts and repository documentation rather than guessing.

At minimum, perform and report applicable checks for:

1. Module validation and metadata or character-count consistency.
2. The focused harness behavior tests.
3. The focused module and GUI integration test.
4. The existing GUI package verification script.
5. Relevant listing, search, show, link, and unlink behavior against a disposable fixture.
6. Catalog and package-content checks.
7. Directly affected neighboring module tests.
8. Relevant lint, type check, build, and broader test suites when they are useful and practical.
9. OpenSpec validation if OpenSpec files were changed.

Record every command actually run and whether it passed or failed. Include useful failure details. Mark skipped checks as NOT RUN and explain why. Separate source tests, packaged-consumer tests, automated GUI coverage, and any manual GUI observation. Do not report success based only on compilation or test selection.

## 8. Acceptance criteria

The task is complete only when all applicable criteria below are satisfied:

1. The new module exists at the canonical examples path with exact ID examples/agent-harness and matches current examples module conventions.
2. The module explains its relationship to workflows/agent-engineering and does not duplicate that workflow module.
3. Its runnable local example validates contracts, enforces a hard bounded loop, validates and deterministically executes a dependency graph, and reports terminal failures clearly.
4. The module uses no provider, network, credential, production service, or unbounded execution.
5. Module and metadata files, character counts, declared assets, package contents, and catalog entries are consistent.
6. The checkout-local augx gui flow can discover, search, browse, link, and unlink the module in a disposable fixture without damaging unrelated files.
7. The packaged CLI includes the module and exposes the same GUI behavior.
8. Automated positive, negative, boundary, and regression tests cover the criteria and pass.
9. Relevant verification commands and limitations are accurately reported, with no unsupported claims.

If a criterion cannot be met because of an external blocker, complete all independent work, identify the exact blocker and evidence, and state what remains unverified.

## 9. Required final report

Finish with a concise implementation report containing:

1. Outcome and whether each acceptance criterion is complete.
2. Verified design basis or root cause for any discovered integration gap.
3. Files changed and the purpose of each group of changes.
4. Tests added or updated and important positive, negative, boundary, and regression cases.
5. A compact test matrix mapping each acceptance criterion or material risk to the test, expected result, and actual status.
6. Every verification command run, its result, and any relevant failure details.
7. Checks not run and the reason for each.
8. Remaining risks, manual GUI or packaged-consumer limits, and actual commit or push state.

Keep the report concise and distinguish local automated evidence from manual or external evidence.

## Writing constraint

Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.

Analyze and plan privately. Do not reveal hidden chain-of-thought or fabricate repository evidence. Return only a final report supported by actions actually completed.
```

