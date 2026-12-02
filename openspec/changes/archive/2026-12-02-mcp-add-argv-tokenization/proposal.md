# Proposal

## Why

`augx mcp add --args` currently splits on literal spaces, so a quoted Windows path is saved as several arguments and the configured server cannot launch as intended. The add flow also accepts environment JSON with invalid shapes and can expose raw input-related errors, so malformed options need to fail before configuration is changed.

## What Changes

- Parse `--args` with the shared shell-free skill command tokenizer, preserving quoted words, empty quoted arguments, backslashes, and literal shell metacharacters.
- Document the tokenizer grammar and a Windows path example in generated command help; reject unterminated quotes before saving.
- Require `--env` to be a JSON object whose values are strings, with sanitized diagnostics.
- Keep the existing registration and configuration file unchanged on input validation or persistence failure, and retain the stdio-only transport restriction.
- Add argv unit cases, invalid-input no-write coverage, persisted-configuration coverage, and a mocked spawn assertion.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `mcp-config-integrity`: define literal MCP argv tokenization and pre-save validation for arguments and environment variables.

## Impact

This changes `cli/src/utils/skill-system.ts`, `cli/src/commands/mcp.ts`, the `mcp add` registration and help in `cli/src/cli.ts`, and focused Jest/Vitest coverage. No dependency is required. The task is tracked as Beads `bd-wivg`.
