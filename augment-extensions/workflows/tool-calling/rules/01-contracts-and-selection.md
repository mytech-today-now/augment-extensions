# Tool Contracts and Selection

Define every callable capability as a small, versioned contract. The contract describes what trusted application code can do; a model-produced selection is only a request to consider that capability.

## Design a narrow contract

For each tool, document:

- A stable, unambiguous name and a short description that says when to use it and what it will not do.
- An input schema with required fields, types, allowed values, formats, bounds, and unexpected-field behavior.
- A result shape that distinguishes data from status and does not imply a side effect succeeded before it is observed.
- A failure contract with stable categories and safe, bounded messages.
- Side effects, identity requirements, permissions, resource limits, idempotency behavior, and verification needs.
- An owner and schema version or another trusted way to determine which definition was active for a call.

Keep a tool aligned to one application capability. Prefer `lookup_invoice` with a constrained identifier over `run_sql`, `run_command`, or a generic request tool that lets the model choose an interpreter, destination, or privileged operation. Do not expose internal objects, broad credentials, or parameters the caller does not need.

```json
{
  "name": "lookup_record",
  "input": {
    "type": "object",
    "properties": { "record_id": { "type": "string" } },
    "required": ["record_id"],
    "additionalProperties": false
  }
}
```

The description should reduce selection mistakes, but it is not an enforcement mechanism. Enforce the contract in application code even when the model was given the same schema. Reject unexpected properties unless the contract deliberately defines them. Avoid ambiguous overloads and implicit defaults for security-relevant fields.

## Select from a trusted registry

Resolve the proposed tool name by exact match against an application-controlled registry. Do not let the model create a tool, change its handler, select a permission set, or upgrade a schema version.

- If the name is missing, unknown, ambiguous, disabled, or unavailable, return a typed failure without guessing a substitute.
- If the proposal refers to a stale schema version, either reject it and request a fresh proposal from the current trusted definition, or use an explicit compatibility adapter that validates the old and current contracts. Do not silently reinterpret arguments.
- Bind the resolved handler and schema version in trusted code. Keep provider-specific call identifiers as correlation data, not as authority.
- If an adapter cannot map a provider response to the internal contract without loss or ambiguity, reject it before dispatch.

## Keep provider adapters explicit

Provider APIs may differ in naming, schema dialects, call identifiers, parallel-call behavior, and result envelopes. Isolate those differences in adapters. Convert the provider response to an internal proposal, validate it again, and consult the current official documentation for the provider and version actually deployed. Do not generalize a provider's current limit or behavior to all models.

## Review questions

- Can the name and description be mistaken for a broader capability?
- Is every field necessary, typed, bounded, and interpreted consistently?
- Are output and failure shapes safe for both the application and the model consuming them?
- Can trusted code identify the exact definition and handler selected?
- Does an unknown or stale call fail closed with a recoverable message?
