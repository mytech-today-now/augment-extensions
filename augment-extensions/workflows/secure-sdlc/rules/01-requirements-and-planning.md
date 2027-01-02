# Requirements and Planning

Establish what the change is expected to protect or control before selecting safeguards. Revisit this stage when scope, users, data, exposure, authority, dependencies, or a relevant policy changes.

## Set the scope

Describe the proposed behavior, affected components, consumers, interfaces, and intended release. Identify relevant existing architecture, data classifications, security requirements, operational constraints, and project policies. Ask people with useful product, engineering, operations, privacy, or security context when the change or evidence calls for it. The consuming project chooses its roles.

For a small change, a short scope note may be sufficient. Expand analysis when the change introduces sensitive data, external access, a new trust boundary, identity or authorization behavior, privileged operations, a significant dependency, security-sensitive deployment behavior, or an important unknown.

## Identify context and assumptions

Record what is known about:

- Assets and data affected, their sensitivity, permitted use, retention, and exposure.
- Users, services, operators, and other actors, including relevant authority.
- Entry points, outputs, administrative actions, integrations, and externally reachable capabilities.
- Trust assumptions, data and control boundaries, dependency roles, and failure consequences.
- Existing security, privacy, release, incident, and evidence-handling policies that apply.
- Misuse cases or plausible undesired outcomes that matter to this change.

Mark the source and confidence of important claims. Label assumptions and unanswered questions explicitly. Do not silently turn a diagram, proposal, vendor statement, generated code, or absent finding into verified behavior.

## Turn needs into observable requirements

For each relevant need, state an outcome that can be reviewed or checked. Examples include who may perform an action, which fields may leave a boundary, how a denied request behaves, what must not appear in logs, and which deployment setting must be preserved. Keep the requirement specific enough to test without prescribing a particular tool or implementation when the project has not selected one.

Connect each requirement to:

- Its reason and affected asset, actor, boundary, or policy.
- Observable success and relevant negative or failure behavior.
- Acceptance evidence that could show whether the outcome is met.
- A project record or identifier when the project already uses one.
- Follow-up needed for assumptions or unresolved policy questions.

Use consumer policy for mandatory requirements. Label additional advice as a recommendation. Do not invent a universal role, severity threshold, approval, deadline, compliance obligation, or accepted-risk process.

## Handoff

Pass the scope, requirements, assumptions, unknowns, and intended evidence into design. If a requirement cannot yet be made observable, record the missing decision and what information would resolve it. A requirement that is removed or deferred should retain its rationale and local decision reference.
