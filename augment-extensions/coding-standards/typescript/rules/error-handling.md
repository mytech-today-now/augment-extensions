# Errors and Asynchronous Control Flow

TypeScript describes successful values and the shapes of functions. It does not declare the rejection type of a promise, stop arbitrary JavaScript values from being thrown, or guarantee that an operation cannot fail at runtime.

## Contents

- [Caught values](#caught-values)
- [Expected failures and result unions](#expected-failures-and-result-unions)
- [Promise boundaries](#promise-boundaries)
- [Error classes and public boundaries](#error-classes-and-public-boundaries)

## Caught values

With strict settings, a catch variable is `unknown`. Keep it unknown until a runtime check establishes what it is. JavaScript permits throwing strings, objects, `null`, and other values, not only `Error` instances.

```ts
function errorMessage(reason: unknown): string {
  if (reason instanceof Error) return reason.message;
  if (typeof reason === "string") return reason;
  return "Operation failed";
}

try {
  await saveRecord();
} catch (reason: unknown) {
  logger.error({ message: errorMessage(reason) });
  throw reason;
}
```

`instanceof Error` is useful in a single realm but may not recognize errors from another realm or a custom transport. If the boundary needs structured data, validate the expected fields and avoid asserting that an arbitrary object is an `Error`.

Catch an error only when the code can add useful context, recover, translate it, perform required cleanup, or report it at the correct boundary. Avoid catching only to log and rethrow at every layer. Do not return success-shaped defaults after an unhandled failure.

## Expected failures and result unions

Use thrown exceptions for unexpected failures or when the surrounding API already uses exceptions. Use a discriminated result when callers are expected to branch on a domain outcome as part of ordinary control flow.

```ts
type SaveResult =
  | { ok: true; id: string }
  | { ok: false; reason: "conflict" | "invalid" };

function requireSaved(result: SaveResult): string {
  if (!result.ok) throw new Error(`Save failed: ${result.reason}`);
  return result.id;
}
```

A `Result` type does not catch exceptions by itself. Document which failures are represented in the union and which can still reject or throw. Do not introduce a result library or effect system just to wrap a small function.

## Promise boundaries

An `async` function always returns a promise. Its return type describes the fulfillment value, not a typed rejection channel. A rejected promise can contain any JavaScript value.

Handle or deliberately propagate each rejection. A `void` expression such as `void sendTelemetry()` does not handle a rejection; use it only when the call cannot reject or a rejection handler is attached.

```ts
async function loadUser(id: string): Promise<User> {
  const response = await fetchUser(id);
  return parseUser(response); // parsing may throw and reject this promise
}

async function refreshSafely(id: string): Promise<void> {
  try {
    await refreshUser(id);
  } catch (reason: unknown) {
    reportFailure(errorMessage(reason));
  }
}
```

Use `Promise.all` when every result is required and any rejection should fail the operation. Use `Promise.allSettled` when each outcome must be inspected independently. Neither operation validates the data returned by the promises.

`return await` is usually unnecessary in a simple forwarding function. It is useful when a local `try`/`catch` or `finally` must surround settlement of the returned promise. Keep cancellation, timeouts, and cleanup behavior explicit; a type annotation does not supply them.

See [Testing](testing.md) for rejected-promise tests and [Security and Performance](security-performance.md) for safe reporting.

## Error classes and public boundaries

Use a custom error class when callers need stable error identity, structured fields, or a documented recovery distinction. Preserve the original error as a cause when supported by the project's target and runtime.

```ts
class ConfigurationError extends Error {
  constructor(message: string, options?: ErrorOptions) {
    super(message, options);
    this.name = "ConfigurationError";
  }
}
```

`ErrorOptions` and `cause` require compatible library declarations and runtime support. If the project targets an older runtime, inspect its TypeScript `lib` and provide a deliberate compatibility strategy. Avoid using error-message text as a machine-readable discriminator.

At an API, command, UI, worker, or process boundary, translate internal errors into the boundary's documented response. Do not expose credentials, access tokens, raw request bodies, filesystem paths, or private implementation details in logs and error messages. Log once at the layer with useful context, and preserve enough sanitized information to diagnose the failure.

## References

- [More on Functions](https://www.typescriptlang.org/docs/handbook/2/functions.html)
- [Everyday Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
- [TypeScript 4.4 release notes](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-4.html)
