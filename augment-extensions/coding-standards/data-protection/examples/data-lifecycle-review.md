# Synthetic Example: Data Lifecycle Review

> Fictional example only. Service names, labels, identifiers, and values below are synthetic. This is not an approved company classification scheme, provider configuration, or evidence that encryption or deletion has occurred.

## Scenario

A fictional `batch-export` service sends a selected inventory summary to an authorized internal consumer. The review asks which fields are needed and what happens to each copy.

For this scenario only, the team writes `example-L2` beside data that needs restricted access. The label has no meaning outside this fictional review. A consuming project must use its own approved classification policy.

| Data | Purpose | Example handling decision |
| --- | --- | --- |
| `requestId: req-demo-17` | Correlate the export operation | Use a synthetic request reference in logs and expire it with the project's approved diagnostic retention. |
| `actorRef: actor-demo-04` | Attribute the authorized action | Use only if the project approves this pseudonymous reference for the audit purpose. Keep access restricted. |
| `recordRef: record-demo-42` | Select the requested inventory record | Authorize the lookup; do not include the complete source object in logs or queue metadata. |
| Selected export fields | Deliver the requested summary | Limit to the fields needed for the stated purpose. Treat as `example-L2` in this scenario. |
| Original-value mapping | Resolve an approved substitute reference | Store separately from the export, apply equal or stronger controls, and define who can resolve it. |

## Reviewed flow

1. The request handler validates the consumer and purpose, authorizes the record reference, and selects an allowlist of export fields. It does not accept a caller-supplied classification label as authority.
2. The handler sends only the minimum export values to the worker over configured secure transport with peer identity validation. The service documents where a gateway terminates transport and separately protects its next hop.
3. The worker writes output to the project's approved storage resource. The reviewer checks the effective storage and backup settings, replica coverage, identity permissions, and key ownership in the actual environment.
4. If a substitute reference is useful, an approved token service returns a synthetic example token such as `tok-demo-81`. The token mapping remains a separate restricted data store. The token is not accepted as authorization by itself.
5. The worker emits only an approved operation event. It omits the request body, export contents, credentials, original values, and mapping response from logs, traces, and crash reports.
6. The deletion workflow removes controlled active copies and records backup or provider expiry separately. It does not report complete sanitization until evidence covers the relevant copies and recovery paths.

## Review record

| Review question | Evidence to inspect |
| --- | --- |
| Does each field have a defined purpose and owner? | Approved field allowlist and data-flow record. |
| Are all copies protected? | Effective resource settings for primary storage, replicas, queues, temporary files, and backups. |
| Who can decrypt or resolve a token? | Workload identity and key or mapping-service authorization. |
| Can a proxy or diagnostic collector see plaintext? | Termination map, onward transport settings, and sink allowlists. |
| What does deletion mean for backups? | Retention schedule, restore behavior, provider evidence, and outstanding expiry. |
| Are labels local and non-authoritative? | Project policy reference or a recorded owner decision. |

## Unsafe shortcuts to reject

- Copy the entire source record because filtering fields later is easier.
- Assume the platform's database encryption also covers exported files, queue messages, backups, and logs.
- Treat the token as anonymous or use it as a bearer authorization value.
- Log the complete export to reproduce a failure.
- Claim that a successful row deletion proves every backup and media copy was sanitized.
