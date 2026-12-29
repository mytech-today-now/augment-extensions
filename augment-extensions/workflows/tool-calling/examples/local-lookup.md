# Local Lookup with Allow and Deny Outcomes

**Illustrative fixture only.** The names, identifiers, policy, result, and event values below are fictional. The fixture is an in-memory map. No provider, network, file, database, or external effect is used.

## Contract

The registry defines one read-only tool:

```json
{
  "name": "lookup_demo_item",
  "description": "Read one item from the in-memory demo catalog by its item ID.",
  "input": {
    "type": "object",
    "properties": {
      "item_id": { "type": "string", "enum": ["demo-17", "demo-22"] }
    },
    "required": ["item_id"],
    "additionalProperties": false
  },
  "result": {
    "ok": "boolean",
    "item": { "item_id": "string", "label": "string" },
    "error": { "code": "string", "message": "string", "retryable": "boolean" }
  }
}
```

The registered handler reads only this synthetic map:

```json
{
  "demo-17": { "item_id": "demo-17", "label": "Blue notebook" },
  "demo-22": { "item_id": "demo-22", "label": "Green pencil" }
}
```

For this illustration, trusted fixture policy grants `subject_demo_01` access to `lookup_demo_item` and `demo-17` only. The model cannot set or change this policy.

## Permitted proposal

The model proposes:

```json
{
  "name": "lookup_demo_item",
  "arguments": { "item_id": "demo-17" }
}
```

Trusted application code performs these checks before calling the handler:

1. Resolve the exact registered name and schema version.
2. Parse the complete argument object and validate required, allowed, and unexpected fields.
3. Resolve the authenticated fixture subject from trusted context and check tool plus item permission.
4. Enforce the fixture's read-only call and result-size policy.
5. Dispatch the in-memory lookup and normalize the result.

Observed fixture outcome:

```json
{
  "ok": true,
  "item": { "item_id": "demo-17", "label": "Blue notebook" }
}
```

An independent fixture assertion reads the same map and confirms that the lookup did not mutate it. The demonstration may therefore label its local fixture outcome `verified`. A real application's evidence would need to match the state it claims to have verified.

## Valid proposal denied by trusted policy

The model proposes the same tool with `item_id` set to `demo-22`. The schema is valid, but the trusted fixture policy does not allow `subject_demo_01` to read that item. The dispatcher denies the call before invoking the handler.

Bounded result returned to the caller:

```json
{
  "ok": false,
  "error": {
    "code": "denied",
    "message": "The requested demo item is not available to this caller.",
    "retryable": false
  }
}
```

No item data is returned and the fixture map is unchanged. Repeating the same proposal is not a recovery action. The application may offer another permitted operation only if its own policy allows it.

## Privacy-safe event sketches

These abbreviated records correlate the outcomes without storing the raw proposal or item label:

```json
{
  "call_id": "call_demo_01",
  "tool_id": "lookup_demo_item",
  "schema_version": "1",
  "subject_ref": "subject_demo_01",
  "state": "verified",
  "outcome": "found",
  "attempt": 1,
  "arguments_recorded": false
}
```

```json
{
  "call_id": "call_demo_02",
  "tool_id": "lookup_demo_item",
  "schema_version": "1",
  "subject_ref": "subject_demo_01",
  "state": "denied",
  "reason_code": "item_not_permitted",
  "handler_invoked": false,
  "arguments_recorded": false
}
```

Production event fields, subject references, retention, access, and whether an outcome can be independently verified must follow the consuming system's policy.
