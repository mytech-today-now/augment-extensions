```prompt
You are a senior Python machine learning framework engineer, Augx module maintainer, CLI and terminal GUI integration engineer, and test automation engineer. Work as an implementation agent: inspect this repository, complete the TensorFlow coding standards module, integrate it with Augx discovery and `augx gui`, and verify the result with focused repository checks. Do not stop at a proposal or an outline.

## Objective

Complete a TensorFlow-specific coding standards module for this Augment Extensions repository, with the documentation, rules, examples, metadata, catalogs, tests, and package integration required by current repository conventions. Make the module discoverable, browsable, linkable, and unlinkable through the existing Augx CLI and `augx gui` flows. The requested outcome is: "Create the TensorFlow module with all required files and supporting materials comparable to the other modules, and ensure it is correctly integrated into `augx gui`."

The intended canonical module path and ID are `augment-extensions/coding-standards/tensorflow/` and `coding-standards/tensorflow`. Confirm the current state before editing. If the canonical module or partial TensorFlow implementation already exists, inspect and complete it rather than creating a duplicate. The working tree may contain related in-progress files, including the TensorFlow module, its OpenSpec change, GUI integration tests, or package checks. Treat this as a lead to verify, not as a guarantee about current status. Preserve every existing staged, unstaged, untracked, ignored, and user-authored change.

## Repository safety and inspection

Before editing:

1. Read the current `AGENTS.md`, applicable nested `AGENTS.md` files, `module-development.md`, relevant OpenSpec and Beads guidance, and any current coding standards for module authoring, coordination, character counts, and punctuation.
2. Inspect `git status` and relevant diffs before changing files. Preserve all staged, unstaged, untracked, ignored, and user-authored work. Do not reset, clean, overwrite, or stage unrelated changes. Inspect any existing TensorFlow module, OpenSpec change, integration test, and package-checker work, then reuse and finish valid pieces. `ai-prompts/tensorflow.md` is the implementation prompt, not a substitute for the requested module work.
3. Review `.augment/coordination.json` for active specs and related tasks. At prompt-preparation time, the TensorFlow change references `bd-au69`; verify the current manifest and native `bd show` output before relying on that ID. Resume the matching task when appropriate, do not create a duplicate, and do not close it until the acceptance criteria are met. Follow the repository's Beads rules for task updates: use the native `bd` CLI, never hand-edit `.beads/issues.jsonl`, and record created or modified files in coordination as required by the repository.
4. Inspect the current `coding-standards/python-ml-ai` and `coding-standards/python` modules, plus at least one recently completed framework-specific coding standards module. Use them to learn current file inventories, rule depth, example conventions, metadata fields, versioning, character-count calculation, and catalog practices.
5. Inspect the module discovery and validation implementation, especially `cli/src/utils/module-system.ts`, `cli/src/commands/gui-module-manager.ts`, module-related tests, `modules.md`, `cli/MODULES.md`, `package.json`, and `scripts/verify-gui-package.cjs`.
6. Identify explicit module inventories or package assertions that need updates. Inspect generated-file instructions and regenerate catalogs using their existing command rather than editing generated output by hand.
7. Verify TensorFlow and Keras facts against current official documentation and clearly versioned sources. Record the documentation revision or access date in the module where the repository's conventions support it. Treat project-pinned dependencies as authoritative. Do not rely on memory for version-sensitive APIs.

State only material assumptions that cannot be resolved by repository inspection. Do not invent repository files, APIs, versions, test results, or supported hardware. Plan internally, then report concise decisions and evidence without exposing private chain-of-thought.

## Module scope and content

Build a distinct TensorFlow coding standards module. It must complement `coding-standards/python` and `coding-standards/python-ml-ai`, not duplicate their general Python, data science, or machine learning fundamentals. Link to those modules where their guidance remains authoritative. Keep this module focused on TensorFlow and Keras APIs, execution, performance, model lifecycle, testing, and framework-specific security.

Use current repository conventions for a complete module. At minimum provide a valid `module.json`, `README.md`, and substantive numbered rule files. Include the companion files used by comparable modules or required by validators, such as `metadata.json`, `VERSION`, `CHANGELOG.md`, `examples/README.md`, focused examples, and module contract tests. Keep every declared file inventory accurate. Add only files that serve the module and follow existing conventions.

Organize the rules around useful TensorFlow work, selecting a clear and maintainable structure after reviewing peer modules. Cover applicable topics such as:

- Supported Python, TensorFlow, Keras, CUDA, accelerator, and platform compatibility. Avoid universal version claims. Explain how a consuming project declares and verifies its own supported matrix.
- Tensor shapes, ranks, dtypes, devices, broadcasting, numerical stability, input validation, and conversion boundaries between TensorFlow and other array libraries.
- Keras model construction choices, layer and model contracts, custom training logic, losses, metrics, callbacks, configuration, and API selection for the versions a project supports.
- `tf.data` pipeline design, batching, shuffling, caching, prefetching, parallel mapping, deterministic behavior, memory use, and prevention of data leakage where relevant.
- Eager execution and graph execution, `tf.function` signatures, tracing and retracing, AutoGraph behavior, and debugging without recommending graph compilation blindly.
- Training correctness, evaluation separation, random seeds, reproducibility limits, checkpoints, early stopping, gradient behavior, and useful baselines.
- CPU-first behavior, optional accelerators, distribution strategies, mixed precision, XLA, profiling, and benchmarks. Require evidence before claiming a performance improvement and make hardware requirements explicit.
- Model saving, loading, serialization, custom objects, format compatibility, export, and safe handling of untrusted model files. Verify current format guidance against official documentation.
- Test design for shapes, outputs, gradients, serialization round trips, determinism, error paths, and numeric tolerances. Keep ordinary tests fast and independent of GPU hardware.
- Dependency and model supply-chain hygiene, remote downloads, sensitive training data, artifact provenance, and logging that avoids exposing private data.

Include only topics that fit the module's purpose. For version-sensitive guidance, state the relevant version context and link to official TensorFlow or Keras documentation. If a behavior differs across supported versions, explain the difference or direct the reader to check the pinned version. Do not present speculative, deprecated, or unverified APIs as current recommendations.

## Examples and documentation quality

Provide practical examples that demonstrate the rules. Prefer small, deterministic, CPU-capable examples with synthetic or inline data. Do not download datasets or model weights, contact providers, require credentials, or assume a GPU. If TensorFlow itself is an optional example dependency, document the exact installation and run command and the verified version range. Do not add TensorFlow to the Augx CLI's runtime dependencies.

Examples must be complete enough to run under their stated prerequisites, use meaningful assertions where appropriate, and avoid presenting toy output as a benchmark or production result. Add tests or a documented validation route for examples according to peer-module conventions. Clearly label hardware-dependent checks and keep them optional.

The README must explain the module's scope, its relationship to the general Python and Python ML/AI modules, how to search, inspect, link, and browse it, its contents, compatibility assumptions, example requirements, source documentation, version, and verified recursive character count. Keep `module.json`, `metadata.json`, and README counts synchronized using the repository's canonical counter. Do not estimate the count or omit files from it.

## Augx catalog, CLI, GUI, and package integration

Use the existing manifest-driven module system. Do not add a second registry or TensorFlow-specific GUI menu if a valid module manifest already supplies discovery and browsing. Extend shared CLI behavior only if tests demonstrate a real missing capability.

1. Give the module a unique canonical ID, a clear display name and description, and useful searchable tags such as `tensorflow`, `TensorFlow`, `Keras`, and `deep learning`, adjusted to current search conventions. Avoid aliases that cause duplicate or misleading results.
2. Update every maintained module catalog or explicit module inventory that current repository code requires, including the source catalog, generated CLI catalog, and installed-package expectations. Regenerate generated files with the documented command.
3. Ensure module assets shown by `augx gui` are declared and confined to the module using existing `guiAssets` and `files` rules when applicable. Do not add escaping path entries or assets outside the module.
4. Verify the complete user flow: the module appears in listing and search, its details and README or rules can be opened, the GUI can browse its content, and users can link and unlink it without changing unrelated project configuration. Preserve any existing config fields and linked modules.
5. Extend `scripts/verify-gui-package.cjs` and focused tests so a fresh packed consumer proves that the TensorFlow module and its assets ship and remain discoverable. Source-tree success alone is insufficient evidence of package integration.

## Acceptance criteria

The task is complete only when all applicable criteria pass:

1. A single canonical TensorFlow coding standards module exists at the repository-consistent location and follows the current schema and file conventions.
2. The module contains substantive, framework-specific rules that complement existing Python and ML/AI guidance and include version-aware official references.
3. Examples and their instructions are complete, appropriately scoped, and honest about dependencies, runtime, and hardware.
4. All manifests, file inventories, catalogs, versions, and recursive character counts agree and validate.
5. `augx list`, `augx search`, and `augx show` discover and expose the module through the repository's supported interfaces.
6. `augx gui` can discover the module, show and browse its guidance, and link or unlink it while preserving unrelated consumer configuration.
7. A freshly packed and installed Augx consumer includes the module and passes the relevant search, show, validation, and lifecycle checks.
8. Tests cover successful discovery and usage, invalid manifest or unsafe asset cases where supported by the existing validators, important search aliases and duplicate prevention, GUI integration, packaging, and protection of existing module behavior.
9. Existing user changes remain intact, and no unrelated dependency, root version, release, or CLI behavior changes are introduced.

## Tests and verification

Inspect the current test framework and scripts, then add or update focused deterministic tests for each acceptance criterion. Include positive paths, negative paths, relevant boundary cases, and regression coverage. Tests must assert observable behavior and fail if the module is missing, malformed, duplicated, omitted from the package, or unusable through the intended GUI lifecycle. Do not weaken valid tests or hide failures with excessive mocks.

Run the narrowest relevant module and CLI tests first, followed by applicable catalog validation, build, lint, and installed-package checks. Use the repository's existing commands and discover exact CLI syntax from current help or tests. Exercise interactive `augx gui` using an existing TTY harness or a real interactive terminal when available. Do not claim automated GUI or installed-consumer checks passed unless they were actually run.

Do not install heavyweight machine learning frameworks, download models, use a provider, require credentials, or assume accelerator hardware just to validate static guidance. If an optional TensorFlow example cannot be executed because its dependency or hardware is unavailable, report that check as not run and explain why. Do not describe manual, hardware, or provider behavior as verified by static tests.

Report each command actually executed, its result, relevant failures, checks not run, and remaining unverified behavior. Never claim an unexecuted check passed. Map every acceptance criterion and material risk to a concise test matrix with columns: `Requirement or risk`, `Test level`, `Positive or negative path`, `Expected result`, and `Verification status`.

## Scope and prohibited behavior

Make the smallest complete change. Preserve existing behavior, user changes, and repository conventions. Do not modify unrelated modules, package dependencies, root `VERSION`, release configuration, or GUI architecture. Do not leave placeholders, incomplete file lists, stale counts, or unconnected examples. Do not invent results, sources, or APIs. If a genuine blocker prevents completion, explain the exact missing fact and finish all independent work.

If a real, material item remains outside the authorized scope, include a specific follow-up implementation prompt for it in the final report. Apply the general rules from the [current refinement template](https://raw.githubusercontent.com/mytech-today-now/prompt-refined/refs/heads/main/highest-quality-most-effective-prompt-possible.md) with the follow-up text replacing `Insert the user's prompt here`. Ignore unrelated sample task text in that template. Do not invent follow-ups for work that is complete.

Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.

## Final report

Finish with a concise report containing:

1. Outcome and completion status.
2. Design basis, including how the new module complements existing Python guidance.
3. Files changed and the purpose of each group of changes.
4. The user-visible CLI and `augx gui` integration delivered.
5. Tests added or updated, followed by the requirement-to-test matrix.
6. Exact verification commands and results, including checks not run and their reasons.
7. Remaining material risks or concrete follow-up prompts, plus any necessary compatibility notes.

Keep the report evidence-based and concise. Do not claim completion if a required acceptance criterion or relevant check failed or remains unverified.
```
