# Synthetic Architecture Review: Northstar Course Archive

> **Synthetic example:** Northstar Course Archive, all people, data, systems, diagrams, contracts, configuration notes, findings, owners, and decisions below are fictional and were created for this example. No real customer or production information is represented.

## Review context

- Review ID: SYN-AR-014
- Scope: proposed import path from a synthetic course publisher into a fictional archive service
- Trigger: new external integration and a new workload identity
- Outcome: incomplete, with one open architecture concern and evidence questions
- Decision vocabulary: placeholders only; the fictional consuming team has not assigned severity or accepted residual risk
- Exclusions: production access, implementation testing, and detailed threat enumeration

## Synthetic architecture map

The fictional service stores generated course packets in a private object store. A fictional teacher uses a browser and identity provider to request a packet. An import worker receives synthetic course metadata from a fictional publisher and writes generated files. A policy service supplies tenant and operation decisions. A support console can retry failed imports. The diagram below is a text summary of a synthetic design draft, not a deployed system description.

```text
Synthetic publisher -> import API -> import worker -> object store
                                      |                  ^
                                      v                  |
                                policy service           |
Teacher browser -> fictional identity provider -> archive API
Support operator -> support console -> import retry path
```

| Element or path | Synthetic representation | Evidence status | Unknown or conflict |
| --- | --- | --- | --- |
| Import worker to object store | Worker writes generated packets | Design claim in synthetic deployment draft v0.4 | Effective object scope and runtime configuration were not supplied |
| Teacher to archive API | User identity and tenant are sent with a packet request | Observed in fictional API contract rev 2 | Policy enforcement evidence is not supplied |
| Support retry path | Operator can retry a failed import | Design claim in synthetic operations note rev 1 | Whether the path reuses worker identity or operator identity is unanswered |
| Policy service | Decides whether a request is allowed | Named in diagram v0.4 | Failure behavior, policy owner, and audit path are unverified |

The architecture owner states that generated packets contain synthetic lesson material. This is a **design claim** in a fictional note, not independent evidence about a real data set. The review assumes the draft describes intended paths; code, deployed permissions, and runtime behavior were not examined.

## Principle assessment

### Least privilege

The fictional deployment draft lists an importer identity with a broad `archive-object-list` capability. The synthetic API contract shows that import requests are limited to one tenant, but no reviewed evidence connects that tenant value to the identity's effective object-store permission. This is a **design concern requiring confirmation**, not a claim about a deployed permission. The impact could include reading generated objects outside the import's intended tenant if both representations reflect the same runtime path.

Options for the fictional owner to consider include scoping the identity to its import purpose, showing the policy and object enforcement path, or providing evidence that the tenant boundary is enforced at the protected resource. The example assigns no universal severity or deadline.

### Defense in depth

The synthetic diagram shows a private object store and a policy service. Those are two listed controls, but the evidence set does not show whether they fail independently. If policy decisions and object permissions are both managed through the same fictional administration plane, a compromised administrator could affect both layers. The shared-control-plane relationship is a **question**, because the draft does not describe administrative ownership or configuration dependencies.

No detective or recovery control is counted as demonstrated. The fictional packet gives no operational evidence about alerts, restore behavior, or response. The reviewer requests those sources only if they are needed for the local decision.

### Zero trust

The API contract describes a resource request associated with a teacher identity and tenant. This is an **observed fact about the reviewed synthetic contract**, not evidence that a deployed policy decision is explicit or enforced. The policy decision point, enforcement point, signal freshness, and behavior when the policy service is unavailable remain **unverified**. The fictional network zone alone is not treated as authorization.

## Synthetic finding and questions

### SYN-AR-014-F1: Import identity scope is not established

- Kind: design concern pending owner confirmation
- Affected area: fictional import worker and object-store boundary
- Principle: least privilege
- Evidence: synthetic deployment draft v0.4 lists broad object listing; synthetic API contract rev 2 describes tenant-scoped requests
- Scenario: if the broad grant applies at runtime and a tenant value is not enforced at the object boundary, an import identity could reach objects outside the intended tenant
- Potential impact: cross-tenant exposure of generated course packets, if the assumptions are confirmed
- Confidence: limited; available evidence describes intended design but not effective permissions or enforcement
- Open questions: What is the effective grant? Which component binds the request to the tenant? What identity is used by support retries?
- Options: provide current permission and enforcement evidence, or narrow the grant and separate the retry path as appropriate
- Status: open in this synthetic example
- Local severity, owner, and deadline: not assigned
- Residual risk: unresolved until the grant and tenant enforcement questions are answered and the fictional project records a decision

The team has **not accepted** this residual risk in the example. A final review outcome is pending. The example does not imply that the architecture is safe, unsafe, deployed, tested, or compliant.

## Follow-up evidence requested

If the fictional owner proceeds with the review, useful next evidence could include the current identity-to-permission mapping, the resource-level tenant enforcement description, and the support retry identity path. The reviewer would record which material was actually examined and update the questions and decision. No live access or active testing is implied or authorized.
