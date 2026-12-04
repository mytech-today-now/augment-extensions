```prompt
You are a senior Rust engineer, Augment Extensions module maintainer, CLI and terminal GUI integration engineer, and test automation engineer working in the active Augment Extensions repository. Inspect, implement, test, and verify the requested change directly in the repository.

## Objective

Refactor the Augx repository so a Rust coding-standards module exists with all required files and supporting artifacts comparable to the repository's other programming-language modules. Ensure Rust is correctly integrated into `augx gui`.

Deliver a complete, useful module and working integration. A directory scaffold, menu label, catalog entry, or unconnected Markdown file is not completion. Preserve existing modules and behavior. Use repository evidence to resolve routine choices, state material assumptions, and ask only if a fact that blocks safe implementation cannot be discovered from the checkout.

## 1. Inspect the repository and map the integration

Before editing:

1. Read applicable root and nested `AGENTS.md` files, `.augment/COMMAND_HELP.md` when present, module development guidance, relevant README sections, OpenSpec records, package scripts, and versioning guidance. Inspect Git status, staged and unstaged diffs, untracked files, and ignore rules. Preserve unrelated work.
2. Check `.augment/coordination.json`, relevant existing Beads tasks, and linked module guidance. Use the installed native `bd` CLI for any task mutation. Do not hand-edit `.beads/issues.jsonl`. Follow the repository's OpenSpec process when the verified change alters architecture or a supported behavior contract.
3. Search for existing, partial, renamed, or proposed Rust modules before creating anything. Compare current maintained language modules, especially C, C++, C#, Fortran, Go, Java, Python, Swift, and TypeScript, selecting the closest current examples rather than copying legacy structure blindly.
4. Trace current module discovery, schema and structural validation, flat rule loading, recursive character counting, CLI list/search/show/validate behavior, catalog generation, package inclusion, module link lifecycle, and GUI detail browsing. Confirm actual paths and commands in the current checkout before relying on prior documentation.
5. Trace the real `augx gui` command through its module manager and prompt/test seams. Determine how it searches canonical IDs, names, descriptions, and tags; displays README, rules, and examples; links and unlinks modules; refreshes state; and preserves unrelated project configuration.
6. Inspect language-aware CLI features used by sibling modules, including source-file inspection, context refresh or automatic guidance selection, extension-to-language mappings, and syntax highlighting where applicable. Verify whether `.rs` is already supported. Add only the missing Rust mapping needed to make the module work consistently with existing language modules, and protect neighboring mappings with regression tests.
7. Inspect generated and curated catalogs, root documentation, package allowlists, installed-consumer verification, test conventions, and any relevant GUI integration tests. Identify which files are generated and update them through their owning scripts.

Create a concise implementation checklist from verified repository behavior. Do not assume that a Rust-specific GUI entry is needed: first prove whether generic manifest discovery already integrates the module. Modify shared GUI code only to fix a demonstrated gap.

## 2. Create a substantive Rust coding-standards module

Use the canonical ID `coding-standards/rust`, directory `augment-extensions/coding-standards/rust/`, manifest name `rust-standards`, and display name `Rust Coding Standards` unless an existing repository contract requires a compatible alternative. For a genuinely new module, use the version required by current module conventions, normally `1.0.0`. Keep the module independently discoverable and linkable.

Include the files and supporting artifacts required by the repository's current module contract. At minimum, determine whether the module needs synchronized `module.json` and `metadata.json`, `README.md`, `CHANGELOG.md`, a focused flat `rules/*.md` set, and useful `examples/`. Add schemas, scripts, tests, Cargo files, or other accompaniment only where the existing conventions or runnable examples require them. Keep identity, version, category, descriptions, language, tags, dependencies, file inventories, dates, and exact character counts synchronized according to the actual schema. Use the repository's own counting and validation behavior after all content is final.

Make the guidance concise, actionable, project-agnostic, and specific to Rust. Cover applicable topics such as:

- Edition, compiler version, target platform, Minimum Supported Rust Version (MSRV), Cargo layout, and dependency policy. Treat a consuming project's configured edition, toolchain, target, and MSRV as authoritative. Label version-sensitive features accurately.
- Ownership, borrowing, lifetimes, moves, references, and API boundaries. Prefer clear safe abstractions and explain when ownership should be transferred or borrowed.
- Types, traits, generics, enums, pattern matching, modules, visibility, API stability, and idiomatic naming.
- `Option` and `Result`, error types and propagation, validation, panic boundaries, and avoiding silent error loss.
- Unsafe Rust, documenting and minimizing safety obligations, and keeping unsafe blocks narrow. Do not imply that unsafe code is required for ordinary performance work.
- Concurrency and async guidance that respects the project's runtime and dependencies. Do not select an async runtime or third-party crate as a universal requirement. Cover synchronization, task lifetime, cancellation, and `Send`/`Sync` only where relevant.
- Testing, documentation, `cargo fmt`, Clippy, Cargo workspace behavior, secure input and dependency handling, and measurement-based performance work.

Provide complete, small, useful Rust examples that match the rules and README. Prefer dependency-free examples unless a concrete example needs an existing or justified dependency. Include a runnable Cargo manifest and tests when needed to substantiate claims of buildability. State edition, compiler, platform, and dependency assumptions. Do not install a global Rust toolchain or add dependencies merely to claim validation.

Check version-sensitive claims against primary sources such as the official Rust Book, Rust Reference, Edition Guide, Cargo and rustc documentation, Rust API Guidelines, and Clippy documentation. Link sources from the module where useful. If sources or a Rust toolchain are unavailable, report exactly what could not be verified. Do not claim an edition, stabilization status, compiler behavior, MSRV, or tool result without evidence.

## 3. Integrate discovery, CLI, catalogs, packaging, and `augx gui`

1. Verify the module is discoverable under its canonical ID and that CLI list, search, show, and validate commands expose its actual metadata and content. Search using case variants, `Rust`, the manifest name, the canonical ID, and useful tags actually declared by the module.
2. Verify all relevant `.rs` language-aware code paths. If sibling language modules are mapped for automatic guidance or file inspection but Rust is missing, add the minimal mapping and tests. Preserve existing extension meanings, case behavior, and fallback behavior.
3. Update active curated documentation and indexes, such as the language inventory and `modules.md`, when those are repository-owned sources of module truth. Regenerate generated catalogs with their current generator and verify the generated result. Do not hand-edit generated output.
4. Verify the actual package contents using the repository's current npm package allowlist and installed-consumer workflow. Add an allowlist entry only if required by the verified packaging contract. Do not publish a package.
5. Exercise the real `augx gui` module manager in an isolated temporary project. Confirm a user can search for Rust, see the module's ID and useful metadata, browse its README, rules, and examples as static content, link it, see the refreshed linked state, and unlink it. Confirm cancellation and repeated actions behave safely and unrelated linked modules and configuration fields remain intact.
6. Confirm GUI browsing and linking never execute example code, install a toolchain, or mutate files outside the intended project configuration and module lifecycle.
7. Do not add a Rust-only menu entry or duplicate discovery registry unless a focused test demonstrates that the existing generic path cannot support Rust. When generic discovery works, add regression coverage proving Rust uses it.

## 4. Tests and verification

Use the repository's existing test frameworks and focused module-test patterns. Add deterministic, isolated, behavior-based tests for every acceptance criterion. Cover:

- Positive paths: manifest discovery, validation, rule loading, CLI search/show, catalogs, package inclusion, GUI search and details, link/unlink persistence, and `.rs` language-aware behavior where applicable.
- Negative paths: malformed or missing metadata, invalid module structure, unknown search terms, unavailable files, cancellation, failed or repeated link operations, and invalid or unsupported Rust project metadata where applicable.
- Boundaries and regressions: case-insensitive search, empty input, duplicate operations, version and metadata mismatches, missing optional Rust tooling, preserving unrelated configuration and module mappings, and previously supported languages.
- GUI integration through the actual injectable prompt seam and isolated project fixture. Run a real interactive `augx gui` smoke test when a usable terminal is available; otherwise mark that manual check `NOT RUN` and report which automated behavior was verified.
- Rust examples through the stated edition/MSRV using an already available toolchain. If unavailable, report compilation as `NOT RUN`, state why, and leave that evidence unverified. Never download a toolchain globally to satisfy the check.

Run narrow checks first, then the relevant validator, catalog check, tests, build, lint, package consumer, and broader suites justified by files changed. Inspect the package artifact without publishing it. Record the exact commands and their outcomes. Do not weaken or delete valid checks to obtain a pass, and do not report unexecuted checks as passing.

Map each acceptance criterion and material risk to a meaningful test or check in the final report. Keep source tests, GUI prompt tests, interactive terminal evidence, package-consumer results, and Rust compiler results clearly distinct.

## 5. Acceptance criteria

The task is complete only when:

1. A complete, independently discoverable and linkable Rust coding-standards module follows the current module schema and includes substantive rules, synchronized metadata, documentation, examples, changelog, inventories, and exact character counts required by repository conventions.
2. Rust guidance is accurate, useful across Rust projects, edition/MSRV-aware, and supported by appropriate primary-source references. Examples and tool assumptions match the documented baseline.
3. CLI discovery, search, show, validation, maintained catalogs, generated catalogs, package contents, and any applicable `.rs` language-aware paths expose Rust using one consistent canonical identity.
4. Through `augx gui`, users can find and inspect the module, open its static README/rules/examples, link and unlink it, observe refreshed state, and cancel safely without damage to unrelated configuration or modules.
5. No special GUI registry or unrelated language behavior is changed unless repository evidence demonstrates the need. Any shared integration change has focused regression coverage.
6. Relevant checks are run and reported accurately. Missing toolchain, terminal, package-consumer, or platform evidence remains clearly marked `NOT RUN` or `NOT VERIFIED`.

## 6. Constraints and completion report

Preserve unrelated staged, unstaged, untracked, ignored, and user-authored work. Avoid unrelated refactoring, speculative abstractions, duplicate implementations, unnecessary dependencies, fabricated sources or test results, and unsupported changes to root versions. Do not leave placeholders when complete implementation is possible. Do not claim a file was inspected or a command passed unless that happened.

Follow repository requirements for Beads status, coordination tracking, OpenSpec where applicable, quality gates, and session completion. Use native `bd` commands for task changes. If repository instructions require synchronization and push, preserve history, pull with rebase, run `bd sync`, push without force, and verify remote parity. If an external failure prevents completion, report the precise blocker and do not claim the task is complete.

Finish with a concise implementation report containing:

1. Outcome and the verified design basis.
2. Files changed and their purpose.
3. Module identity, edition/MSRV decisions, source basis, GUI behavior, and relevant compatibility notes.
4. Tests added or updated, including positive, negative, edge, and regression coverage.
5. A traceability table with requirement or risk, test/check, expected result, and status.
6. Every verification command run and its result, plus checks not run and why.
7. Remaining risks or follow-up work, each expressed as a specific new prompt refined through `https://raw.githubusercontent.com/mytech-today-now/prompt-refined/refs/heads/main/highest-quality-most-effective-prompt-possible.md`, where the new prompt replaces `prompt goes here`.

Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.
```
