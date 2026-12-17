# Errors and Null Propagation

Design error behavior together with the schema. GraphQL can return partial data and errors in the same response, so a client must not assume every non-error response is a complete success.

## Distinguish request errors and execution errors

Parsing, validation, operation selection, and input coercion errors happen before field execution. The GraphQL response error details explain why the request could not run. An error raised while resolving a field can produce partial data and an entry in errors, with a response path identifying the affected position. A response path uses response names, including aliases.

Do not depend on a particular HTTP status code or vendor-specific extensions key unless the chosen transport or server contract documents it. The core GraphQL specification does not define a universal application error-code catalog.

## Choose typed domain errors or top-level errors intentionally

Use a top-level GraphQL error for failures that prevent execution or represent unexpected resolver, infrastructure, or authorization failures. Consider a typed payload for expected domain outcomes such as an invalid state transition or an unavailable item, so callers can discover those outcomes through the schema.

Neither shape is mandatory for every business. Document which errors are expected data and which are exceptional. Avoid returning a successful-looking payload with no stable error indicator.

If the service uses a machine-readable code in errors.extensions, treat that code as an application contract, keep it stable, and avoid including internal stack traces, SQL, hostnames, tokens, or raw sensitive values.

## Set non-null only when failures can honor it

When a non-null field resolves to null or raises an execution error, GraphQL propagates null to its parent until it reaches a nullable position. Review that path when introducing non-null, especially through lists and nested objects. A field's storage constraint alone does not prove the GraphQL resolver can always return a value.

Use nullable fields for genuinely absent or conditionally visible values. Explain whether null means absent, hidden by policy, unavailable, or cleared. If several meanings matter to clients, model them explicitly rather than forcing callers to infer from an unrelated error.

## Give safe and useful diagnostics

Return stable, actionable client messages without secrets or implementation traces. Log a request or operation identifier, error category, relevant schema coordinate, and redacted context. Do not log bearer tokens, passwords, personal variables, uploaded contents, full query text, or raw resolver arguments by default. Apply access controls and retention limits to logs and traces.

## Review each error path

1. Identify whether failure occurs during parse, validation, operation selection, input coercion, or field execution.
2. Decide whether the outcome is expected domain data or an exceptional execution failure, then use the documented response shape.
3. Trace null propagation from the failing field to the nearest nullable parent and verify the client can handle the resulting partial data.
4. Check that messages, extensions, logs, and traces expose no secrets or private arguments.
5. Test both the response contract and the side effects that must not occur after failure.
