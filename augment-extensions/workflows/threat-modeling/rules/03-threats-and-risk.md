# Threats and Risk

Identify plausible ways an actor or failure source could affect an in-scope asset through a mapped entry point or flow. Keep each threat specific enough to guide a design decision or a validation step.

## Describe a threat path

For each relevant path, record:

1. Actor or failure source and the capability they have.
2. Preconditions and the entry point, flow, or boundary involved.
3. The action or sequence that could occur.
4. Affected asset and security property.
5. Plausible impact in this system.
6. Existing controls and the evidence that supports those controls.

Consider misuse of authority, spoofing, tampering, information disclosure, privilege escalation, injection, unsafe parsing, replay, resource exhaustion, dependency or supply-chain exposure, misconfiguration, and failure behavior when they fit the design. A framework such as STRIDE can help structure a review when it fits project policy, but do not require one simply to fill every category.

Avoid generic statements such as "the system could be hacked." State the path and impact, or record the missing information needed to make it specific. Distinguish an observed weakness from a plausible threat that has not been validated.

## Assess proportionately

Use a risk method already defined by the consuming organization. Record the method and the rationale for important priorities. If no method exists, use a clearly labeled qualitative assessment and explain the impact, likelihood considerations, confidence, and uncertainty in plain language. Do not invent mandatory numeric scores, thresholds, or approval roles.

Mark missing evidence and unknown preconditions explicitly. A proposed mitigation does not make a risk resolved. Keep current exposure, proposed design, and verified implementation status separate so reviewers can tell what is known now.
