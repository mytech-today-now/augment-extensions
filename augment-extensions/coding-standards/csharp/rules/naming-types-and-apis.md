# Naming, types and API design

## Make contracts visible

- Use PascalCase for public types, methods, properties and constants; camelCase
  for parameters and locals; prefix interfaces with I. Keep private-field style
  consistent with .editorconfig rather than renaming unrelated code.
- Use meaningful nouns for values and verbs for actions. Add Async to awaitable
  methods unless an established override or event contract determines the name.
- Declare intended accessibility. Keep implementation types internal or private,
  and expose the narrowest useful contract. Avoid public mutable fields.
- Prefer properties for inexpensive state access and methods for operations
  with substantial work, I/O, or surprising failure. Document ownership and
  whether returned collections are snapshots, live views, or mutable objects.

## Choose representation from semantics

A class normally models reference identity and shared lifetime. A struct models
a small value with meaningful copy behavior; its zero-initialized default is
always possible. Do not use a struct whose correctness relies on its constructor
always running. A readonly struct limits mutation through that value, not through
objects it references. Records offer generated value-oriented equality when
supported by the baseline. They do not recursively freeze mutable members.

Use a sealed class for an invariant that must hold for every constructed value
when a default struct would violate it. The complete example uses this pattern:

```csharp
public sealed class Quantity : IEquatable<Quantity>
{
    public int Value { get; }

    public Quantity(int value)
    {
        if (value < 1 || value > 1000)
            throw new ArgumentOutOfRangeException(nameof(value));
        Value = value;
    }

    public bool Equals(Quantity? other) => other is not null && Value == other.Value;
    public override bool Equals(object? obj) => obj is Quantity other && Equals(other);
    public override int GetHashCode() => Value;
}
```

The surrounding file imports System. Equality is based on one immutable value;
the hash uses that same value. Do not persist hash codes as stable identifiers.
If implementing operators, keep them consistent with Equals and null behavior.
Do not mutate fields used as dictionary keys while keys are stored.

## Keep abstractions proportional

- Use generic constraints to express required capabilities. Avoid object casts
  and runtime type switches when a small generic contract communicates intent.
- Prefer composition for reusable behavior. Add an interface for a real boundary
  or multiple implementations, not for every class by default.
- Separate required inputs from optional settings. Avoid positional sequences
  of indistinguishable booleans. Validate domain invariants at construction or
  the boundary that first has enough information.
- IReadOnlyList<T> prevents mutation through that interface; it does not promise
  the underlying collection is immutable. Copy when callers require a snapshot.
- Use enums for closed choices and validate incoming numeric enum values where
  they cross an untrusted boundary. Flags need their own valid-bit policy.

Before changing a public member, evaluate source, binary and behavioral
compatibility, including optional-argument defaults, overload selection,
serialization names, equality semantics and nullable annotations. Keep framework
DTO requirements conditional. Do not add inheritance, records or generated
serialization solely to shorten a small value type.
