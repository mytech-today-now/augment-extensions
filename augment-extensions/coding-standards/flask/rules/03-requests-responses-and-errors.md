# Requests, Responses, and Errors

Use this rule for form and JSON input, response contracts, status codes, and error conversion. See sources 10, 11, 13, and 20 in `sources.md`.

## Parse and Validate at the Boundary

- Identify the expected content type, required fields, size limits, allowed values, and behavior for malformed or missing input.
- Use Flask and Werkzeug request parsing supported by the locked versions. If the project already uses a schema or validation library, use its established patterns. Do not add a package solely to validate a small boundary without a project need.
- Distinguish absent, empty, malformed, and valid input. Avoid treating falsy values as missing when `0`, `False`, or an empty collection is allowed.
- Convert raw request data into a validated application value before passing it to domain or persistence code.
- Validation answers whether a value has an acceptable shape. It does not determine whether the current user may use that value or access the referenced resource.

## Preserve HTTP and JSON Contracts

- Return the project's documented status codes and media types. Use the existing response schema for successful and unsuccessful API responses.
- Use Flask's JSON response support or the application's configured JSON provider. Do not build JSON by interpolating strings.
- Use explicit response objects when headers, cookies, caching, redirects, streaming, or status codes are part of the contract.
- Do not silently change a route from HTML to JSON or alter an established error shape as part of an unrelated refactor.
- Treat client-provided identifiers as untrusted. Resolve them through authorized application logic rather than returning a record based only on successful parsing.

```python
from flask import abort, jsonify


def item_response(item_id, items):
    item = items.get(item_id)
    if item is None:
        abort(404)
    return jsonify({"item": item}), 200
```

The caller still needs its normal authentication and authorization checks. The example only shows lookup and response construction.

## Error Handling

- Handle expected client errors at the narrowest useful boundary and return a stable, non-sensitive message.
- Preserve the HTTP status and headers when handling `HTTPException`, including routing errors, redirects, and authentication challenges where applicable.
- Avoid a broad exception handler that turns server failures into a 2xx response. Let unexpected failures reach the project's error reporting path.
- Keep internal exception details in protected server logs. Return a correlation identifier only when the application has a reliable mechanism for resolving it.
- Do not log full request bodies, authentication tokens, session values, passwords, or uploaded content by default.
- Use the existing JSON provider and error schema consistently across routes. Test handlers for errors raised during dispatch, not only for direct function calls.

## Change Checklist

- Check method, content type, input size, and validation rules.
- Check authentication and resource authorization independently of validation.
- Assert response status, content type, headers, and body in tests.
- Confirm errors do not leak secrets, stack traces, or sensitive request data.
