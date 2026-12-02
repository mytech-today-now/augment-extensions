# Tasks

## 1. Tokenizer and MCP add validation

- [x] 1.1 Extract a shared argument tokenizer from `parseSkillCliCommand` and add exact argv table coverage for quoted paths, whitespace, escaped quotes, empty arguments, trailing backslashes, literal metacharacters, and unterminated quotes; run the focused skill-system Vitest suite.
- [x] 1.2 Use the tokenizer in `mcpAddCommand`, validate `--env` as a string-valued JSON object before persistence, sanitize input and save failures, and add command tests proving invalid values do not call the writer or change existing config; run the focused MCP Jest suite.
- [x] 1.3 Update `mcp add` help with the real grammar and Windows path example, then save a valid server and assert the exact argv and env passed to `spawnCommand` in a synthetic MCP request; run the MCP integration Vitest suite.

## 2. Integration validation

- [x] 2.1 Run the requested lint and CLI typecheck commands, inspect `mcp add --help` and validation errors at 80 and 120 columns, validate the OpenSpec change in strict mode, and record that checks used an automated PTY; manual TTY/accessibility checks were not performed and the command has no interactive return/cancel flow.

## Workflow follow-up

- Validate the completed change before archiving it.
- Close Beads `bd-wivg` only after implementation, requested checks, and OpenSpec validation succeed.
