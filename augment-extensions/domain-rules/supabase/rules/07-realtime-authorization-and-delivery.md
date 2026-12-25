# Realtime Authorization and Delivery

## Distinguish Realtime Modes

Supabase Realtime provides Broadcast, Presence, and Postgres Changes. Their setup, authorization, persistence, fan-out, and limits differ. Choose a mode from the product behavior and measured workload rather than treating WebSocket access as a single feature [18][19][20].

For Broadcast and Presence, Realtime Authorization uses RLS policies on realtime.messages. Private-channel behavior also depends on the project setting that allows public access and on the client's private-channel configuration [18]. Review authorization for publishing, receiving, and tracking presence separately.

Postgres Changes streams selected table changes and applies authorization to subscribers. Publication configuration, table RLS, event filters, payload restrictions, and subscriber count affect delivery. Supabase documents authorization and throughput limits that vary by workload and plan [19][20].

## Protect Channel and Payload Boundaries

- Make tenant or room identity part of the channel authorization rule where appropriate.
- Do not send secrets, full user records, or data a client cannot already read through a documented access path.
- Require explicit authorization for subscriptions and for client-originated broadcasts.
- Check reconnect, token refresh, channel join, unsubscribe, and revocation behavior.
- Prefer the currently documented Broadcast approach for high-fan-out change delivery when its semantics fit, then validate with project-scale tests [19].

Do not create objects in the provider-managed realtime schema or change its ownership. Supabase locks down that schema because the service owns its internal behavior [18].

## Check Limits and Failure Behavior

Rate, message, payload, retention, and connection limits are service and plan dependent and can change. Check current limits and project settings rather than copying a fixed number into an application contract [20]. Increased policy complexity can also affect authorization latency and join rates [18].

Test events larger than expected, denied subscriptions, high reconnect rates, permission changes, duplicate delivery, and client handling of backpressure. Treat Realtime delivery as an asynchronous event path, not as a replacement for durable database state or an exactly-once processing guarantee.

```text
Client request -> channel authorization -> permitted publish, receive, or presence action
Database write -> configured change delivery -> subscriber authorization and payload
```

Use the relevant Storage and Data API rules too when one application workflow spans multiple services. A policy in one service does not grant access in another.
