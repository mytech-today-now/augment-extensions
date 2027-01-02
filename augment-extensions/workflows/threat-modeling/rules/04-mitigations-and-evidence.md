# Mitigations and Evidence

Choose controls that address a stated threat. For each mitigation, record the threat it addresses, where the control must be enforced, its status, the evidence available, how it will be validated, and the residual risk.

## Connect controls to threats

Consider preventive, detective, and recovery controls where they fit the threat and system. Identify the component or process responsible for enforcement, especially at the boundary that accepts untrusted data or exercises authority. A requirement in a prompt, comment, or design note is not evidence that an implementation enforces the control.

For each threat, work through these steps:

1. State the control and the threat path it is intended to address.
2. Name the component or process that must enforce it and the boundary where it applies.
3. Record whether it is proposed, implemented, or verified, with the supporting evidence.
4. Define how it will be checked and what evidence would demonstrate the intended behavior.
5. Identify what remains uncertain or exposed after the control is applied.

Make mitigations actionable through a design decision, implementation task, test, review, monitoring change, or operational control that the consuming project already supports. Do not prescribe a tool or process that the project has not adopted.

Record an owner or decision-maker only when the project's process establishes that role. Use the project's status vocabulary when available. Otherwise, label whether a control is proposed, implemented, or verified, and state the evidence for that label. Do not mark a control as verified before the relevant check or review actually occurs.

## Validate and describe residual risk

Name the validation method and the condition that would demonstrate the intended behavior. This might be a design review, a negative test at a trust boundary, a permission check, a failure-mode exercise, or an operational review. Record results only after checking the evidence. State which paths remain untested or depend on an assumption.

After a control is implemented and checked, reassess the threat using the project's risk method. Record what risk remains and why. If the risk is unresolved, deferred, or accepted, follow the consuming project's process and record the decision and follow-up there. A planned control, test, or approval is not a completed result.
