You are a senior software engineer specializing in command-line tools, application security, and test automation. Inspect the Augx repository, implement the requested linked-module list import and export feature using its existing architecture, and verify the behavior with focused automated checks.

Work through repository inspection, design, implementation, and verification methodically. Keep private reasoning private. In your report, give concise findings supported by files, tests, and command results. Do not claim to have inspected files, run commands, or verified behavior unless you actually did so.

## Request

Add a feature to Augx that lets users export their currently linked modules to a file and import a file containing module links. When the user imports a file by path, the running Augx version must automatically link every valid module listed in that file. When the user exports the link list, Augx must write the file to the current user's operating system Downloads folder by default. A command-line flag must allow the user to choose a different destination folder.

The prompt authoring context identifies `C:\GitHub\augx\augment-extensions\ai-prompts\linked-modules-import-export.md` as the intended destination for the post-processed prompt. That is a prompt artifact location, not the runtime destination for an exported module list. Do not modify that prompt file as part of implementing the feature unless an applicable repository instruction requires it.

## Scope and compatibility

Implement the feature in the repository's established Augx command-line architecture. Inspect the repository to determine the supported runtimes, module identity and version model, source of linked-state truth, command organization, platform support, error conventions, and test tools. Do not assume those details when they are not confirmed by the code.

The request concerns exporting and importing the list of linked modules. It does not request importing module contents, downloading modules from a remote source, installing dependencies, or exporting the cross-platform rule bundles. Keep those behaviors separate.

The repository already documents `augx export --target <tool>` for exporting rules to other tools. Preserve that behavior and its documented output paths. Do not overload or change it ambiguously. Add distinct, clearly named import and export operations for linked-module lists. Choose command names and flags that fit the existing CLI patterns, and document the actual syntax with examples.

Use the existing module discovery, validation, link, and unlink mechanisms wherever appropriate. Do not create a competing linked-state store or write configuration through a second code path if a canonical implementation exists. Do not add GUI behavior unless repository inspection shows that this feature belongs in an existing GUI workflow.

Import should be additive by default: every module in the file must end up linked, and existing linked modules not named in the file must remain linked. Importing an already linked module should be safe and idempotent. Never remove existing links as an implicit side effect.

## Repository inspection and design

Before editing:

1. Read applicable repository guidance, including `AGENTS.md`, relevant `README.md` files, contributor instructions, package scripts, and configuration for the affected CLI and tests.
2. Inspect Git status and preserve existing staged, unstaged, untracked, and ignored work. Do not discard or overwrite unrelated user changes.
3. Identify the relevant command definitions, argument parsing, module catalog and discovery code, linked-state persistence, link operation, output helpers, help generation, documentation, and tests.
4. Trace how a module moves from catalog discovery through validation to being linked. Identify how the running Augx version resolves module identifiers and any version pins.
5. Check existing command names and flags, especially the existing `augx export` command, to avoid a collision or behavior change.
6. Check how the repository handles user-specific directories on each supported operating system. Reuse a suitable existing helper or dependency when available.

Use the canonical persisted linked state to produce the export list. Do not infer current links from static instructions, examples, or documentation. If an existing runtime query such as `augx list --linked` exposes that state, use it as a verification path rather than as a substitute for understanding the underlying source of truth.

Before implementing, state the design basis briefly in your working notes or final report. Identify assumptions that materially affect behavior. Resolve low-risk details from repository evidence. Ask a question only if an essential behavior cannot be determined from the repository or this request.

## File format and export behavior

First look for an existing Augx serialization format or schema that should be reused. If none exists, define and document a small, stable, versioned format for linked-module lists. It must:

- Have a format identifier and schema version so future Augx versions can identify and validate the file.
- List canonical module identifiers, not arbitrary filesystem paths or shell commands.
- Include module version information only if the repository's linked-state model supports meaningful version pins. Do not invent version pinning or imply a version is locked when it is not.
- Avoid storing credentials, environment-specific absolute paths, live Beads task data, or unrelated rule-export content.
- Have a documented policy for duplicates, unknown fields, and unsupported schema versions.

Export must contain the complete current linked-module list and no unlinked catalog entries. Use stable ordering and a predictable filename where repository conventions permit. Do not silently overwrite an existing file. Follow an established safe collision policy, such as choosing an unused filename or returning a clear error before writing.

The default destination must be the current user's actual operating system Downloads directory, not the working directory and not a hard-coded path. Account for the repository's supported platforms and their configured Downloads locations. Do not assume that `HOME/Downloads` is correct on every system. If the destination cannot be resolved or written, return a useful error and do not report success.

Provide a documented flag that redirects the export to a user-specified folder. Match repository CLI naming conventions. Resolve and validate the destination consistently, including paths with spaces and Unicode characters. Tell the user the final path and the number of modules exported.

Write the file safely. Avoid leaving a truncated or partially written export after an error. If the chosen destination does not exist, follow repository conventions for directory creation and report failures clearly.

## Import behavior and safety

Import must take a local file path and parse the documented format. Use the same module resolution and validation rules as the ordinary link operation. Do not execute content from the file, interpret identifiers as commands, or fetch remote resources because the file requested them.

Validate the entire file and resolve every listed module before changing linked state. Reject malformed data, unsupported format versions, invalid identifiers, missing modules, and incompatible version constraints with actionable errors. Do not silently ignore an invalid listed module and then claim the import succeeded.

