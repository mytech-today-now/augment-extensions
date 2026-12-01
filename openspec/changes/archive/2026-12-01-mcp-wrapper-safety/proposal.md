# Proposal

## Why

MCP server and tool identifiers currently flow into generated skill YAML, Markdown, and `cliCommand` text without context-specific encoding. Special characters can make frontmatter invalid or change how the command tokenizer reconstructs its arguments. A generated wrapper must preserve the configured server and tool names exactly because those names select the MCP request target.

## What Changes

- Serialize wrapper frontmatter as a structured metadata object with the existing YAML library.
- Encode the executable and each argument using a representation that round-trips through the existing shell-free skill command parser.
- Reject empty, multiline, or control-character server and tool names before materializing a wrapper.
- Parse and validate generated content, metadata, and command arguments before writing.
- Protect existing skills from overwrite and return sanitized errors for conflicts and unexpected write failures.
- Add decision-table and mocked MCP boundary coverage without connecting to a live provider.

## Capabilities

### New Capabilities

- `mcp-wrapper-safety`: Safe generation and materialization of MCP tool skill wrappers.

### Modified Capabilities

None.

## Impact

The change affects MCP wrapper generation and materialization, in-memory skill parsing, focused Vitest and Jest coverage, Beads issue `bd-ew6j`, and coordination metadata. It retains the existing stdio transport boundary, path traversal checks, and no-shell command execution. It adds no dependencies.
