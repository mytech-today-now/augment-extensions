# Spec Delta

## ADDED Requirements

### Requirement: MCP stdio arguments preserve literal argv values
The CLI MUST convert the `mcp add --args` value into argv without invoking a shell. Whitespace separates arguments outside quotes; single and double quotes group text and are removed; empty quoted text creates an empty argument. Inside double quotes, backslash escapes only a double quote or another backslash. Shell metacharacters and command substitutions remain literal text.

#### Scenario: Preserve quoted executable arguments
- **WHEN** a user adds a server with `--args '"C:\Program Files\server.js" --flag'`
- **THEN** the saved argv is `['C:\Program Files\server.js', '--flag']`

#### Scenario: Preserve empty, escaped, and literal arguments
- **WHEN** a user supplies repeated whitespace, an empty quoted argument, escaped quotes, backslashes, ampersands, pipes, or dollar signs
- **THEN** the saved argv contains the intended tokens and treats metacharacters as literal text

#### Scenario: Show the argument grammar in command help
- **WHEN** a user requests help for `mcp add`
- **THEN** the help explains the quoting and escaping rules and shows a quoted Windows path example

### Requirement: MCP add validates arguments and environment before mutation
The CLI MUST reject an unterminated argument quote or an `--env` value that is not a JSON object with string values before reading or writing server configuration. Validation diagnostics MUST NOT include environment JSON excerpts or values.

#### Scenario: Reject an unterminated argument quote
- **WHEN** a user adds a server with an unterminated quoted argument
- **THEN** the CLI exits nonzero with `MCP server not added: arguments contain an unterminated quote.` and does not mutate configuration

#### Scenario: Reject invalid environment shapes
- **WHEN** a user adds a server with environment JSON that is invalid, not an object, or contains a non-string value
- **THEN** the CLI exits nonzero with a sanitized diagnostic and preserves existing registrations

## MODIFIED Requirements

### Requirement: MCP configuration saves are atomic and sanitized
The CLI MUST validate the complete document before preparing a replacement and MUST commit a mutation through a temporary file in the configuration directory followed by rename. A temporary-write or rename failure MUST leave the original file bytes unchanged. Save diagnostics MUST identify the failing stage without exposing server environment values or file contents, and an add failure MUST state that the server was not saved and the existing configuration was retained.

#### Scenario: Temporary write fails
- **WHEN** writing a prepared replacement fails before rename
- **THEN** the original configuration remains byte-for-byte unchanged and the CLI reports a sanitized write-stage failure, states the server was not saved, and confirms the existing configuration was retained

#### Scenario: Atomic rename fails
- **WHEN** replacing the original configuration by rename fails
- **THEN** the original configuration remains byte-for-byte unchanged and the CLI reports a sanitized rename-stage failure, states the server was not saved, and confirms the existing configuration was retained