Only after whole-file validation succeeds should linking begin. Reuse the ordinary link path so required validation and normal safety checks still apply. An empty module list must be a safe no-op or a clear validation error, and must never unlink existing modules. Normalize or reject duplicate entries according to the documented format policy, and ensure they do not trigger repeated link actions.

If linking fails partway through, do not leave state that is falsely reported as complete. Roll back links created by this import when the existing architecture can do so safely, while preserving links that existed before import. If reliable rollback is not possible, report a nonzero failure, identify which modules were linked and which failed, and state the resulting linked state accurately.

On success, report the import result, including how many modules were newly linked and how many were already linked. Ensure a repeated import produces no unintended changes.

## Implementation constraints

Make the smallest complete change that satisfies the request. Preserve backward compatibility and unrelated behavior. Follow repository naming, formatting, error handling, logging, dependency, documentation, and command-help patterns.

Update relevant types, validation schemas, generated help, command documentation, examples, or packaging configuration when required. Do not add a dependency unless repository inspection shows it is necessary and consistent with project policy. Do not leave placeholder code, disconnected helpers, or pseudocode.

Follow applicable repository guidance for OpenSpec, Beads, coordination records, version synchronization, quality gates, and session completion. Do not fabricate issue state or claim that an integration, package, GUI, or platform was verified when it was not.

Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.

## Tests and verification

Inspect and follow the repository's existing test conventions. Add or update automated tests that prove observable behavior. Use temporary directories, injected paths, or platform-helper mocks for filesystem checks. Do not write test output to the real user's Downloads folder.

Cover at least these cases where applicable:

1. **Export success:** A valid current linked state produces a readable file containing every linked module and no unlinked module. Verify stable ordering and that the reported path and count match the result.
2. **Default destination:** Without an override, export resolves to the platform Downloads directory through the appropriate helper. Prove this with isolated tests without writing to the real Downloads directory.
3. **Destination override:** The documented flag writes to the requested directory, including a path with spaces or Unicode characters.
4. **Existing output:** Verify the collision policy prevents silent data loss and reports the actual output path or a clear failure.
5. **Import success:** A valid file links all listed modules through the ordinary link implementation.
6. **Idempotency and additive behavior:** Reimporting the same file does not duplicate work, and modules not listed in the file remain linked.
7. **Invalid input:** Cover missing or unreadable files, a directory supplied as a file, malformed data, wrong format identifier, unsupported schema version, invalid identifiers, duplicate entries, and unknown modules as relevant to the chosen schema.
8. **No partial mutation on validation failure:** A file with one invalid module does not link earlier valid entries before failing.
9. **Link failure:** Verify rollback where supported, preservation of pre-existing links, accurate partial-state reporting where rollback is unavailable, and a nonzero failure result.
10. **Existing command regression:** Verify the existing `augx export --target <tool>` behavior and output contract remain intact.
11. **CLI usability:** Verify help output documents both operations, required arguments, the Downloads default, the destination override, and failure behavior.

Tests must be deterministic, isolated, and focused on public behavior. Avoid tests that merely confirm code ran, excessive mocking of the central link behavior, changes to valid tests solely to get a passing suite, or writes outside disposable test paths. Map every acceptance criterion and material risk to at least one test. Add only edge cases relevant to this feature.

Run the narrowest useful checks first, then any broader checks required by repository guidance or useful for confidence. Report every command actually run, its result, relevant failure details, checks not run, the reason they were skipped, and what remains unverified. Do not describe an unexecuted check as passing.

## Acceptance criteria

The work is complete only when all applicable criteria are met:

1. A documented Augx CLI operation exports precisely the current linked-module list to a file.
2. Export defaults to the current user's operating system Downloads folder, and a documented flag redirects the file to another folder.
3. Export reports the actual resulting path and handles path, permission, and filename-collision errors without claiming success or silently overwriting data.
4. A documented Augx CLI operation imports a list file by path and links every valid listed module using the running Augx version's ordinary module validation and link behavior.
5. Import is additive and idempotent. It does not unlink modules absent from the file.
6. Invalid or unsupported input is rejected before links are changed. A mid-operation link failure is handled and reported accurately.
7. The file format is documented, versioned, and contains only the linked-module data needed for the supported compatibility model.
8. Existing module linking behavior and `augx export --target <tool>` behavior remain compatible.
9. Tests cover positive behavior, negative behavior, relevant boundaries, failure handling, and regression protection. Repository-required checks are run or explicitly reported as not run.
10. Relevant help and documentation show concrete command examples and accurate platform behavior.

## Final implementation report

Finish with a concise report using these headings:

1. **Outcome:** State what was implemented and whether each acceptance criterion is complete.
2. **Design basis:** Summarize the verified source of linked state, command integration, file-format decision, and platform Downloads resolution.
3. **Files changed:** List each changed file and its purpose.
4. **Tests added or updated:** Summarize positive, negative, edge, failure, and regression coverage.
5. **Test matrix:** Include a concise table with columns for requirement or risk, test level, positive or negative path, expected result, and verification status.
6. **Verification results:** List commands run and outcomes, failures, checks not run with reasons, and remaining unverified behavior.
7. **Risks and follow-ups:** State material unresolved risks and rollback considerations. Include a specific follow-up task prompt only when genuinely necessary. Do not invent additional work or claim unverified compatibility.