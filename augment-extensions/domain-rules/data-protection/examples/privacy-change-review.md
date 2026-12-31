# Example: Privacy Change Review

Illustrative review for a fictional feature that previews a notification. No real user data, provider, service endpoint, or production configuration is represented.

## Proposed purpose

Show an eligible user a preview before sending a notification. The project owner must confirm that this purpose is approved and describe whether preview text needs to persist after the preview is shown.

## Candidate fields

| Field | Initial decision | Review question |
|---|---|---|
| `SUBJECT-0042` | Restrict use | Is a stable subject reference required, or can the feature operate within a short-lived authenticated session? |
| Notification text | Do not add to analytics by default | Can the preview be rendered without logging or retaining the text? |
| Exact location | Exclude | Is location needed for this stated purpose? If not, do not collect it for convenience. |
| Event category | Consider a coarse aggregate | Can an aggregate answer the operational question without linking events to a person? |

## Decisions to record

- Data owner and privacy reviewer: `[assigned by consuming project]`
- Access roles and recipient boundary: `[verify against the project]`
- Retention trigger and deletion paths: `[use approved policy; no duration is selected here]`
- Assessment or approval gate: `[confirm with the project owner and applicable law]`
- Test evidence: use synthetic sentinel values and verify that unnecessary fields do not enter logs, telemetry, backups, or exports.

The example identifies review questions only. It does not establish a lawful basis, legal role, privacy impact threshold, transfer mechanism, or compliance result.
