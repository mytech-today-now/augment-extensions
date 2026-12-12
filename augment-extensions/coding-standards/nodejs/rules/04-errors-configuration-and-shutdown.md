# 4. Errors, configuration, and shutdown

## Propagate useful errors

- Reject or throw `Error` objects with actionable context. Preserve a lower-level cause when supported by the consumer's runtime and useful for diagnosis.
- Use stable error codes or typed errors at public boundaries when callers need to branch on a failure. Do not make callers parse human-readable messages.
- Catch errors where the code can recover, add safe context, translate a contract, or complete cleanup. Avoid catch-and-ignore and catch-and-continue behavior that hides a failed invariant.
- Map internal errors to public responses or CLI output at a boundary. Do not expose stack traces, filesystem paths, secrets, raw tokens, database details, or arbitrary rejected values to untrusted callers.
- Log a failure once at the boundary that owns its reporting. Preserve the cause without duplicating noisy stack traces at every layer.

## Validate configuration once at startup

Environment values are strings and may be absent, malformed, or outside a valid range. Convert them at the boundary into a validated configuration object with explicit defaults and failures.

- Check required values, numeric ranges, enum membership, URL syntax, and cross-field constraints before starting servers or workers.
- Do not treat a missing or invalid production secret as a development default. Fail startup with a clear, non-secret diagnostic.
- Keep secrets out of source control, command-line arguments when process listings could expose them, logs, crash reports, and test snapshots. Redact values before formatting errors.
- Treat `.env` files as local development input. Confirm the project's environment-loading mechanism and precedence; never assume a file is loaded merely because it exists.
- Avoid mutating `process.env` throughout application logic. Parse once, pass the resulting configuration to the component that needs it, and keep tests independent.

## Shut down deliberately

For servers, workers, and long-running commands, define a shutdown sequence that stops accepting new work, signals owned work, drains within a bounded deadline, closes resources, and records whether cleanup completed.

- Make shutdown idempotent so multiple signals or failure paths do not close resources twice.
- Keep the shutdown deadline within the platform's termination window. Escalate or record incomplete cleanup when a dependency does not drain in time.
- Set `process.exitCode` after work has settled. Avoid calling `process.exit()` from ordinary code because it can truncate buffered output and bypass cleanup.
- Treat `uncaughtException` as a final diagnostic boundary, not as a way to resume normal operation. If process state may be corrupted, exit after bounded synchronous reporting and let an external supervisor restart it.
- Handle `unhandledRejection` only according to the application's explicit process policy. Prevent unobserved rejections at their creation site rather than relying on a global listener.
- Test shutdown with the actual owned resources and ensure signal handlers do not leak between tests.

```js
async function stopService(closeServer, flushLogs) {
  await closeServer();
  await flushLogs();
  process.exitCode = 0;
}
```

Production shutdown code also needs an owning signal handler, an idempotent guard, and a bounded deadline for each dependency.

## Review checklist

- Are errors actionable internally and sanitized externally?
- Are environment values parsed, validated, and redacted?
- Do startup failures avoid opening partial listeners or workers?
- Can shutdown be repeated safely and finish within a defined deadline?
- Does the code avoid process-wide recovery claims after an uncaught exception?
