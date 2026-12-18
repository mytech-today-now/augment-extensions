# HTTP, Subscriptions, and Transports

The GraphQL core specification defines the language, type system, validation, execution, and response model. It does not define a universal network transport. Keep protocol requirements separate from server, client, and deployment choices.

## Follow the chosen HTTP contract

If the service is exposed over HTTP, select and document the GraphQL over HTTP specification edition and server behavior. The September 2026 edition is a separate specification and may change status or wording. Use current primary documentation when implementing content negotiation, request encoding, response media types, HTTP methods, status codes, caching, or error handling.

If GET is supported, allow it only for query operations under the chosen HTTP specification. Mutations change state and must not be sent using GET. Decide how authentication cookies, cross-origin requests, CSRF defenses, caches, request size, and persisted operations interact.

Do not copy a framework's default HTTP behavior into a framework-neutral rule. Test the actual server adapter and client contract.

## Treat subscriptions as long-lived authorized work

Subscription operations are part of GraphQL, but their transport and event delivery architecture are not prescribed by the core specification. A subscription operation has one root field. Select a WebSocket, server-sent events, or other supported protocol only when the application needs long-lived updates and can operate its connection lifecycle.

For each subscription, define authentication at connection and operation setup, authorization for every emitted event, event filtering by tenant, expiration and revalidation behavior, backpressure, queue limits, cancellation, cleanup, reconnect behavior, and delivery guarantees. Do not assume an authorization decision remains valid for an unlimited connection.

WebSocket and server-sent event protocols for GraphQL are separate community specifications or implementation choices. Follow the selected protocol version and its official implementation guidance. Live queries are a distinct extension and should not be described as core subscriptions.

## Keep optional transport features explicit

File uploads, batching, incremental delivery, multipart responses, WebSocket subprotocols, and live queries have separate compatibility and security contracts. Enable them only when the chosen server and clients support them. Put size, authorization, buffering, timeout, and failure limits around those features.

## Review a transport change

- Name the transport specification or documented server contract and the exact supported edition.
- Define how identity, authorization, request limits, errors, retries, and cancellation cross the transport boundary.
- For subscriptions, document connection setup, per-event authorization, backpressure, expiration, cleanup, and reconnect behavior.
- Test the actual adapter and client interaction, including malformed requests, disconnects, and partial failures.
- Keep core GraphQL response semantics separate from HTTP status, media type, WebSocket messages, and other transport behavior.
