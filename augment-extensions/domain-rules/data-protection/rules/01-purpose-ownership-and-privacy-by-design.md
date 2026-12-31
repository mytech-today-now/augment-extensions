# Purpose, Ownership, and Privacy by Design

Start privacy review while a capability is being framed, before collection or integration choices become difficult to change. The NIST Privacy Framework offers voluntary, jurisdiction-neutral risk-management structure. GDPR Article 25 is a binding design and default obligation only within its legal scope. Neither source makes a project automatically compliant. See [privacy and risk sources](../sources.md#privacy-principles-design-and-risk).

## Establish purpose and accountability

- State the user or organizational outcome that requires processing. Describe the intended use in plain language, including important limits and affected people.
- Identify a business or service owner, a technical owner, a privacy contact, and the people who can approve policy or legal decisions. Name who will maintain the record after launch.
- Record known system boundaries, recipients, dependencies, and unresolved facts. Do not infer consent, legal role, lawful basis, or permission from a technical capability.
- Ask whether a less intrusive design could meet the same need, such as local processing, a narrower event, a short-lived reference, coarse precision, aggregation, or no collection.

## Review risks early

Consider what could happen to people if information is exposed, inferred, misused, combined, retained, or made unavailable. Include the nature and sensitivity of data, scale, frequency, affected groups, user expectations, and ability to exercise rights. Record assumptions and uncertainty.

Screen for the consuming project's privacy impact assessment or risk process. If local law or policy requires an assessment, start it at the required stage and obtain the designated approval before the relevant processing. Where no formal process applies, use a proportionate review and record why the chosen level is adequate. This guidance does not determine a legal threshold.

## Set design and release gates

Define review points for purpose approval, data-flow changes, third-party onboarding, launch, material feature changes, new reuse, retention changes, and retirement. Each gate should have a named reviewer, evidence, and an outcome: approved, approved with conditions, deferred, or rejected.

Design defaults to expose the least data and access needed for the stated purpose. Make optional collection genuinely optional where the project permits. Prevent secondary use, broader visibility, or longer retention from becoming the default through unchecked settings or copied examples.

## Keep the decision live

Reopen review when the purpose, population, data fields, precision, location, recipients, model or analytics use, retention, or security boundary changes. A previous assessment covers only the facts it examined. Record a decision owner and review trigger instead of treating a checklist as permanent approval.
