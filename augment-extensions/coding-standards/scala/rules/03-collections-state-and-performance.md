# Choose collections and state by contract

Prefer immutable values at API and concurrency boundaries. Use mutation when it makes a measured operation simpler or more efficient, and keep the mutable object owned by one scope. This makes state changes visible and reduces accidental aliasing between callers.

## Start with immutable collections

Use the immutable collections available from the default Scala imports for values that are shared, returned, or retained by domain objects. Choose a concrete collection based on the access pattern and documented complexity, not because one type is familiar. For example, a `List` favors head and tail traversal, while an indexed sequence is a better fit for frequent indexed access.

Make mutability explicit with `scala.collection.mutable`. Keep a mutable builder or buffer local to the operation, then return an immutable result. Do not return a mutable collection through a read-only supertype and imply that another owner cannot change it.

In Scala 2.13, `scala.Seq` is an alias for immutable `Seq`, while `scala.collection.Seq` can represent either mutable or immutable sequences. State the intended input contract in public signatures. If a method must retain a stable snapshot of a caller-provided mutable value, copy it at the boundary.

## Use lazy evaluation deliberately

An iterator is one-pass and is consumed by operations that traverse it. A view or lazy stream postpones work, but can repeat work or retain references longer than expected. Use lazy collections for a clear demand-driven or unbounded sequence use case, and bound consumption explicitly. Avoid creating a lazy pipeline for a small operation when eager code is simpler.

Scala 2.13 replaced the deprecated `Stream` collection with `LazyList`; collection migrations can also change inferred or declared sequence types. Read the target compiler's library documentation before copying older examples.

## Keep mutation local and atomic where needed

Use a `val` for a stable reference. A `val` does not make the referenced object immutable, so document and contain mutable state. Do not mutate a collection while iterating it unless the collection's contract explicitly supports that operation. For compound updates shared among threads, use the project's established synchronization or concurrency abstraction rather than assuming a mutable collection is safe.

## Measure before optimizing

Start with a clear transformation and the appropriate collection. Profile representative workloads before replacing immutable logic, adding a specialized data structure, or introducing parallel operations. Record input size and allocation or latency evidence. Performance behavior may change with collection implementation, compiler, JDK, and platform.

When reviewing a collection boundary:

- Name whether callers may mutate the input or returned value.
- Choose the collection for the dominant lookup, traversal, or update operation.
- Copy caller-owned mutable data when the method must retain a stable snapshot.
- Measure representative inputs before adding caching, parallelism, or specialized storage.

## Example: local mutation with an immutable result

```scala
def normalizeNames(values: Iterable[String]): Vector[String] = {
  val result = Vector.newBuilder[String]
  values.foreach { value =>
    val normalized = value.trim
    if (normalized.nonEmpty) result += normalized
  }
  result.result()
}
```

The builder is local to one call; callers receive an immutable `Vector`. If a consumer needs a different order, collection type, or normalization rule, express that contract explicitly instead of broadening this helper silently.

## References

See [Scala collections](../sources.md#standard-library-and-asynchronous-work) and [Scala 2.13 collection migration](../sources.md#standard-library-and-asynchronous-work).
