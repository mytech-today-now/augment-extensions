# Errors, Responses, and Serialization

Make success and failure responses deliberate parts of the transport contract. Let Nest handle ordinary framework exceptions unless the application has a documented response schema that requires a custom mapping.

## Keep expected failures distinguishable

Use built-in Nest exceptions for common HTTP outcomes or map application error types at a transport boundary. Keep provider logic independent of HTTP response formatting when it is reused by queues, jobs, or other transports. Do not return a success-shaped object with an error field when the route contract says the operation failed.

Exception filters see uncaught failures in the Nest handler chain. A filter does not run for a value returned by the handler, and it does not repair an unawaited promise or a failure from work that has escaped the request. Avoid broad catch-all filters that turn unknown errors into success or expose exception messages.

Keep client-safe messages separate from diagnostic causes and stack traces. Return stable machine-readable codes only when clients need to branch on them. Log unexpected failures once at the boundary that has enough context. Do not log credentials, access tokens, raw secrets, or sensitive request bodies.

## Stabilize response shapes

Document status codes, headers, body shape, and pagination or empty-result behavior. Use response DTOs or explicit mapping when only part of a domain object belongs in the API. Do not depend on accidental serialization of ORM entities, class instances, or internal properties.

Nest's class serializer depends on the returned object's class and the configured serializer options. A plain object does not automatically inherit exclusions from some other class. Test the serialized response itself, especially for password hashes, internal identifiers, provider metadata, and fields added later. Use schema-based output validation or serialization only when the selected Nest and schema packages support it.

## Make transformations narrow

Interceptors can wrap handler execution and map returned values. Apply a response envelope only when it is an established API contract. Mapping can conflict with handlers that take over the raw response lifecycle. Do not hide handler errors, change status semantics, or transform streams and files as though they were ordinary JSON.

Use interceptors for cross-cutting timing, tracing, or an intentional response mapping. Keep field-level output projection in a response model or serializer. Keep business error translation in a deliberate boundary where the source error and transport are known.

## Cover observable contracts

Test representative success and failure status codes, response DTO fields, validation error shape, and non-leakage of internal values. For custom filters and interceptors, test the behavior through the selected adapter or Nest testing application instead of testing only a helper function. Verify that the same provider can still be used by non-HTTP execution when that is part of its design.
