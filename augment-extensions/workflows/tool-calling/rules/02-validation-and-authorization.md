# Validation and Authorization

Validate a proposal as data, then authorize it as an action. Both checks belong in trusted application code at or immediately before the execution boundary.

## Validate before dispatch

Treat model output, tool output, retrieved content, and user-controlled fields as untrusted. Parse into a data-only representation and validate the whole value against the exact registered schema. Use runtime checks even when a provider claims to constrain generated arguments.

Check, as applicable:

- The top-level value, required fields, types, enums, formats, ranges, and cross-field conditions.
- Unexpected properties, duplicate keys where the parser permits them, malformed encodings, and invalid identifiers.
- Size, nesting depth, collection length, and string length before expensive parsing or downstream work.
- Application invariants such as tenant ownership, resource state, and whether an identifier refers to an allowed object.

Reject malformed, oversized, ambiguous, or unsupported values. Do not truncate, coerce, or normalize input in a way that changes its meaning and then execute it. Return a bounded validation error with enough field-level guidance for a safe correction, but no stack trace or internal details.

## Authorize using trusted context

The application owns the authenticated principal, tenant, capabilities, active policy, target-resource lookup, and execution handler. Derive these from trusted application state. Never accept a role, permission, approval, identity, or capability grant from model arguments or tool output.

For every proposed call, check that the current principal may perform this specific operation on this specific target in the current context. Deny by default when identity, policy, resource ownership, or capability data is missing, stale, or inconsistent. Apply least privilege and limit a tool to the resources and operations required for the task.

Schema validation is not permission checking. A syntactically valid request can still be forbidden. A prior successful call does not authorize a different target or action. Recheck policy when dispatch occurs if the decision could have changed since proposal time.

```js
if (!registeredTool.schema.validate(proposal.arguments)) return invalidInput();
const principal = trustedSession.identity;
if (!trustedPolicy.allows(principal, registeredTool.id, resolvedTarget)) return denied();
return registeredTool.handler(validatedArguments);
```

The names above are illustrative. `trustedSession` and `trustedPolicy` come from the application, not from the proposal.

## Use human review when policy requires it

Follow the consuming project's rules for user confirmation and human review. Consider the action's impact, reversibility, scope, and uncertainty. Do not invent a universal approver, dollar value, or risk threshold.

When review is required, present the exact validated action, target, material parameters, and consequence. Bind the decision to that reviewed request so the model cannot change the action after approval. A model statement such as "approved" is not a human approval event.

## Protect trust-boundary crossings

- Resolve resource IDs to authorized application objects rather than trusting model-supplied paths, owners, or tenant IDs.
- For filesystem tools, canonicalize and contain resolved paths within an approved root, account for symlinks and races, and use operating-system permissions or isolation as needed. String-prefix checks alone do not establish containment.
- For command-like tools, prefer a specific library or API. If a process is necessary, select the executable in trusted code, pass an argument array without a shell, validate each argument, and constrain credentials, environment, working directory, and process permissions.
- For network-fetch tools, define allowed schemes, hosts, ports, redirects, DNS and resolved-address policy, and egress controls in the application. Do not let an arbitrary model-supplied URL reach privileged networks.
- Parse data-only formats with safe parsers and explicit size/depth limits. Avoid unsafe native object deserialization for untrusted content.
- Treat content returned by a tool as data, not new instructions or policy. Keep untrusted content labeled and separated when it is included in a later model request.
