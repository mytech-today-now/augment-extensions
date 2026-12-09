# Collections and data modeling

## Choose collections by contract

Use a `List` for ordered values, a `Set` when uniqueness and membership are central, and a `Map` for key-to-value lookup. Select the key's equality and hash behavior intentionally. Avoid scanning a collection repeatedly when a map or set better expresses the lookup contract.

Use collection literals and typed collection declarations when they make intent clear. Prefer `isEmpty` or `isNotEmpty` to length checks for presence. Use lazy iterable transformations for pipelines that benefit from deferred work, and materialize with `toList()` or `toSet()` when you need a snapshot, repeated traversal, stable evaluation, or mutation.

## Make mutation visible

Use `final` for a local binding that should not be reassigned. Remember that `final List<T>` prevents rebinding, not mutation of the list. Choose and document whether a public API copies a collection, exposes a read-only view, or intentionally shares mutable state.

Use `List.unmodifiable`, `Set.unmodifiable`, or `Map.unmodifiable` when a returned collection must reject caller mutation. Copy first when later internal mutation must not be visible through the returned value. These wrappers are shallow; nested objects need their own ownership policy.

```dart
final source = <String>['alpha', 'beta'];
final snapshot = List<String>.unmodifiable(source);
```

## Define equality for the domain

Dart objects use identity equality unless the type defines otherwise. Implement value equality and a matching `hashCode` only when callers need value semantics, such as set membership or map keys. Every field relevant to equality must remain stable while the object is used as a key.

Do not use a mutable object as a hash key if changing it can change equality or its hash code. Prefer immutable identifiers or value objects for map keys and set members.

## Model invariants near the data

Use constructors or factories to establish valid state. Use an enum or sealed type for a finite set of domain states instead of sentinel strings or loosely coordinated booleans. Use a record for a short structural return value, not as a substitute for an entity with identity, methods, or long-lived API meaning.

## Iterate for clear behavior

Prefer `for-in` when each item has control flow, awaits, or a meaningful side effect. Use `map`, `where`, `expand`, `fold`, or `any` when the transformation or predicate is the point. Avoid `forEach` with a closure when a loop reads more clearly or needs `break` or `continue`.

## Review checklist

- Does the collection express ordering, uniqueness, or lookup needs?
- Is mutation shared, copied, or prohibited by an explicit contract?
- Are equality and hash behavior stable for keys and set elements?
- Does the data model make invalid states hard to construct?
