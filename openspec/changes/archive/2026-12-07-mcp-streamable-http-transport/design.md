# Design

## Context

The MCP integration currently centralizes stdio request framing, configuration persistence, and wrapper creation in the CLI utility layer. The project supports Node.js 16 and newer, while the current stable MCP Streamable HTTP revision is `2026-07-28`. That revision sends per-request metadata over POST and has no protocol session or GET stream. The previous `2025-11-25` Streamable HTTP revision uses initialization and optional session IDs.

## Goals / Non-Goals

**Goals:**

- Route existing discovery and execution APIs by the stored transport.
- Support current Streamable HTTP and the preceding Streamable HTTP handshake version.
- Keep HTTP requests bounded and diagnostics free of request data and credential material.
- Preserve stdio argv handling and existing atomic configuration behavior.

**Non-Goals:**

- Deprecated HTTP+SSE transport.
- OAuth, bearer tokens, or persistent HTTP credential storage. No safe HTTP credential contract exists in the repository.
- Long-lived subscriptions or interactive client-side MCP requests.

## Decisions

1. **Use Node core HTTP clients.** Implement requests with `http.request` and `https.request` so the CLI does not depend on global `fetch`, which is not available across the declared Node.js range. HTTPS keeps Node's normal certificate verification. Redirects are rejected rather than followed, preventing silent endpoint changes.

2. **Prefer protocol version `2026-07-28`.** Send one JSON-RPC POST per operation with `MCP-Protocol-Version`, `Mcp-Method`, required `Mcp-Name` values, and per-request `_meta`. Accept JSON and SSE response bodies and correlate the final response with the request ID. When a server's 400 response does not identify a recognized modern protocol error, or reports support for `2025-11-25`, establish the earlier Streamable HTTP session and use its negotiated version and optional session ID. Do not probe the deprecated HTTP+SSE endpoint.

3. **Keep transport logic isolated.** Add a dedicated Streamable HTTP client utility. The existing MCP integration module remains the public dispatch point and selects either the stdio process runner or the HTTP client. This keeps CLI, wrapper, and configuration callers on the existing public methods.

4. **Bound and validate responses.** Apply one 10-second operation limit across HTTP discovery, pagination, and execution, with a 64 KiB limit per response and a 100-page ceiling for `tools/list`. Parse SSE framing incrementally, ignore comments and notifications, and accept only a valid JSON-RPC response with the expected ID. Abort closes the active request. Do not retry a timed out tool call because the server may already have performed its action; only protocol-defined expired-session recovery is retried.

5. **Honor annotated parameter headers.** Inspect tool input schemas only through nested `properties` paths, reject invalid or duplicate `x-mcp-header` annotations from the HTTP tool list, and encode header values using the protocol's Base64 sentinel format when plain header values are unsafe. Fetch tool schemas before HTTP execution so calls can include required headers.

6. **Use a transport-specific config union.** Stdio requires a command and may keep literal args and environment values. HTTP requires an absolute HTTP or HTTPS URL and has no command, args, or environment fields. Reject URL user information, common credential-style query parameters, and fragments. Keep other query values in configuration for endpoint routing, but omit them from list output. JSON list output contains only safe, recognized fields.

7. **Keep wrappers transport-neutral.** Generated wrappers continue to call `augx mcp exec` with the exact server and tool arguments. The CLI configuration selects the transport at execution time.

## Risks / Trade-offs

- [Some remote servers require authentication] The CLI has no safe HTTP credential store or configuration contract, so authenticated endpoints are not supported and credentials must not be embedded in URLs.
- [Legacy session behavior can vary between server implementations] Exercise session initialization, 404 recovery, and best-effort DELETE against a local fixture; keep the current stateless protocol path independent.
- [SSE responses may contain large tool output] Stop at the established 64 KiB bound and return a sanitized limit error.
- [A timeout can occur after a server has started a side effect] Never retry a tool call on network, timeout, or malformed-response failures.

## Migration Plan

No stored stdio configuration migration is required. The `stdio` transport remains the default and keeps its command, argv, and environment behavior. New HTTP entries use a URL and transport without a process command. Reverting the code leaves those entries readable as JSON but unusable by the previous stdio-only CLI until they are removed or the new CLI is restored.
