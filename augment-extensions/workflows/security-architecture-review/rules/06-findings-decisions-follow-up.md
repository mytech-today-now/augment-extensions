# Findings, Decisions, and Follow-up

Use the consuming project's existing record system, severity terms, status labels, exception process, and decision authority. The fields below are adaptable prompts, not a mandatory schema or universal scoring model.

## Distinguish kinds of review output

- **Design weakness:** examined evidence supports an architectural condition and a plausible failure path.
- **Question:** a specific answer is needed before the reviewer can complete part of the analysis or a decision.
- **Missing evidence:** a useful source was unavailable or omitted. This does not prove that a control is absent.
- **Unverified claim:** a control or behavior is described, but the evidence examined does not establish it.
- **Observation:** a relevant fact with no conclusion that it is a weakness.

Use confidence to describe how well the evidence supports the conclusion. State assumptions and unanswered questions explicitly. Do not promote a question or unknown into a confirmed weakness without evidence.

## Record actionable findings

For a material concern, adapt fields such as:

- Finding identifier and concise title.
- Affected system, component, interface, identity, or trust boundary.
- Relevant principle and architectural concern.
- Evidence source, version or date when known, and what it establishes.
- Scenario or failure path and plausible impact in the consuming project's context.
- Confidence, assumptions, unanswered questions, and evidence limits.
- Recommendation or options for reducing risk, with owner and status when known.
- Follow-up evidence, residual risk, and applicable local decision or exception reference.

Keep the recommendation proportional to the evidence. If the project's terms are undefined or unavailable, use neutral labels such as `priority: locally assigned`, `status: open`, and `decision: pending`. Do not invent a severity, deadline, approver, or risk acceptance.

## Record decisions and residual risk

Summarize what was reviewed, what was not reviewed, the evidence and gaps that informed the decision, and the consuming project's decision reference when available. Keep a risk acceptance or exception with the authority and limits required by local process. An unresolved question can remain open with an owner or a condition for further review.

Revisit the review when its boundary, identities, permissions, data, trust relationships, control plane, deployment, dependencies, or relevant evidence materially change. The project's process determines timing and ownership.

## Protect review information

Use only the minimum evidence needed and follow local classification, access, retention, disclosure, and incident procedures. Avoid copying secrets, customer data, exploit details, private production diagrams, or identifying incident information into general prompts or examples. This guidance does not authorize a reviewer to access or test a system.

## State limitations

Report an outcome as a scoped decision supported by stated evidence and assumptions. Static guidance does not perform a review, run scanners, access systems, enforce policy, authorize testing, certify compliance, or prove security. Do not describe a review as exhaustive unless its defined scope and evidence justify that claim.

```text
kind: question | unverified claim | design weakness
evidence: source and what it establishes
confidence: local description
residual risk: pending local decision or reference
```
