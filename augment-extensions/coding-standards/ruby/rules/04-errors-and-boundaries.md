# Errors and boundaries

## Validate before committing side effects

Treat command-line input, environment variables, files, network responses, serialized data, and plugin input as untrusted until checked. Convert external values into the application's expected shape at the boundary. Validate required keys, types, ranges, and allowed values before updating persistent state or starting a process.

Keep parsing separate from domain validation. A syntactically valid JSON value may still have the wrong shape or meaning. Use JSON.parse for untrusted JSON, then check that the result is the expected Hash, Array, String, or numeric value. Do not assume symbols, classes, or nested fields exist because a parser returned an object.

Raise a clear, domain-specific error when a caller violates an invariant. Use ArgumentError for invalid method arguments when it fits the public contract. Prefer an explicit result object or documented false/nil return only when the caller can handle that outcome without losing the reason.

## Raise narrowly and rescue at the right boundary

Exceptions are appropriate for failures that prevent the current operation from completing. Let unexpected exceptions retain their backtrace. Rescue the narrow error classes that can be recovered from, and place the rescue near the boundary that can choose a meaningful fallback or user-facing message.

Avoid rescuing Exception or rescuing StandardError around a large method just to continue. That hides programming errors and can turn partial writes into apparent success. If broad translation is required at a command or request boundary, log safe context, preserve the original exception as the cause, and return an explicit failure.

```ruby
begin
  write_record(record)
rescue IOError => error
  raise StorageError, "record could not be saved", cause: error
end
```

Do not include credentials, full request bodies, tokens, or private file contents in exception messages. Prefer an operation name, safe identifier, and error category.

## Make cleanup unconditional

Use ensure for cleanup that must run whether the operation returns or raises. Prefer block APIs when they make ownership simpler. Keep cleanup idempotent where possible, and do not overwrite the primary exception with a secondary cleanup failure without a deliberate policy.

Avoid using ensure to disguise failure or return a success value that replaces an exception. Keep the main outcome visible:

```ruby
lock.acquire
begin
  update_state
ensure
  lock.release
end
```

Use the synchronization API's scoped method when available, such as Mutex#synchronize, instead of manually pairing acquire and release.

## Translate at stable boundaries

Translate low-level errors when the next layer needs a stable domain meaning. Preserve the original cause for diagnosis. Do not expose implementation-specific exception text as a public API promise. Do not repeatedly catch and rethrow the same exception without adding context or changing the recovery decision.

For command-line tools, report a concise actionable message to stderr and use a meaningful exit status. For libraries, raise documented errors and leave presentation to the caller. For services, map internal failures to the project's public error contract without leaking stack traces or secrets.

## Test failure behavior

Test both successful outcomes and failure boundaries: invalid input, missing files, rejected dependencies, process failure, timeouts, cancellation, and cleanup after exceptions where applicable. Assert the observable contract, including whether state changed, which error is raised, and whether resources were released.

## Review checklist

- Are external values validated before state changes or execution?
- Is the rescued error class narrow enough for the recovery?
- Does cleanup run after exceptions and cancellation?
- Is the original cause available without exposing sensitive data?
- Does each caller receive an actionable failure signal?
