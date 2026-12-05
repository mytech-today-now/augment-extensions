# Runtime Boundaries, Security, and Performance

Static types make assumptions visible to the checker. They do not sanitize strings, authorize users, validate parsed data, freeze objects, or change the JavaScript engine's performance. Keep runtime policy explicit.

## Contents

- [Validate external values](#validate-external-values)
- [Keep static contracts honest](#keep-static-contracts-honest)
- [Serialize and report deliberately](#serialize-and-report-deliberately)
- [Measure the right performance](#measure-the-right-performance)

## Validate external values

Treat values from JSON, HTTP, files, environment variables, databases, storage, browser messages, plugins, and JavaScript callers as untrusted until runtime checks establish the needed shape and constraints. JSON.parse returns an unchecked value; assigning it to unknown is a useful way to require validation before use.

```ts
function parseSettings(input: unknown): { retries: number } {
  if (
    typeof input !== "object" ||
    input === null ||
    !("retries" in input) ||
    typeof input.retries !== "number" ||
    !Number.isInteger(input.retries) ||
    input.retries < 0 ||
    input.retries > 10
  ) {
    throw new TypeError("Invalid settings");
  }

  return { retries: input.retries };
}

function readSettings(json: string): { retries: number } {
  const input: unknown = JSON.parse(json);
  return parseSettings(input);
}
```

The check must match the real contract. Validate ranges, allowed values, ownership, and cross-field conditions when they matter. For complex schemas, a maintained runtime validation library can reduce duplication, but the module does not require a particular library.

A type predicate or assertion function is safe only when its implementation checks every condition it claims. satisfies, an interface annotation, a brand assertion, or a compile-time test cannot prove that an external value is valid.

## Keep static contracts honest

Use unknown at trust boundaries and prefer the narrowest useful type after validation. Avoid broad any, as SomeType, !, @ts-ignore, and catch-all index signatures that silence uncertainty. If an escape hatch is necessary for generated code or a known external invariant, isolate it, document the invariant, and test the boundary.

TypeScript does not prevent runtime callers written in JavaScript from passing invalid values. Validate exported functions that are security-sensitive when those callers are in scope. Types do not replace authorization checks, output encoding, parameterized queries, path containment, or resource limits.

Do not assume readonly prevents runtime mutation. It is a static restriction on a typed reference and is shallow by default. Do not assume a union prevents unexpected runtime properties. Check the actual object before using it as a security decision.

For authorization, derive the permission from trusted server-side identity and current policy. A client-supplied role string or a branded ID is not proof of authority. Keep secrets out of types, source maps, logs, and validation messages.

## Serialize and report deliberately

Define explicit wire or persistence objects instead of serializing rich domain objects by accident. JSON.stringify can omit object properties whose values are undefined or functions, serializes unsupported array entries differently, and throws for cycles and BigInt. Custom toJSON methods and getters can execute code.

Redact credentials and private data before logging. Return stable public error codes or sanitized messages at service boundaries; see [Error Handling](error-handling.md). Do not expose raw headers, tokens, connection strings, request bodies, or database errors because an internal type says they are strings.

## Measure the right performance

Type annotations are erased from emitted JavaScript in ordinary TypeScript compilation. Runtime cost comes from JavaScript operations, libraries, serialization, allocation, I/O, and the chosen transpilation or bundling pipeline. Measure the shipped program in its target runtime before adding caches or memoization.

Type complexity has a separate compile-time cost. Very large unions, recursive conditional types, deeply composed mapped types, and huge ambient declarations can slow editor and compiler work. Prefer simpler public declarations when they express the same guarantee. Use compiler diagnostics and project build times to locate actual bottlenecks.

Avoid framework-specific optimization advice in a language-wide module. For example, React memoization belongs with React guidance and should be driven by that project's rendering measurements.

## References

- [Everyday Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
- [Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)
- [Type Compatibility](https://www.typescriptlang.org/docs/handbook/type-compatibility.html)
- [Security Guidelines](../../../domain-rules/security/README.md)
