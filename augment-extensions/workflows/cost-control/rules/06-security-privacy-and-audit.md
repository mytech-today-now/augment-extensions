# Security, Privacy, and Audit

Cost data can reveal business activity, customer relationships, and internal project structure. Protect it as operational and financial data, and collect only what the decision requires.

## Minimize collected content

Prefer aggregate usage counts, cost classifications, workload identifiers, and source timestamps. Do not require prompts, completions, attachments, or raw request bodies for ordinary cost monitoring when aggregate usage is sufficient. If a separate investigation needs content, use its approved purpose, access, retention, and review controls rather than expanding the cost telemetry pipeline by default.

Avoid personal identifiers in tags and dashboards unless a documented operational need and policy permit them. Use pseudonymous request correlation values only when useful, rotate or scope them according to local policy, and do not treat pseudonymization as anonymization. Restrict raw billing exports and account identifiers to the roles that need them.

## Protect credentials and financial records

Use the consuming platform's approved secret-management mechanism for billing or usage credentials. Grant read-only and least-privilege access where possible, isolate environments, rotate credentials through the documented process, and keep secrets out of source files, policy examples, logs, tickets, and command output. Do not embed account keys or billing exports in this module or in AI prompts.

Apply access control, encryption, retention, backup, and deletion requirements to billing records and derived telemetry. Define which dashboard audiences can see aggregated or account-level data. Audit access to sensitive exports when the platform supports it.

## Record decisions without copying content

An audit event should be sufficient to explain and reproduce the control decision. Record only what is needed, such as:

- policy identifier and version, scope, mode, and responsible automation identity;
- signal class and source reference, source and collection times, currency, window, data-quality state, and baseline version;
- trigger outcome and relevant aggregate values, with estimate or confirmed-cost labels;
- authorization basis, selected action, previous and new control state, result or uncertainty, and recovery condition;
- notification or escalation outcome, exception reference, operator intervention, and rollback event.

```text
policy: identifier and version
signal: evidence class, source reference, window, freshness, and quality state
decision: trigger result, authorization, prior state, selected action, and result
recovery: clear condition, owner notification, and rollback or override reference
```

Use the consuming system's protected audit store and retention policy. The sketch intentionally excludes prompt and response content.

Do not put prompts, responses, secrets, unnecessary personal data, or a complete billing export into an audit record. Store detailed evidence in its protected source and link by an access-controlled reference when required.

## Operate incidents safely

Have a documented response for unexpected cost growth, false alerts, unsafe routing, leaked billing credentials, and a control that fails to disable or recover. Identify who can pause automation, who can restore service, and who must be notified. Preserve the minimum evidence needed for investigation. Review the incident for source quality, policy correctness, service impact, and process gaps, then update policy through normal authorization.
