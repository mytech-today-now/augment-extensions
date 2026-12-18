# Tasks

## 1. Regression coverage

- [x] 1.1 Add temporary-project cases for an absent coordination file, a valid file without `export`, and valid custom exclusions; place a unique sentinel under an ignored path and verify single-target and `--target all` outputs omit it while default exclusions remain unchanged.
- [x] 1.2 Add malformed JSON, unreadable-file, invalid root or export block, and invalid `export.ignore` cases; verify a safe usage error occurs before module resolution and every destination retains its prior bytes, including `--target all`. Confirm the malformed JSON case fails against the pre-fix behavior.

## 2. Fail-closed configuration loading

- [x] 2.1 Distinguish missing optional configuration from read, parse, and structural errors in export loading; verify errors use the existing usage exit code, avoid file contents and exception details, and stop before module resolution or destination planning.
- [x] 2.2 Update the coordination manifest to link the Beads task, OpenSpec change, and affected files; verify the manifest parses and the change passes strict OpenSpec validation.

## 3. Focused integration verification

- [x] 3.1 Run `npm run test:vitest -- tests/export-e2e.test.ts` and the narrow export preflight tests; inspect the full golden fixture diff and compare version banners so any separate version-only mismatch is reported independently.
- [x] 3.2 Run the CLI build and review the final diff; verify no unrelated files or generated Beads exports were edited manually.
