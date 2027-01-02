# Handoffs and Risk-Based Depth

Keep security work connected from planning through feedback. A record may live in several project systems, but each handoff should retain enough context to find the source decision and understand its status.

## Preserve a traceable chain

For each material security need, retain links where available among:

1. The affected asset, data, actor, boundary, policy, or change trigger.
2. The requirement and its observable acceptance outcome.
3. The design decision, evidence examined, assumptions, and control location.
4. The implementation or configuration change that addresses the decision.
5. The checks, scope, results, limitations, and evidence location.
6. Any finding, remediation, exception, retest, or residual-risk disposition.
7. The released artifact and relevant deployment context.
8. Operational evidence, follow-up, and a later reassessment.

Use existing identifiers and links rather than copying sensitive records into a new document. Keep the record useful to the next stage: include what changed, what is known, what remains uncertain, and the next decision or evidence needed.

## Scale the work

For a low-impact change, a brief triage can note why deeper analysis is not warranted, which existing requirements still apply, and what focused check provides useful evidence. Do not require a full threat model, penetration test, or separate approval for every change.

Expand work when evidence or scope points to sensitive data, significant authority, external exposure, a new trust boundary, important dependencies, meaningful failure impact, or material uncertainty. Depending on the change, useful additions may include deeper threat modeling, architecture review, focused security tests, deployment review, authorized assessment, or operational follow-up.

Use the consuming project's risk method and policy. If no method is defined, describe the rationale and uncertainty in plain language rather than inventing universal scores, cutoffs, deadlines, or roles.

## Carry unresolved work honestly

For an open question, failed check, unverified control, or residual risk, record its current evidence, impact context, uncertainty, safe interim treatment if any, decision reference, and next review condition when known. Follow the project's policy for ownership, acceptance, escalation, expiry, and closure. Do not imply that documentation itself resolves the underlying risk.

## Reassess when inputs change

Revisit earlier decisions when users, data, interfaces, dependencies, permissions, deployment, policy, or operational evidence changes. Keep historical decisions understandable, but clearly mark which assumptions and controls remain current.

The template in [the examples directory](../examples/security-lifecycle-record-template.md) is optional. The [synthetic callback lifecycle](../examples/synthetic-callback-lifecycle.md) demonstrates one way to preserve these handoffs.
