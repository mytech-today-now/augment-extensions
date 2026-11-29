# Nullability and input contracts

## Treat diagnostics as design feedback

Nullable reference types require C# 8 or later. They provide compile-time
annotations and flow analysis, not runtime rejection of null. Existing binaries,
reflection, deserializers and unchecked callers can still supply invalid data.
Enable or migrate nullable analysis according to the project's established
baseline; fix one boundary at a time rather than adding blanket suppressions.

- Use `string?` when absence is valid, and check it before dereferencing.
- Reject invalid required arguments at public or untrusted boundaries with
  meaningful parameter names. Choose exception types consistently.
- Do not use `!` merely to clear a warning. Refactor flow, validate the invariant,
  or use the correct nullable contract. A suppression needs a local justification.
- Avoid returning null for an ordinary empty collection. Distinguish empty,
  absent and failed results where the domain needs those separate meanings.
- Use flow attributes such as NotNullWhen only when the implementation fulfills
  their promise and the target provides the attribute. They are not runtime guards.

## Parse expected bad input without exceptions

For a bounded protocol integer, define the grammar and culture explicitly. The
example accepts decimal digits from 1 to 1000 and intentionally rejects signs,
whitespace, overflow, trailing characters and empty input:

```csharp
public static bool TryParse(string? text, out Quantity? quantity)
{
    quantity = null;
    if (text is null || text.Length == 0 || text.Length > 4)
        return false;
    foreach (char character in text)
        if (character < '0' || character > '9') return false;
    if (!int.TryParse(text, NumberStyles.None, CultureInfo.InvariantCulture,
        out int value) || value < 1 || value > 1000)
        return false;
    quantity = new Quantity(value);
    return true;
}
```

This excerpt belongs to the Quantity class and imports System.Globalization.
It is a protocol choice, not a rule that all user-facing numeric text must reject
localized signs or whitespace. Adapt limits to the actual domain. Bound input
before allocating large buffers or parsing attacker-controlled documents.

## Preserve invariants across boundaries

1. State whether a Try method leaves an output null/default on failure.
2. Validate shape, ranges and relationships after deserialization. Non-nullable
   properties do not independently prove a valid object graph.
3. Normalize only when the contract permits it. Trimming identifiers, changing
   case or replacing punctuation can change identity or security decisions.
4. Return useful diagnostics that identify the violated rule without exposing
   secrets or raw attacker-controlled records in logs.
5. Test null, empty, lower/upper bounds, overflow and partial input separately.
   Keep invalid input distinguishable from I/O failure and cancellation.

Avoid null sentinels that hide incomplete initialization. If a value is optional,
represent that explicitly and decide how callers must branch. If it is required,
finish validation before exposing the object to another thread or callback.

Reference: [nullable reference types](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/null-safety/nullable-reference-types).
