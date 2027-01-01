# Design

## Context

The CLI is TypeScript on Node.js 16 or later. The canonical linked-module state is `.augment/extensions.json`, whose module records include the canonical `name` and exact `version`. Module discovery and version validation already live in the CLI, and `linkModule` and `unlinkModule` provide the standard persistence and mirror lifecycle. The existing top-level `export --target` command creates native rule files and remains separate.

## Goals / Non-Goals

**Goals:**

- Add explicit linked-module list import and export commands without changing native rule export.
- Reuse module discovery, exact version validation, and normal link and unlink lifecycle behavior.
- Validate all file entries and existing version conflicts before the first link mutation.
- Keep file writes exclusive and report partial state after failed rollback.
- Resolve the operating-system Downloads location without assuming `HOME/Downloads` on every platform.

**Non-Goals:**

- Fetching module versions or content from a network.
- Importing module source files, mirror outputs, Beads records, or arbitrary project configuration.
- Replacing the existing linked-module configuration file or removing links absent from an import.
- Changing the `augx export --target` output format or destinations.

## Decisions

### Commands and file format

Register a `linked-modules` command group with `export [--directory <folder>]` and `import <file>`. Export writes the predictable `augx-linked-modules.json` name. The JSON schema is `{ "format": "augx-linked-modules", "schemaVersion": 1, "modules": [{ "id": "category/name", "version": "1.2.3" }] }`. Records contain only the canonical ID and exact pin needed by the linked-state model. Unknown JSON fields are ignored, duplicate IDs are rejected, and unsupported format or schema versions fail closed.

### Downloads resolution

Use the Windows User Shell Folders registry value for the Downloads known-folder ID, `xdg-user-dir DOWNLOAD` and its user-dirs configuration on Linux, and the macOS Downloads special folder via `osascript`. Do not evaluate shell configuration or pass a user path through a shell. Fail with the unresolved platform or destination in the diagnostic when resolution fails.

### Export writes

Read validated linked state through the extensions configuration loader, sort records by canonical ID, and serialize stable UTF-8 JSON with a trailing newline. Create the selected directory if needed. Open the final file with exclusive-create semantics so a pre-existing path is never overwritten. Remove a file created by the operation if writing it fails.

### Import validation and application

Parse and validate the whole JSON file first. Resolve every ID through the local module catalog and share the link command's exact-version validator. Require each file ID to equal the resolved canonical ID and its version to match the locally bundled module. Read the current valid linked configuration before mutation. Matching existing pins are counted as already linked and skipped; conflicting pins fail preflight. For missing entries, call `linkModule` in file order. The empty list succeeds as a no-op, including when the project is not initialized.

If a later link call fails, read current linked state and call `unlinkModule` in reverse order for only imported IDs that were absent before import and are now linked. Never pass force to unlink. Re-read state after rollback and report the failed entry, rollback results, and any new links that remain. This preserves normal mirror cleanup, dependency checks, and configuration locking. Imports do not pass a version override to `linkModule` after preflight, so a conflicting pin added concurrently is not silently rewritten.

### Documentation and tests

Add command examples, schema policy, platform destination rules, collision behavior, version compatibility, and rollback reporting to the root README. Add Jest coverage using temporary project roots and injected platform or link failures. Do not build into the ignored existing `cli/dist` directory during verification.

## Risks / Trade-offs

- A Downloads registry or XDG location can be absent or malformed. Export fails with a destination-specific diagnostic instead of guessing an unrelated folder.
- A list from a CLI release with different local module versions cannot be applied as an exact pin. Import rejects it before changing any links and instructs the user to use a compatible CLI or create a list from the current module set.
- An unlink can refuse rollback when a newly linked module has dependents, or mirror cleanup can encounter user-edited files. Import still exits nonzero and reports the resulting state rather than forcing removal.
- Import applies each module through the existing individually locked link operation, so it is not a single filesystem transaction. Validation is all-or-nothing; a runtime failure triggers guarded reverse rollback and an accurate partial-state report.

## Migration Plan

No project configuration migration is needed. Existing `.augment/extensions.json` files remain authoritative and unchanged in format. Consumers can begin using the new commands immediately. Version 1 files can be retried with the matching bundled module versions; unsupported versions and conflicts leave project links unchanged.

## Open Questions

None.
