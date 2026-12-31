# Governance, Evidence, and Periodic Review

Make privacy decisions traceable to the facts and authority used at the time. GDPR Articles 5(2) and 24 address accountability and controller responsibility within the Regulation's scope. The NIST Privacy Framework is voluntary. A legal rule, a standard, a contract, and a recommended engineering practice have different sources and status. See [privacy and risk sources](../sources.md#privacy-principles-design-and-risk) and [source interpretation](../sources.md#how-to-interpret-these-sources).

## Classify the source of each obligation

For each requirement, record whether it comes from applicable law or regulation, a standard or framework, a contract, approved organizational policy, or recommended engineering practice. Record who confirmed applicability and where the authoritative text or contract is maintained. A voluntary framework does not become law merely because a team uses it; a standard or practice may still become mandatory through contract, policy, or law.

When legal interpretation is unresolved, record the question and route it to qualified privacy counsel or the authorized owner. Do not convert a recommendation in this module into a legal claim or promise of compliance.

## Record decisions without copying the data

Maintain a concise record of purpose, data categories, key flow boundaries, risk assessment, alternatives considered, selected minimization and access decisions, owners, approvals, exceptions, retention triggers, recipients, verification evidence, and review date. Link to controlled documents rather than copying datasets, request contents, logs, credentials, or incident payloads into the record.

Preserve enough information to explain who decided what, based on which version of policy or source, and what evidence was checked. Limit record access and retention too. A record of approval does not prove that a deployed control still behaves as intended.

## Verify controls and exceptions

Use proportionate checks tied to the decision: compare actual fields with approved inventories, test synthetic markers for unwanted sinks, confirm access roles, sample deletion propagation, review vendor notices, or verify that defaults do not expose optional data. Keep evidence scoped to the claim and record what the check cannot prove.

Give each exception a reason, approving owner, affected data and systems, compensating protection, expiration or review trigger, and a safe closure condition. Remove obsolete exceptions and update the evidence when control behavior or the underlying source changes.

## Review on change and at a planned interval

Reassess when purpose, audience, data categories, inference, recipients, jurisdictional reach, access, retention, technology, or incident facts change. Also schedule periodic review based on risk and organizational policy. Do not define a universal review interval here. Record the review outcome and any unresolved owner decision.
