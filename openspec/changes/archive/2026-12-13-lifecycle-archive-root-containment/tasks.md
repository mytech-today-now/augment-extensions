# Tasks

## 1. Lifecycle archive boundary

- [x] 1.1 Add lifecycle tests for a normal in-project archive with checksum and restore, an external root link with a sentinel and no ZIP output, a Windows junction root, and a nested link; run the focused lifecycle test and confirm the root-link case fails before the fix.
- [x] 1.2 Validate the root with `lstat` and real-path containment before archive output, translate archive failures to safe messages, and contain them at the lifecycle command boundary without printing stacks; verify utility and command-level regressions pass.

## 2. Focused verification

- [x] 2.1 Run the lifecycle and ZIP utility tests for archive, checksum, extraction, restore, and traversal behavior; run the repository lint and build commands and strict OpenSpec validation, recording each result.
