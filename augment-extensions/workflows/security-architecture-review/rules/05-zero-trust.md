# Assess Zero Trust Principles

Use zero trust as a way to question how access decisions are made for resources. It is not a vendor product or a required network redesign. NIST SP 800-207 is an optional conceptual reference. Follow the consuming project's policies and architecture.

## Examine explicit access decisions

For relevant users, services, devices, workloads, and resources, identify:

- The subject and target resource for an access request.
- The identity and context used in the decision, and the source and freshness of those inputs.
- The policy decision point and the enforcement point that limits the operation.
- The scope of an allow or deny result, including service-to-service access and access to sensitive resources.
- What happens when identity, policy, device or workload context, or a decision service is unavailable, stale, or conflicting.

Network location, asset ownership, or membership in a trusted zone is not authorization by itself. A zone can contribute context or limit reachability, but review what resource-specific decision still governs the operation.

## Trace representative paths

Trace one or more representative requests from entry point to resource. Include alternate service-to-service, administrative, support, automation, and recovery paths where they affect the scope. Ask whether the same identity and policy expectations apply across paths, whether context can be spoofed or lost, and what prevents a bypass at the actual enforcement point.

If decisions use device health, session state, workload claims, location, or other signals, assess whether the signal is relevant to the resource and whether its source and failure behavior are known. Repeated or continuous evaluation may fit some designs and local policies; do not assume it is universally required.

## Keep the conclusion bounded

Record the paths and evidence examined, remaining questions, and any mismatches between claimed and demonstrated behavior. Do not label an architecture compliant with zero trust based only on product presence, zone segmentation, or this review. State the local decision and its scope without making a security guarantee.

```text
subject -> identity and relevant context -> policy decision
        -> enforcement point -> requested resource and operation
failure behavior: record what evidence establishes and what remains unknown
```
