# Network Map and Flow Inventory

## Map only what affects the decision

Use a diagram, table, or concise narrative that lets an authorized reviewer trace the important path. Include relevant zones, trust boundaries, workloads, services, external dependencies, entry and exit points, and enforcement points. Trace ingress, egress, east-west traffic, and, where relevant, administrative, management, control-plane, deployment, logging, identity, DNS, backup, and recovery paths.

Show where control, identity, ownership, or data sensitivity changes. A network hop alone does not define trust. Name shared services and dependencies that affect routing, name resolution, identity, policy distribution, failover, monitoring, or recovery.

## Record meaningful flows

Adapt the [flow and rule review template](../examples/network-flow-rule-review-template.md). Useful fields can include:

- source and destination service, identity, zone, or address range;
- direction, protocol, port, and relevant connection behavior;
- business or technical purpose and data sensitivity;
- service owner and control owner;
- decision, enforcing component, and rationale;
- authentication, authorization, and transport expectations;
- evidence, its date and provenance, and validation or review status.

Use only fields that help the local decision and are authorized to retain. Describe intended allowed paths, relevant denied paths, and important paths that are intentionally absent. Record names, ranges, or dynamically assigned endpoints at the level the design actually uses; do not imply a static address where none is guaranteed.

## Identify the boundary and gaps

For each path that crosses a trust boundary, note what crosses it, which side owns each component, where the relevant decision is enforced, and what the source evidence supports. Consider alternate routes, retries, redirects, shared services, failover, and recovery paths when they could bypass or broaden the decision.

Mark missing direction, ownership, protocol, destination, or evidence as an open question. Do not silently convert an unknown into an allow or deny decision. A flow map supports review but does not prove that routing or enforcement matches the map.
