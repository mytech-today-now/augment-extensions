# Project Authority and Criteria

Use the consuming project's sources of truth to determine what an accessibility check means. Do not assume this module's newest linked standard is the project's requirement.

## Inspect Project Decisions

Before choosing checks, review relevant policy, product requirements, platform guidance, design-system requirements, contribution and test instructions, and approval procedures. Identify:

- Accessibility policy and contractual or legal requirements as interpreted by the project.
- Applicable standard and exact version, conformance target, scope, and exceptions.
- Whether the affected content is web, native, or another platform.
- Supported operating systems, browsers, devices, assistive technology, and combinations.
- Existing automated checks, manual test procedures, and CI expectations.
- The people or roles who own requirement decisions, findings, and approvals.

Use project policy to decide which sources and owners are authoritative. If the target is absent or conflicting, record the issue and identify the responsible owner. Do not silently select a WCAG version, level, or platform standard.

## Map Criteria Carefully

For a normative criterion, confirm its standard, version, number, title, normative text, applicability, and exceptions in the authoritative publication. State the criterion only when it is established by project requirements or relevant to the planned check.

Separate normative requirements from informative explanations and techniques. WCAG success criteria and conformance requirements live in the Recommendation. Understanding documents, techniques, examples, checklists, and test-tool rules can help evaluators, but they do not replace normative text or determine project policy.

Do not treat a criterion as a generic implementation recipe. A technique may be one sufficient approach in a context, not the only conforming approach. Record what behavior was checked and why the criterion applies to that content and flow.

## Respect Platform Scope

WCAG applies to web content. For native applications or other platforms, use the standard and platform rules selected by the consuming project. If a product combines web and native surfaces, scope each evaluation separately and avoid using one platform's results to imply coverage of another.

When no applicable standard or criterion is yet selected, agents may describe the observed behavior and risk, but must label the criterion decision unresolved and assign it to the project owner.
