# Example: Data Flow Inventory Review

Illustrative worksheet for a fictional notification feature. All identifiers and values are synthetic. `SUBJECT-0042` is a placeholder, not a real person. The sample includes a Unicode test string, `café`, only to show that text inventories can contain Unicode.

| Stage | Synthetic data | Purpose | Questions and evidence |
|---|---|---|---|
| Collection | `SUBJECT-0042`, event type `delivery_ready` | Select an eligible notification | Is the subject reference necessary, and who approves the purpose? |
| Service processing | Event type and synthetic text `café` | Render a preview | Can the text be generated without storing it? Which roles can inspect it? |
| Optional analytics | Coarse event category | Measure feature use | Is person-level linkage needed, and what is the approved aggregation and retention? |
| Operations | Event outcome and limited diagnostic fields | Support reliability | Are identifiers and message text excluded from logs, traces, and crash reports? |
| Backup and deletion | Store-specific copy inventory | Recover service and honor lifecycle rules | Which backup, cache, export, and restore paths must expire or suppress deleted records? |

This table is not a complete system map. A project owner must replace assumptions with verified flows, recipients, locations, retention triggers, and deletion evidence. It does not set a legal role, deadline, or retention period.
