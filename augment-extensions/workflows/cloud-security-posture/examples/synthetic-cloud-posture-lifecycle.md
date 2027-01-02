# Synthetic Cloud Posture Review Lifecycle

**All names, resources, identities, policy identifiers, dates, results, approvals, and evidence below are fabricated.** This example is a static exercise. No cloud account exists in the example, no assessment was run, no credential was used, and no resource was changed.

## 1. Scope and source

| Field | Synthetic value |
| --- | --- |
| Assessment | `ASSESS-SYN-014` |
| Scope | `org-lab-example`, project `proj-river-07`, environment `staging` |
| Inventory source | Fabricated read-only export `inventory-snapshot-syn-014` |
| Owner | `team-storage-example` |
| Assessment time | `2026-04-12T09:30:00Z` |
| Policy set | `POSTURE-SYN-1`, local example revision `1.2` |
| Coverage | Storage access settings and workload permission bindings in the named project |
| Limitations | No network reachability test, production scope, data read, or permission-use history |

The scope owner confirms that the listed staging resources may be assessed using the synthetic fixture. The evaluator is conceptually read-only. The record does not imply that any live source, access, or assessment tool exists.

## 2. Findings from fabricated evidence

### `FIND-SYN-201`: A storage access setting conflicts with policy

- Asset: `resource-storage-archive-syn-03`, owner `team-storage-example`.
- Policy: `POSTURE-SYN-1`, rule `STORAGE-PRIVATE-SYN`, revision `1.2`.
- Observation: fixture field `publicAccess` is `enabled` in the fabricated snapshot.
- Evidence: record `EV-SYN-201` stores only the setting, source, time, and fixture checksum.
- Confidence: high that the fixture contains this setting. Actual external reachability was not checked.
- Priority: high in this example because the synthetic owner classifies the resource as sensitive. The local scale and rationale are fictional.
- Decision: validate intended use, then remediate if the owner confirms this exposure is unintended.

### `FIND-SYN-202`: A workload identity has broader permissions than its task needs

- Asset: `resource-job-runner-syn-02`; synthetic principal `principal-report-job-syn`.
- Policy: `POSTURE-SYN-1`, rule `IDENTITY-SCOPE-SYN`, revision `1.2`.
- Observation: the fixture grants actions across all resources, while the documented job uses one named staging resource.
- Evidence: record `EV-SYN-202` contains the synthetic binding, source, and time. It contains no credential or token.
- Confidence: medium because the declared job purpose is owner-provided and recent use was not assessed.
- Priority: medium in this example, pending confirmation of the principal's full workload purpose.
- Decision: ask the workload owner to validate the purpose and propose the smallest required action and resource scope.

### `FIND-SYN-203`: A required configuration property is not available

- Asset: `resource-queue-syn-08`, owner `team-messaging-example`.
- Policy: `POSTURE-SYN-1`, rule `TRANSPORT-PROTECTION-SYN`, revision `1.2`.
- Observation: the synthetic inventory source did not provide the property needed to evaluate the rule.
- Evidence: record `EV-SYN-203` documents the omitted field and source limitation.
- State: not assessed, not compliant, and not a confirmed violation.
- Decision: request an approved source or record the coverage gap with its owner.

## 3. Owner decisions

For `FIND-SYN-201`, the synthetic resource owner confirms that public access is not intended. A fictional change record `CHANGE-SYN-44` receives approval from the locally assigned synthetic change authority. The record includes the resource scope, impact review, validation plan, limited rollout, monitoring, rollback, and evidence-retention path. The approval is illustrative and creates no real authorization.

For `FIND-SYN-202`, the identity owner cannot safely narrow the binding before confirming a second workload use. The owner submits a fictional temporary exception request. In this example only, it is approved by the designated synthetic risk authority until `2026-05-01`, with a documented review on `2026-04-24`, a monitoring control, and a removal plan. The finding remains open and is not counted as remediated.

For `FIND-SYN-203`, the source owner identifies an approved read-only field source for a later assessment. The property remains not assessed until that evidence is actually available. No missing value is filled with an assumption.

## 4. Approved staged remediation and verification

The synthetic team plans to restrict the setting for `resource-storage-archive-syn-03` in a limited staging step. The operator will first test expected application access in a designated fixture, confirm monitoring, and retain a rollback path. The plan requires the named synthetic change approval before any real action. This example contains no command to copy into a production account.

After the fictional change, a separate read-only observation at `2026-04-13T10:15:00Z` reports `publicAccess` as `disabled` for the same resource and policy revision. The record labels the setting verified for the observed scope. It does not claim that public reachability was tested or that any production environment is safe.

The identity finding remains open under exception until least-privilege requirements are confirmed and an approved change is verified. The unavailable queue property remains not assessed until the authorized source supplies evidence.

## 5. Reassessment and audit record

A later synthetic snapshot identifies that the storage setting has returned to `enabled`. The workflow records a new observation linked to `FIND-SYN-201`, reopens the risk, assigns it to the owner, and records the policy and scope versions. It preserves the earlier verification rather than replacing it.

The fictional audit record points to the authorized system of record, documents who made each decision and when, and follows the consuming project's retention and access rules. It contains no secret, credential, real tenant identifier, or live assessment result.
