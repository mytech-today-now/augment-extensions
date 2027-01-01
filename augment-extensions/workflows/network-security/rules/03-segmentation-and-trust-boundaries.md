# Segmentation and Trust Boundaries

## Choose boundaries for a stated objective

Use segmentation where it helps limit unnecessary communication or contain plausible impact. Examine ingress, egress, east-west, administrative, management, control-plane, deployment, backup, and recovery paths that matter to the system. Consider what a compromised or misused workload could reach and which shared services could expand its blast radius.

Choose zones and enforcement mechanisms according to the architecture and operational needs. Network subnets, host controls, security groups, gateways, proxies, or service-mesh policy can be relevant options where available, but none is a universal design requirement. Verify each mechanism's actual policy scope and failure behavior using current, authorized evidence.

For each proposed boundary, ask:

- Which paths should cross it, and which should remain denied or absent?
- Which shared dependencies or recovery paths could bypass or broaden it?
- Where is the decision enforced, and what evidence supports that claim?
- What is the likely impact if a workload on either side is compromised?

## Preserve required dependencies safely

Trace shared identity, name resolution, time, logging, monitoring, management, update, backup, and recovery services when they affect the boundary. Consider routing changes, failover, service discovery, health checks, and dependency loss. A restrictive rule that silently breaks recovery or monitoring may create a different risk.

Document exceptions with their purpose, owner, scope, evidence, compensating measures when applicable, and locally required expiry or review condition. Do not use broad fallback access merely to hide uncertainty or restore service without a reviewed decision.

## Keep placement separate from identity and permission

A zone or source address can inform a policy decision, but it does not establish who or what is calling. A permitted path does not prove that the peer is authentic or that it may perform a requested operation. Identify the service-level identity, authentication, and authorization controls separately.

## Record what is not established

For each boundary, identify the enforcement point and evidence reviewed. Note bypass routes, dependencies, shared administrators, policy distribution, or control-plane weaknesses that remain uncertain. A segmentation diagram or design review is not proof that the boundary is deployed or enforced.
