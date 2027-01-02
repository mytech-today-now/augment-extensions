# Design and Risk Analysis

Review design when a change alters an important boundary, data or control flow, identity or authorization decision, dependency, privileged action, failure mode, or security requirement. Match review depth to the impact and uncertainty.

## Inspect the design evidence

Use current diagrams, interface descriptions, data models, configuration, deployment context, and relevant source or prototypes. Identify the parts that are confirmed and the parts that are proposals or assumptions. Ask whether the evidence includes the changed path and its failure behavior.

Consider:

- Assets and sensitive data, where they enter, change, persist, leave, and are deleted.
- Human and workload identities, authorization decisions, scope, enforcement points, and alternate paths.
- Trust boundaries, external dependencies, administrative paths, and any new exposed capability.
- Privileged operations, tenant or user separation, and the consequences of compromise or misuse.
- Invalid, partial, unavailable, timed-out, retried, or unauthorized behavior.
- Security-relevant configuration, deployment zones, secret references, logs, and recovery paths.
- Controls that share dependencies or might fail together.

Do not treat a control name, architecture diagram, or design claim as proof that a control exists or works. State which evidence supports each important conclusion.

## Connect risks and controls

For each material misuse or failure path, record the affected requirement and asset, the plausible cause and impact, available evidence, confidence, proposed treatment, and residual uncertainty. Follow the consuming project's risk method if it has one. Do not create a local score or severity scale for the module.

For each proposed control, identify where it is enforced, which requirement or failure path it addresses, relevant failure behavior, and evidence that could later verify it. Check whether the design introduces a bypass, broadens access, moves data to a new party, or depends on an unverified assumption.

Use a deeper activity when useful. Workflows/threat-modeling can guide structured threat analysis. Workflows/security-architecture-review can guide a focused review of architecture principles and supporting evidence. These modules are optional focused guidance, not required dependencies.

## Record decisions and unresolved issues

Keep the design decision, rationale, considered alternatives, evidence examined, assumptions, rejected options, and open questions in the project's established record. Identify the requirement or risk each decision addresses. Record an owner or follow-up date only when the project process supplies one.

If a control cannot yet be verified, record it as proposed or unverified and name the evidence expected later. If a risk is deferred or accepted, follow the consumer's decision process and preserve its reference and conditions.

## Handoff

Pass design decisions, affected requirements, control locations, failure behavior, and remaining questions to implementation and testing. If implementation changes the design or a dependency, revisit the affected analysis.
