# Tasks

## 1. Versioned export and Downloads resolution

- [x] 1.1 Add a testable OS Downloads resolver for Windows, Linux, and macOS and verify configured locations, malformed or unavailable paths, and safe behavior without writing to a real Downloads folder.
- [x] 1.2 Add canonical linked-state serialization and exclusive `augx-linked-modules.json` writing; verify linked-only contents, version pins, stable order, directory creation, destination paths with spaces and Unicode, accurate count and path, collision preservation, and write-failure cleanup.
- [x] 1.3 Document schema version 1, unknown-field and duplicate policies, default Downloads resolution, destination override, and collision behavior in `README.md`; verify examples against CLI help.

## 2. Validated additive import

- [x] 2.1 Share ordinary link identifier and exact-version validation with import preflight; verify malformed JSON, file and directory errors, wrong format, unsupported version, unknown fields, invalid or unknown IDs, duplicate IDs, incompatible pins, and empty-list no-op behavior before mutation.
- [x] 2.2 Link missing entries through the ordinary linker while preserving unrelated links; verify additive behavior, matching-pin no-op counts, repeated-import idempotency, and rejection of existing pin conflicts.
- [x] 2.3 Add ordinary-unlink rollback and partial-state reporting for injected mid-import failure; verify pre-existing links remain and failed rollback reports the exact new links that remain.
- [x] 2.4 Document import examples, local-only validation, version compatibility, additive behavior, failure status, and rollback reporting; verify command examples against CLI help.

## 3. CLI integration and regression checks

- [x] 3.1 Register `augx linked-modules export` and `augx linked-modules import <file>` with complete help text; verify group and subcommand help, required arguments, Downloads default, override flag, collision behavior, and failure reporting.
- [x] 3.2 Verify `augx export --target <tool>` retains its existing command, target help, and native rule output contract with focused regression coverage.
- [x] 3.3 Run the focused Jest suites, CLI help smoke checks, strict OpenSpec validation, and `git diff --check`; record any unrun platform or package checks accurately.

## Workflow follow-up

- Archive the OpenSpec change after implementation and required validation are complete, then verify the archived capability spec.
