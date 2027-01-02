# Map Architecture Context

Create or review a fit-for-purpose representation of the architecture in scope. Reuse an approved diagram when it is current enough for the decision, and annotate gaps rather than implying it is complete.

## Map relevant elements

For each important path, identify as applicable:

- The system boundary, purpose, operating context, deployment environments, and excluded areas.
- Important assets and data, their sensitivity and criticality under local terms, and where they are created, used, stored, changed, or removed.
- Components, external services, dependencies, shared services, and the owners or operators known to the reviewer.
- Human actors, workload identities, administrators, support roles, and other principals.
- Interfaces and entry points, including user, service-to-service, management, deployment, and recovery paths.
- Data flows and control flows, including authentication, authorization decisions, policy distribution, configuration, and audit evidence.
- Trust boundaries, tenant boundaries, network or deployment zones, and movement between them.
- Privileged operations, identity and policy planes, alternate paths, and material assumptions.

Keep the map proportional. A table with source links and path descriptions can be clearer than a large diagram. Label unknown ownership, missing paths, and uncertain boundaries rather than filling them with invented detail.

## Connect a claim to evidence

For each security-relevant path, note the source that supports its representation and label evidence status using [scope and evidence](01-scope-and-evidence.md). Examples:

| Element or path | What is represented | Evidence status and source | Unknown or conflict |
| --- | --- | --- | --- |
| Workload to archive | Import worker writes generated objects | Design claim, deployment diagram v3 | Runtime role scope not supplied |
| Admin to policy service | Administrator changes a policy | Observed in reviewed interface contract, rev 2 | Audit retention follows local policy |

These example rows are illustrative placeholders, not assertions about a real system. Replace them with references to authorized evidence from the actual review.

## Check for missing or contradictory paths

Ask whether the representation includes both ordinary and alternate routes to sensitive resources. Look for direct service calls, batch jobs, support access, deployment credentials, out-of-band operations, failover, backups, and shared control planes when relevant. Compare diagrams with contracts and operational descriptions where those sources are available.

Record what is absent from the evidence set and what decision depends on it. A reviewer can complete a scoped analysis with explicit gaps, but must not present the gap as evidence that the unrepresented behavior is safe or unsafe.

```text
actor -> entry point -> service -> policy decision -> enforcement point -> resource
          | alternate path or shared control plane, when relevant |
```
