# mcp-wrapper-safety Specification

## Purpose

Defines safe generation and materialization of MCP tool skill wrappers while preserving canonical MCP identifiers and shell-free dispatch.

## Requirements

### Requirement: MCP wrapper identifiers preserve exact identity

The CLI MUST preserve every accepted server and tool identifier exactly in parsed YAML metadata and `cliCommand` arguments. It MUST reject empty identifiers, control characters, and line separators with `Wrapper not created: server or tool name cannot be represented safely.` before creating or writing a wrapper. Each generated `cliCommand` MUST round-trip through the skill parser to `augx mcp exec` and the exact server/tool arguments.

#### Scenario: Preserve supported punctuation and Unicode

- **WHEN** a wrapper is generated for identifiers containing colon-space, commas, brackets, quotes, backticks, Unicode, or ordinary slash-separated tool names
- **THEN** the parsed metadata and command arguments contain the exact original identifiers

#### Scenario: Reject multiline and control identifiers

- **WHEN** a wrapper is requested for a server or tool name containing a newline or control character
- **THEN** the command reports the stated safe error before creating or writing a skill file

### Requirement: MCP wrapper metadata cannot be injected

The CLI MUST serialize generated frontmatter from a fixed structured object. Identifier content MUST NOT add or override fields including `priority`, `command`, `cliCommand`, or `dependencies`. Before writing, the CLI MUST parse and validate the generated skill and verify that its metadata matches the expected wrapper values.

#### Scenario: Prevent metadata field injection

- **WHEN** an identifier contains text that resembles YAML fields
- **THEN** it is rejected by the identifier rule or retained as a single scalar, and it cannot change priority, command, cliCommand, or dependencies

### Requirement: MCP wrapper writes preserve existing skills

The CLI MUST NOT overwrite an existing skill when creating an MCP wrapper. It MUST validate generated content before any write. A target conflict or unexpected serializer/write failure MUST leave pre-existing skill bytes unchanged and MUST report a sanitized error. The CLI MUST retain the existing path traversal protections and shell-free command execution. A generated wrapper MUST invoke the public `augx mcp exec` command so the configured server transport selects the execution path.

#### Scenario: Existing skill target conflicts

- **WHEN** a wrapper target already contains a skill
- **THEN** wrapper creation fails with a safe conflict message and leaves the skill bytes unchanged

#### Scenario: Wrapper write fails

- **WHEN** preparing or publishing a validated wrapper fails
- **THEN** no partial wrapper is left at the target, temporary cleanup is limited to the unique temporary wrapper, and the error does not expose filesystem details

#### Scenario: Generated wrapper dispatches through stdio

- **WHEN** a discovered wrapper command is executed for a configured stdio server
- **THEN** the server and tool arguments remain literal and one intended MCP request is sent through the existing process boundary without shell execution

#### Scenario: Generated wrapper dispatches through HTTP

- **WHEN** a generated wrapper command is executed for a configured HTTP server
- **THEN** the server and tool arguments remain literal and the public CLI sends the request through Streamable HTTP without shell execution
