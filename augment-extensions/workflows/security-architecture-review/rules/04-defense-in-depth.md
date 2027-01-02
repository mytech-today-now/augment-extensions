# Assess Defense in Depth

Evaluate the contribution of preventive, detective, and recovery controls against plausible failure or compromise scenarios. The goal is to understand how controls relate to the architecture and to one another, not to count them.

## Start from a scenario

Choose a realistic scenario grounded in the assets and paths in scope, such as a compromised workload identity, an incorrect policy change, an exposed interface, a dependency outage, or loss of an important control plane. Keep the scenario at architecture-review depth. Use [Threat Modeling](../../threat-modeling/README.md) when the team needs broader threat enumeration or threat-specific mitigation analysis.

For each material control, record:

- The scenario or design concern it is intended to address.
- Its location in the mapped architecture and the boundary or operation it protects.
- Whether it prevents, detects, contains, or helps recover from the scenario.
- The evidence available for its claimed behavior and the evidence not examined.
- The identities, services, configuration, policy, telemetry, or management plane on which it depends.

## Examine independence and failure

Ask whether another layer still limits impact if a control is bypassed, misconfigured, unavailable, or compromised. Several controls may fail together if they share an identity provider, policy store, administrator, network path, deployment pipeline, secret, or management plane. Record shared dependencies and likely effects rather than assuming the layers are independent.

Consider degraded and recovery behavior: what becomes reachable if a control is unavailable, what continues to operate, how configuration is restored, and what signals could reveal a failure. Avoid treating monitoring as prevention or recovery as evidence that compromise cannot happen.

## Judge evidence without overstatement

Do not treat the number of controls or layers as proof of protection. A listed control with no placement, dependency, or behavior evidence remains a design claim or unverified area. Where available, cite configuration, tests, operational evidence, or owner decisions and state what each actually establishes.

Record a concern when layers share a material failure path or when the evidence cannot support the intended risk reduction. Describe options for reducing shared dependence or limiting impact without prescribing a specific product or architecture.

```text
scenario: policy control plane is compromised
layer A: request authorization, depends on policy service
layer B: resource restriction, dependency not yet known
question: do both layers share an administrator or configuration path?
```
