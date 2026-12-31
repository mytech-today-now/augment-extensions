# Synthetic Authorization Decision and Review Record

> All names, resources, decisions, evidence, findings, and outcomes below are fictional examples. They are not test results or a recommended approval policy.

## Fictional scope

- Service: `demo-reports`
- Protected resource: reports owned by a fictional tenant
- Policy intent: a reader may view reports in their own tenant; a reader may not edit reports or read another tenant's reports.
- Public access: fictional help page only; report data is not public.

## Example decision table

| Subject | Action | Resource and context | Expected decision | Reason |
|---|---|---|---|---|
| Anonymous caller | Read | Public help page | Allow | The fictional policy explicitly permits this resource without authentication. |
| `demo-reader` in `tenant-amber` | Read | `report-17` owned by `tenant-amber` | Allow | Subject and resource are within the same fictional tenant. |
| `demo-reader` in `tenant-amber` | Update | `report-17` owned by `tenant-amber` | Deny | The fictional reader permission is read-only. |
| `demo-reader` in `tenant-amber` | Read | `report-88` owned by `tenant-blue` | Deny | The resource is outside the subject's fictional tenant. |

## Example review record

- **Scope:** Fictional report detail, list, and export access.
- **Change or policy reviewed:** Proposed rule limiting report reads to the caller's verified tenant and reader permission.
- **Evidence examined:** Fictional policy table; illustrative handler-level test cases for own-tenant read, cross-tenant denial, list filtering, and export denial.
- **Findings:** The fictional review found that the proposed export path had no stated owner for its tenant context.
- **Unresolved risks:** Whether the background export job obtains tenant context from an authoritative source remains unknown in this example.
- **Outcome:** `Request changes` is an example label only. A consuming project must use its own review outcomes and approval rules.
- **Follow-up:** Fictional `demo-reports` maintainers identify the authoritative job context and add a denied cross-tenant export case before the example review is reconsidered.

This record demonstrates the kinds of details that may help a consuming project connect policy intent with evidence and follow-up. It does not represent a real system, completed test run, or security decision.
