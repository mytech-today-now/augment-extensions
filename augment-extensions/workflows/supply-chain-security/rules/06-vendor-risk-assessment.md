# Vendor Risk Assessment

Assess suppliers according to the service or component they provide, the access and data they receive, their effect on the product, and the evidence available. A questionnaire or certification may inform the review but does not automatically establish that the exact service, product, environment, or time period is covered.

## Establish criticality and boundaries

Record the supplier's role, product or service, business and technical owner, dependency on the supplier, alternatives, and likely impact of compromise, outage, end of support, or abrupt change. Identify whether the supplier can access source code, build infrastructure, signing identities, production systems, customer data, personal data, regulated data, or privileged credentials.

Map data flows, system integrations, administrative access, hosting and update paths, and relevant subcontractors or upstream providers. Apply the consuming project's classification and privacy rules. Record what the supplier can change, what the project can inspect, and where the trust boundary lies.

Use impact, exposure, substitutability, recovery options, and evidence quality to choose the depth of assessment. Do not use an unsupported universal vendor tier, score, or review interval.

## Gather relevant evidence

Request evidence that fits the service and risk, such as:

- Security ownership, policies, independent assessments, audit scope and period, and material exceptions or remediation plans.
- Secure development, access control, change management, vulnerability disclosure, patching, and incident response processes.
- How incidents are reported, which customers are notified, and what investigation or evidence support is available.
- How software and updates are sourced, reviewed, built, tested, signed, distributed, and supported, including relevant SBOM or provenance availability.
- Product lifecycle, supported versions, end-of-support notice, maintenance commitments, and security update channels.
- Data location and handling, retention and deletion, tenant separation, administrative access, subcontractors, and recovery arrangements where relevant.
- Business continuity, service availability, and exit or data-portability arrangements when those affect the project.

Verify who issued each record, which product and service are in scope, the assessment period, exclusions, control boundaries, unresolved findings, and whether the evidence is current enough for the decision. Request clarification for material gaps. Do not infer that a report for one service or period covers another.

## Decide and document conditions

Record the evidence and its sources, dates, limitations, and reviewer. Evaluate the supplier against the project's security, privacy, availability, legal, procurement, and resilience requirements. Consider technical controls, contractual commitments, integration design, least-privilege access, monitoring, compensating controls, and the cost of changing suppliers.

Use a project-authorized outcome such as approve, approve with conditions, restrict, defer, or reject if those outcomes fit local process. Record the rationale, accountable owner, approver, required actions, responsible parties, due dates, residual risk, and review trigger. Terms for breach notification, vulnerability handling, update authenticity, support, evidence sharing, and exit should be handled by the authorized procurement, legal, security, and service owners.

If evidence is unavailable or insufficient, record the unknown and decide whether to obtain more evidence, reduce access, limit use, add monitoring, seek approval for a bounded exception, or decline adoption. Do not record absence of evidence as evidence of control effectiveness.

## Monitor and reassess

Keep a supplier record linked to affected products, components, services, and owners. Reassess on project-defined intervals proportionate to risk and when material events occur, including a supplier incident, significant vulnerability, acquisition or control change, new subcontractor, change to data use or hosting, update-channel change, support end date, repeated service failure, or expired evidence.

Track commitments and overdue actions. Verify material remediation or changed evidence. If supplier trust is uncertain or a serious incident occurs, follow incident response and procurement escalation policies, assess affected artifacts and data, limit or suspend access when authorized, and evaluate alternatives.

Plan offboarding. Revoke accounts, tokens, certificates, and integrations; remove unneeded software and dependencies; retrieve or delete data according to policy; preserve required records; and verify any replacement path before resuming use.
