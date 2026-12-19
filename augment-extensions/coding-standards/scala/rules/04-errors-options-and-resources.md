# Make absence, failure, and resource ownership explicit

Choose an error representation that matches what a caller can do. Use `Option[A]` when the only relevant fact is that a value may be absent. Use `Either[E, A]` or a project-selected validation type when callers need a typed reason. Reserve exceptions for exceptional conditions and boundaries where the surrounding API is exception-based.

## Validate at trust boundaries

Parse external strings, files, database rows, and protocol values into domain types at the boundary. Return an error that identifies the invalid input category without exposing secrets. Do not use an unchecked `.get`, `.head`, `asInstanceOf`, or broad catch to turn uncertain data into a trusted value.

```scala
sealed trait PortError
object PortError {
  final case class NotANumber(value: String) extends PortError
  final case class OutsideRange(value: Int) extends PortError
}

def parsePort(raw: String): Either[PortError, Int] =
  raw.toIntOption match {
    case None => Left(PortError.NotANumber(raw))
    case Some(value) if value < 1 || value > 65535 =>
      Left(PortError.OutsideRange(value))
    case Some(value) => Right(value)
  }
```

`toIntOption` is available on supported Scala 2.13 and Scala 3 standard libraries. If a project targets an older compiler line, use its supported parsing API and keep the same explicit result contract.

## Keep error boundaries intentional

Translate exceptions from a Java API or an IO boundary into the error model the caller expects. Preserve the cause and safe diagnostic context when wrapping an exception. Catch only the exception types the code can handle. Do not silently convert programming defects, cancellation, or fatal errors into a normal absence value.

Avoid nested `Option[Either[...]]` or boolean-plus-null return contracts when one algebraic type can represent the result. Prefer pattern matching or combinators that keep the success and failure branches visible. At process or HTTP boundaries, map internal errors to public responses without exposing stack traces, credentials, or personal data.

## Own resources at the scope that opens them

Close files, streams, sockets, database sessions, and other closeable resources on success and failure. Use the project's established resource helper if one is available and compatible with its compiler line. Otherwise use `try`/`finally` so cleanup is guaranteed. Do not return a resource past the scope that owns its cleanup unless ownership is explicitly transferred.

## Handle nullability at interop edges

Scala APIs should represent optional values with `Option`, not undocumented `null`. Java APIs may still return null or accept null. Convert at the boundary, document nullability, and avoid passing nullable values deeper into Scala domain logic. Scala 3 explicit-null support is an opt-in language mode; do not assume it is enabled unless the project configuration says so.

For each boundary, review these points:

- Distinguish an absent value from an invalid value and from an operational failure.
- Preserve safe causes and context when translating an exception.
- Close every acquired resource on both success and failure.
- Convert nullable Java results once, before entering domain logic.

## References

See the versioned [`Option` and `Either` APIs](../sources.md#standard-library-and-asynchronous-work), the Scala style guide in [sources.md](../sources.md#scala-language-and-releases), and the consuming project's Java API contracts.
