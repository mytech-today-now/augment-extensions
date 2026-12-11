# Spec Delta

## MODIFIED Requirements

### Requirement: MCP add validates transport-specific fields

The CLI MUST accept `stdio` as the default transport with a non-empty process command and accept `http` with an absolute HTTPS endpoint URL for non-loopback hosts or an absolute HTTP or HTTPS endpoint URL for loopback hosts. HTTP entries MUST omit process, argument, and environment fields; invalid transports and URLs MUST fail before configuration changes.

#### Scenario: Add an HTTP server without a process command
- **WHEN** a user runs `augx mcp add` with `--transport http` and a valid HTTPS or loopback HTTP `--url`
- **THEN** the endpoint is saved with the name and HTTP transport and no process command

#### Scenario: Keep stdio as the default
- **WHEN** a user adds a server with a process command and omits `--transport`
- **THEN** Augx saves the existing stdio configuration form

#### Scenario: Reject invalid HTTP configuration without mutation
- **WHEN** a user supplies an unsupported scheme, malformed URL, URL user information, a common credential-style query parameter, a fragment, a non-loopback HTTP endpoint, or process-only options for HTTP
- **THEN** Augx reports a sanitized validation error and leaves existing configuration bytes unchanged

#### Scenario: Reject an unsupported transport
- **WHEN** a user supplies a transport other than `stdio` or `http`
- **THEN** Augx fails before saving and preserves existing configuration bytes
