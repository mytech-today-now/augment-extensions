# Synthetic Threat Model: Workspace Webhook Delivery

This example is fictional. The system, endpoint, data, and decisions are illustrative and are not evidence about a real product. The assessment labels are qualitative examples, not a required scoring scale.

## Change and scope

A fictional service called Maple Notes proposes sending workspace change notifications to a customer-configured webhook. The model covers configuration, event creation, queueing, outbound delivery, retries, and the receiving endpoint. It does not assess the partner's internal systems beyond the delivery boundary.

**Review stage:** design proposal, before implementation.

**Evidence available:** a synthetic sequence diagram and draft event schema. No implementation, deployment configuration, test run, or partner security evidence has been reviewed.

**Security objectives:** keep event data within the intended workspace boundary, protect webhook credentials, prevent forged or stale events from being trusted, and bound delivery work when a receiver fails.

**Assumptions:** a workspace administrator configures destinations; events contain only a record identifier and change type; the partner controls its receiver. These assumptions need confirmation. The actual payload, destination policy, retention, and retry behavior are open design questions.

**Exclusions:** user-interface accessibility and general application authorization are outside this model except where they affect webhook configuration or dispatch authority. Use the focused access-control review if authorization behavior changes.

## Assets and flows

| Asset or flow | Why it matters | Evidence status |
| --- | --- | --- |
| Workspace event metadata | Its disclosure could reveal activity across workspaces. | Draft event schema only. Data classification is not yet confirmed. |
| Webhook signing secret | It can let a party forge events if exposed. | Storage and rotation design are undecided. |
| Delivery queue and worker capacity | Unbounded retries could delay other workspace work. | Retry and concurrency settings are unknown. |
| Destination configuration | A malicious or mistaken URL could redirect server-side requests. | Administrator flow appears in a draft diagram; validation behavior is not designed. |

**Actors:** workspace administrator, authenticated application user whose action emits an event, external receiver, and a party able to control or compromise a configured receiver. Unauthenticated configuration access is a threat question, not an assumed capability.

**Entry points:** the administrator configuration form and API, event creation, outbound worker, retry operation, and delivery response parsing.

**Trust boundaries:** user or administrator input enters the application; event data crosses from application storage into the queue; the worker sends data to a destination controlled outside the application; response data crosses back into the worker.

## Threats and proposed mitigations

| ID | Plausible path and impact | Qualitative assessment | Proposed control and validation | Status and residual risk |
| --- | --- | --- | --- | --- |
| W-1 | A user who can influence destination configuration points the worker at an internal address. The worker may send requests to a service outside the intended integration boundary. | Medium, because the worker has network access and the destination policy is undecided. Confidence is low until deployment egress is understood. | Validate destinations at configuration and dispatch boundaries, and apply an egress policy that limits reachable destinations. Test loopback, private, link-local, redirect, and DNS-rebinding cases in an isolated fixture. | Proposed, not implemented or tested. Deployment routing and policy enforcement remain unknown. |
| W-2 | A network observer or log reader obtains event data or a reusable signing secret if delivery uses an unprotected channel or puts the secret in a URL. | Medium, because data classification and secret handling have not been confirmed. Confidence is low. | Require an authenticated encrypted channel under project policy, keep secrets out of URLs and logs, and restrict secret access. Review transport and logging behavior, then test that sensitive values are excluded from records. | Proposed, not verified. Partner transport requirements and retention need a decision. |
| W-3 | A receiver or other caller replays a captured event, or a forged event is accepted as current. Downstream records may be changed twice or incorrectly. | Medium, because event authenticity and replay handling are not designed. Confidence is low. | Sign canonical event content with a protected secret and include a freshness value. Define receiver verification and duplicate handling. Test altered signatures, expired timestamps, and repeated event identifiers. | Proposed, not tested. Receiver behavior is outside this service's control and remains a dependency. |
| W-4 | A slow or failing receiver triggers unbounded retries and consumes worker capacity. Other workspace events may be delayed. | Low to medium, based on the draft queue flow; actual limits are unknown. Confidence is low. | Define bounded retries, backoff, timeout, queue limits, and observable terminal failure behavior using the project's service policy. Exercise a slow receiver and repeated failures in an isolated test. | Proposed, not implemented. Capacity impact and recovery behavior remain unverified. |

The qualitative labels are only an example of documenting rationale and confidence. If the project has a risk scale, use that instead. The possible abuse paths are hypotheses for design review, not findings about an implementation.

## Decisions, evidence, and follow-up

- No risk has been accepted or resolved in this design-stage example.
- Confirm the event data classification, destination restrictions, secret storage and rotation, and retry limits before implementation.
- Assign follow-ups and any required review through the consuming project's established process. No approver or owner is implied here.
- After implementation, inspect the controls and run the planned isolated tests. Record their results and update residual risk; the proposed controls are not evidence that checks passed.
- Revisit the model if payload fields, destination policy, worker permissions, dependencies, or trust boundaries change.

This record supports design analysis only. Its stated scope and missing evidence do not establish complete coverage or prove the proposed system is secure.
