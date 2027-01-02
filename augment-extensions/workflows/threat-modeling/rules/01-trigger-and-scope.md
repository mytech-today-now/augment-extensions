# Trigger and Scope

Decide how much analysis is useful before implementation obscures design choices. Follow the consuming project's rules for required security reviews, classifications, risk scales, frameworks, approvals, owners, and record locations.

## Choose the level of work

A full model is usually warranted when a proposal adds or materially changes one or more of these:

- An external or user-controlled interface, such as an API, upload, command, event, or integration.
- A sensitive data flow, new storage, retention behavior, or cross-tenant operation.
- Identity, authentication, authorization, delegation, or a privileged action.
- A trust boundary, network path, deployment boundary, or security-sensitive component.
- A significant service, package, model, or other dependency relationship.
- A failure, recovery, or availability behavior that can affect important assets.
- Major system structure or ownership of a security control.

For a low-impact change with no material effect on assets, authority, flows, or boundaries, use a brief triage record. Name the changed behavior, the relevant assets and boundary, the plausible abuse considered, the evidence checked, and why a full model is not warranted. Escalate from triage if a sensitive asset, meaningful authority, new boundary, material unknown, or plausible high-impact path appears.

Do not select a lighter path only because evidence is unavailable or review is inconvenient. Missing context is an open question, not a safe result. Let project policy determine whether any review or approval is required.

## Establish context

Describe the proposal before enumerating threats:

- Change purpose, proposed behavior, and affected workflows.
- System boundary and the components or services inside and outside it.
- Relevant actors and their expected capabilities, based on the design.
- Security objectives that matter, such as confidentiality, integrity, availability, privacy, or ownership.
- Data classifications and authority levels from project policy.
- Verified design facts, with the source or artifact that supports them.
- Assumptions, unanswered questions, and exclusions, each labeled distinctly.

Record enough context that another reviewer can understand what was considered. Do not present a proposed design, model statement, or assumption as implemented behavior. Explain exclusions that could affect a conclusion, and turn material unknowns into questions or follow-up actions.
