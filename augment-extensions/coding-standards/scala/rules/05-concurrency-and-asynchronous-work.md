# Give asynchronous work an explicit owner

Use the concurrency model already chosen by the project. When using `scala.concurrent.Future`, keep task creation, execution context, failure handling, and blocking boundaries visible. A `Future` is a standard-library abstraction, not a substitute for an application-specific cancellation, resource, or structured-concurrency policy.

## Compose instead of blocking

Compose dependent asynchronous operations with `map`, `flatMap`, `recover`, or a `for` comprehension. Avoid `Await.result` in request handling, actor-like work, or library methods. Blocking can starve a shared executor or deadlock a system; if a boundary genuinely must wait, isolate and bound that wait at an outer application edge.

`Future` computations start when constructed. Creating a future does not defer work until someone asks for its value, and a standard `Future` does not provide cancellation. Do not start duplicate work on each accessor call or describe a future as a lazy task.

## Make execution-context ownership deliberate

The execution context schedules callbacks and future bodies. Accept it from the application or component that owns scheduling policy rather than creating a pool per request or hiding a global executor deep inside reusable library code. Use the project's configured execution context when it has one.

The shared global execution context can be appropriate for short, non-blocking computations. Long or blocking operations need a bounded executor selected by the application. The `blocking` marker can inform some execution contexts, but support is implementation-dependent and it does not make an unbounded blocking design safe.

Scala 2 commonly supplies an execution context as an implicit parameter or import. Scala 3 can use `using` parameters and `given` instances. Follow the compiler line and existing project convention; see the version guide for syntax distinctions.

## Protect shared state

Do not mutate a shared value from multiple callbacks without a synchronization strategy. Prefer immutable messages and values. If an operation needs shared mutable state, make ownership, synchronization, visibility, and shutdown behavior explicit and test the race-sensitive contract with controlled coordination.

Avoid creating threads, executors, or schedulers without defining who shuts them down. Do not swallow failures in callbacks. At the boundary that owns a future, convert failed computations into the application's documented error or reporting path.

## Test asynchronous behavior deterministically

Use promises, controlled executors, and explicit completion signals where the project test stack allows. Assert results and failure behavior without depending on wall-clock sleeps or callback ordering that the API does not guarantee. Ensure tests clean up any executor they create.

```scala
import scala.concurrent.{ExecutionContext, Future}

def loadLabel(id: Long)(implicit ec: ExecutionContext): Future[String] =
  fetchRecord(id).map(_.label)
```

Keep the execution context supplied by the owner of scheduling policy. The example composes a future and does not block; use `using` and `given` instead of `implicit` when that is the established Scala 3 project convention.

Before shipping asynchronous work, check that:

- The component that creates an executor also owns its shutdown.
- Blocking work cannot starve a shared callback pool.
- Failure and cancellation reach an intentional owner and reporting path.
- Tests control completion instead of relying on sleeps.

## References

See [Futures and Promises](../sources.md#standard-library-and-asynchronous-work) for execution contexts, composition, blocking, callback behavior, and Scala 2 and Scala 3 examples.
