# Errors and resource boundaries

## Validate data where trust changes

Treat file contents, decoded JSON, environment variables, command-line values, network responses, and isolate messages as untrusted until checked. Validate type, range, length, required fields, and cross-field invariants before constructing domain objects. Keep the validation policy close to the boundary where it can produce useful diagnostics.

Decoders may return `dynamic`. Assign boundary values to `Object?`, check their runtime shape, and build a typed result only after validation. Do not use casts as validation or assume that successful JSON decoding means the document matches the application's schema.

```dart
final Object? decoded = jsonDecode(source);
if (decoded is! Map<String, dynamic>) {
  throw const FormatException('Expected a JSON object.');
}
```

## Use exceptions for exceptional failures

Use `ArgumentError` for invalid caller arguments and a documented exception type for expected operation failures. Avoid throwing strings or broad `Error` subclasses for ordinary invalid input. Do not catch every `Object`; catch the narrow failures the layer can handle. Use `rethrow` when the current layer cannot recover.

Give callers enough context to act without copying secrets or entire sensitive payloads into error text. Translate low-level errors only when the public API needs a stable domain-level contract, and preserve the original cause where the chosen API permits it.

## Scope file and network effects

Take paths, hosts, and request options from validated inputs or trusted configuration. Do not concatenate user-controlled values into shell commands, URLs, or file paths without an explicit encoding and containment policy. Bound input size and network time where the selected library supports it. Handle response status, content type, and decoding separately.

Keep synchronous file or CPU work away from latency-sensitive event loops when it can block them. Check whether `dart:io` is supported by the target before using it; browser and shared-library code may need a platform-specific boundary.

## Own resources and cleanup

Close files, sockets, HTTP clients, stream subscriptions, timers, and controllers at the layer that creates or owns them. Use `try`/`finally` when cleanup must happen on success, failure, or cancellation. Await asynchronous cleanup when later work depends on it. Do not hide cleanup failure if it changes the operation's outcome.

Make ownership visible in APIs. If a caller supplies a client or stream, document whether the function borrows it or closes it. Do not close a resource that the function did not create unless the contract transfers ownership.

## Review checklist

- Are values validated before they become trusted domain data?
- Does an error describe the failure without exposing credentials or private content?
- Are paths, hosts, and network response bodies bounded and checked?
- Is every owned resource closed on every exit path?
