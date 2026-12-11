# Spec Delta

## MODIFIED Requirements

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
