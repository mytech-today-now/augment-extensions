# Spec Delta

## MODIFIED Requirements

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
