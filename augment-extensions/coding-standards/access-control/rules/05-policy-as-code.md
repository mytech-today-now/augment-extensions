# Policy-as-Code

Treat authorization policy as security-sensitive code and data. A syntactically valid policy can still be too broad, use untrusted inputs, or fail to cover an enforcement path.

## Govern changes

- Assign accountable policy owners and reviewers for the affected resources and actions.
- Version policies and their schema or data contracts. Review changes as security-sensitive code.
- Require a reason, impact assessment, and rollback or containment plan for high-impact changes.
- Keep tenant, emergency, and global restrictions explicit. Local policy cannot silently override broader restrictions.
- Test permit, deny, and prior denials that must remain.

## Separate decision from enforcement when useful

A Policy Decision Point (PDP) evaluates the applicable policy. A Policy Enforcement Point (PEP) protects the operation and applies the result. A Policy Administration Point (PAP) manages policy changes, and a Policy Information Point (PIP) supplies authoritative attributes. These are responsibilities, not mandatory separate products.

Keep enforcement on the trusted path. A separate engine, gateway, sidecar, or shared service does not remove the application's duty to bind the decision to the subject, action, resource, tenant, and context. Protect decision APIs and callers.

## Validate and test before activation

- Before rollout, validate syntax, schema, actions, resource types, and input contracts.
- Test approved allow and deny cases, including missing, invalid, stale, conflicting, and boundary inputs.
- Test evaluation, enforcement, and their adapter. A correct decision is ineffective if ignored or mismatched.
- Test timeouts, malformed responses, unknown decisions, and partial batches; unresolved items cannot inherit a permit.
- Record the tested policy version in release evidence.

## Roll out and recover

Roll out with approval and observability. Compare decisions before activation only if comparison cannot expose data or perform the action. Set and verify restriction and revocation bounds. Keep a tested rollback or safe disable path.

Do not restore availability with a known-permissive policy. If no safe policy is usable, deny affected operations and use the recovery process.

## Log decisions safely

Record enough to diagnose a decision: a request or trace identifier, policy version, action, resource category or suitably protected identifier, outcome, enforcement point, and a safe reason code. Protect logs with access controls and retention appropriate to their sensitivity.

Do not log secrets, access tokens, full policy inputs, or sensitive attributes by default. Redact and minimize before emission. See the OWASP Logging Cheat Sheet in [Sources](../sources.md).

## Avoid vendor lock-in in guidance

OPA/Rego and Cedar are examples of policy systems with official testing or validation documentation. Their language syntax, feature set, error behavior, deployment, and APIs apply only to those products and versions. Do not present a vendor's syntax or claims as a universal access-control standard.
