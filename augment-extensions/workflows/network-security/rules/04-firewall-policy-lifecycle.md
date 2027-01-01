# Firewall Policy Lifecycle

## Start with a specific need

Record the business or technical purpose of the rule, the affected service flow, accountable owner, requested source and destination scope, direction, protocol, port, decision, enforcement point, and supporting evidence. Use the narrowest scope that satisfies the verified need under local policy. Do not invent an approval role or numeric limit.

Keep broad wildcards, temporary exceptions, and inferred requirements visible for review. A broad match is a reason to understand the policy semantics and impact, not by itself proof of a defect. Resolve unknown ownership or purpose through the consuming project's process.

## Review rule behavior in context

Assess the items relevant to the platform and policy:

- rule order, precedence, implicit behavior, duplicates, shadowing, and overlapping objects;
- statefulness, connection tracking, return traffic, address translation, and routing interaction;
- named objects, dynamic endpoints, address changes, and how references are maintained;
- logging at the enforcing point, diagnostic purpose, privacy, access, and retention;
- stale, unused, expired, unowned, or overly broad entries and applicable review dates;
- alternate routes, failover, shared services, and exception behavior.

Do not assume two similarly named policy systems interpret direction, state, order, or translation the same way. Use current official documentation for the actual implementation.

## Change through local control

Use the consuming project's required review, approval, deployment, and evidence process. Before deployment, record expected allowed and denied behavior, prerequisites, dependencies, failure handling, rollback owner, and the evidence that would demonstrate the outcome. Stage changes where the project supports it and avoid combining unrelated rules in one change without a local reason.

After an authorized deployment, record the exact change identity, observed result, deviations, and residual uncertainty. A successful policy parser or fixture does not prove the deployed rule behaves as intended.

## Reassess and retire

Review ownership, purpose, scope, evidence, exceptions, logs, and actual need under local policy and after material service, route, identity, topology, or dependency changes. Remove or narrow stale rules only through an authorized change with a validation and recovery plan. Preserve decision history according to the project's records policy.
