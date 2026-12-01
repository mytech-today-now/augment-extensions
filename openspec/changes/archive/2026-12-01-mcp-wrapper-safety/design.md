# Design

## Identifier handling

Server and tool names remain canonical strings. The wrapper generator accepts punctuation, spaces, quotes, backticks, Unicode, and slash-separated tool names, but rejects empty identifiers and C0/C1 controls plus Unicode line separators. This keeps identifiers on one document line while avoiding normalization that could select a different MCP tool.

Each output context has its own representation:

- YAML frontmatter is dumped from a fixed metadata object using the existing `js-yaml` dependency.
- Markdown labels use code spans whose delimiters exceed any backtick run in the label.
- The `cliCommand` uses JSON-quoted argument tokens. The generated document is parsed in memory, metadata is validated, and the existing tokenizer must return `augx` plus the exact `mcp exec`, server, and tool arguments.

The command body does not repeat identifiers inside a shell command example. Direct `augx mcp exec` remains available for manual invocation.

## Materialization

`mcpWrapCommand` validates the full generated skill before creating directories or files. It refuses an existing output path. It writes to a uniquely named temporary directory inside the skills directory, then uses a create-if-absent hard link to publish the complete file. Any failure cleans up only the unique temporary file and directory. Diagnostics use fixed messages and do not print serializer or filesystem details.

The current category and skill-id slug validation stays in place. MCP stdio execution continues through the existing `executeMCPCommand` process boundary without a shell.

## Validation

Decision-table tests cover colon-space, commas, brackets, quotes, backticks, Unicode, and ordinary slash-separated tools, plus rejection of newlines and controls. Integration coverage discovers the generated skill, validates its metadata and parsed argv, then sends one request through the mocked MCP process boundary. Command tests verify no write for rejected identifiers and byte preservation when an existing skill conflicts.
