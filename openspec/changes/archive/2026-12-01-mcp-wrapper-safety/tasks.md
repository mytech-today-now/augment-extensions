## 1. Serialize and validate generated wrapper content

- [x] 1.1 Add an in-memory skill parser and serialize frontmatter from structured metadata.
- [x] 1.2 Encode command arguments and verify parsed metadata and argv preserve canonical identifiers.
- [x] 1.3 Add decision-table coverage for punctuation, Unicode, slash-separated names, and rejected line/control characters.

## 2. Materialize wrappers without replacing existing skills

- [x] 2.1 Publish complete validated files without overwriting an existing target and sanitize failures.
- [x] 2.2 Add command tests for rejection before writing, target conflict preservation, and successful discovery/dispatch through a mocked MCP boundary.
- [x] 2.3 Preserve the existing traversal, stdio, and shell-free execution behavior.

## 3. Verify and coordinate

- [x] 3.1 Run the focused Vitest and Jest suites, lint, and CLI TypeScript check.
- [x] 3.2 Validate this OpenSpec change and record the coordination links.
