# Reliability and security at language boundaries

## Make machine data deterministic

- Use explicit formats and InvariantCulture for machine protocols and persisted
  numeric text when their contract requires it. Use the user's culture for human
  presentation. Never silently reinterpret a persisted decimal using a new culture.
- Use StringComparison.Ordinal/OrdinalIgnoreCase for identifier comparisons when
  those match the specification. Avoid culture-sensitive casing for access checks.
- Represent instants and offsets deliberately, often with DateTimeOffset. A local
  wall time can be ambiguous at daylight-saving transitions. Preserve a zone ID
  separately when future local scheduling requires the zone's rules.
- Inject a clock or use the repository's time abstraction for deterministic
  tests. Measure elapsed durations with an appropriate monotonic timer.

```csharp
bool sameKey = string.Equals(leftKey, rightKey, StringComparison.Ordinal);
string timestamp = instant.ToString("O", CultureInfo.InvariantCulture);
```

The illustrative fragment assumes string keys and a DateTimeOffset instant.
An ordinal comparison is not a universal filesystem comparison policy: path
semantics vary across platforms, volumes and APIs.

## Validate untrusted inputs before powerful operations

1. Bound lengths, counts and nesting before allocating or recursively processing.
   Set timeouts/cancellation for operations that may block or be abused.
2. Treat deserialized objects as unvalidated data. Use an explicit supported
   schema and type set; do not enable attacker-selected runtime types. Avoid
   unsafe legacy deserialization such as BinaryFormatter.
3. Use parameterized database commands or the existing safe query API. Keep
   identifiers allowlisted where parameterization cannot represent them.
4. Use structured process arguments and a fixed executable boundary. Do not
   concatenate untrusted text into shell commands. Validate archive paths and
   canonical containment before file writes, including symlink/reparse behavior.
5. Use established cryptographic APIs and secret storage. Do not write custom
   encryption, embed keys in examples, or compare secrets with ordinary string
   equality when a constant-time comparison is required by the threat model.

## Keep diagnostics useful and bounded

Log an operation ID and safe failure category. Redact tokens, credentials,
connection strings and sensitive payloads. Structured logging helps separate
fields but does not automatically redact values. Avoid recording raw external
input or exception messages without reviewing disclosure and log-injection risks.
Fail truthfully when persistence fails; never log success before the durable
operation actually succeeds.

Review dependency updates through the repository's restore and vulnerability
workflow. Pin or lock according to established policy and distinguish a clean
local audit from proof of production safety. Avoid new packages when the
configured platform already supplies the necessary operation.

Security guidance is conditional on the application boundary. An in-memory
teaching example does not establish database, network, sandbox, cloud or
production behavior. Add integration checks only for components actually used.
