# Scope, Authorization, and Evidence

## State the review purpose

Name the proposed decision or change: for example, a new service path, boundary change, firewall rule review, or removal of obsolete access. Describe the security and service objectives that matter, such as limiting unauthorized reachability, reducing blast radius, preserving required service behavior, or keeping management and recovery paths controlled.

Do not broaden a focused review into an unapproved assessment of other systems. If the available information points to a material architecture or threat-model change, involve the people and workflows required by local policy.

## Define authority and boundaries

Record the systems, environments, accounts, zones, services, management paths, data classes, and dependencies in scope, along with relevant exclusions. Identify the accountable service and network owners where known. State who authorized the review and which design, configuration, change, privacy, and records policies apply.

The reviewer must use only evidence and systems they are authorized to access. This module grants no authority to inspect a network, obtain credentials, alter a rule, or perform a live test. If authority or ownership is unclear, record the gap and route it through the consuming project's process.

## Separate evidence from claims

Record the source and date of design documents, flow contracts, policy definitions, approved change records, or other evidence actually examined. For each material statement, label whether it is:

- an observed fact supported by the examined evidence;
- a design or owner claim not independently verified;
- an assumption used to continue the review; or
- an unanswered question or out-of-scope area.

Do not infer effective enforcement from a diagram, product name, successful static check, or the presence of a network boundary. State what the evidence cannot establish.

## Minimize sensitive review data

Use the least detail needed to make the decision. Handle network identifiers, service names, addresses, log excerpts, and topology according to the project's classification and retention rules. Do not paste secrets, personal or customer records, private production maps, or live indicators into examples or unapproved external tools.

## Decide the review depth

Use a focused review for bounded flow or rule changes with a known owner and evidence. Escalate to [Security Architecture Review](../../security-architecture-review/README.md) when architecture, trust boundaries, privileged paths, or shared control planes materially change. Use [Threat Modeling](../../threat-modeling/README.md) when a design change creates or alters plausible abuse paths. The consuming project decides required reviewers and approvals.
