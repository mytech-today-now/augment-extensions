# mcp-transport Specification

## Purpose

Defines how Augx configures and communicates with MCP servers over local stdio and remote Streamable HTTP while preserving protocol, process, and diagnostic boundaries.

## Requirements

### Requirement: HTTP MCP requests use Streamable HTTP

The CLI MUST send HTTP MCP requests as JSON-RPC POST requests to the configured endpoint, accept JSON and request-scoped SSE responses, and validate the response ID before returning a result.

#### Scenario: Use the current Streamable HTTP revision
- **WHEN** a user discovers or executes a tool on a server supporting protocol version `2026-07-28`
- **THEN** Augx sends the protocol metadata and required HTTP headers and returns the correlated JSON-RPC result without launching a process

#### Scenario: Parse an SSE response
- **WHEN** an HTTP tool request receives a `text/event-stream` response containing progress notifications and a final response
- **THEN** Augx ignores comments and notifications, parses SSE data frames, and returns only the matching final response

#### Scenario: Complete paginated tool discovery
- **WHEN** `tools/list` returns a `nextCursor`
- **THEN** Augx requests subsequent pages with that cursor and combines the valid tool definitions

#### Scenario: Reject malformed or mismatched responses
- **WHEN** a response has invalid JSON or SSE data, an unsupported content type, or a different JSON-RPC response ID
- **THEN** the command fails with a sanitized diagnostic and does not return an unrelated result

### Requirement: Earlier Streamable HTTP servers remain usable

The CLI MUST support the `2025-11-25` Streamable HTTP initialization and session flow when a server does not support the current per-request protocol, and MUST NOT silently downgrade to the deprecated HTTP+SSE transport.

#### Scenario: Initialize an earlier Streamable HTTP session
- **WHEN** an endpoint accepts the legacy `initialize` request and returns a session ID
- **THEN** Augx sends `notifications/initialized` and includes the negotiated protocol version and session ID on subsequent requests

#### Scenario: Recover an expired legacy session
- **WHEN** a request using a legacy session receives HTTP 404
- **THEN** Augx starts a new session and retries the request at most once

#### Scenario: Do not use deprecated HTTP plus SSE
- **WHEN** an endpoint does not implement Streamable HTTP
- **THEN** Augx reports the endpoint failure without opening a legacy HTTP+SSE event endpoint

### Requirement: HTTP MCP diagnostics and endpoint reporting are safe

The CLI MUST require HTTPS for non-loopback HTTP MCP endpoints, keep normal TLS verification enabled, refuse redirects, bound response time and size, support cancellation, and avoid printing environment values, URL credentials, query values, or request arguments in diagnostics and server listings.

#### Scenario: List a configured HTTP endpoint
- **WHEN** a user lists configured servers as text or JSON
- **THEN** the output identifies the transport and endpoint while omitting environment values and URL query values

#### Scenario: Stop a redirected or timed out request
- **WHEN** a server redirects a request or does not respond within the configured limit
- **THEN** Augx fails safely and closes the pending request without exposing endpoint credentials or request contents

#### Scenario: Reject remote cleartext HTTP before a request
- **WHEN** an MCP endpoint uses HTTP with a non-loopback host
- **THEN** Augx rejects the endpoint before opening a network request or sending a JSON-RPC body

#### Scenario: Allow loopback cleartext HTTP
- **WHEN** an MCP endpoint uses HTTP with `localhost`, an IPv4 loopback address, or IPv6 loopback
- **THEN** Augx may send MCP requests over that local endpoint

### Requirement: Tool parameter header annotations are honored

The CLI MUST validate `x-mcp-header` annotations on HTTP tool schemas and send valid annotated argument values in their corresponding encoded `Mcp-Param-*` request headers.

#### Scenario: Send an annotated HTTP tool parameter
- **WHEN** a discovered tool marks a statically reachable primitive input property with a valid `x-mcp-header` name
- **THEN** Augx encodes that argument value according to Streamable HTTP rules and includes the matching `Mcp-Param-*` header

#### Scenario: Exclude an invalid annotated tool
- **WHEN** a tool schema places an annotation on an unsupported schema path or uses an invalid or duplicate header name
- **THEN** Augx excludes that tool from HTTP discovery and does not invoke it
