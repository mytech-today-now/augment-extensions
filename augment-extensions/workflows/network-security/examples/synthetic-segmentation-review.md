# Synthetic Segmentation Review

**Illustrative scenario only.** All names, addresses, owners, service behaviors, decisions, and evidence below are fictional. The reserved IPv4 ranges are for documentation. This is not deployed configuration, authorization, policy, approval, test evidence, or proof of enforcement. Do not copy it into a real environment.

## Review question

A fictional archive application is adding a request service and a ledger service. The review asks which paths are needed and how the application separates network reachability from service authority.

### Fictional path sketch

External clients reach an edge gateway at 192.0.2.10. That gateway forwards accepted requests to a request service at 198.51.100.20. The request service calls a ledger service at 203.0.113.30. Direct access from the edge gateway to the ledger service is not needed in this design.

The addresses use TEST-NET documentation ranges described in [RFC 5737](../sources.md#documentation-only-example-addresses). They do not identify real hosts.

## Scope and evidence

The fictional record states:

- Review reference: SYN-NET-014
- Owner: fictional Archive Platform team
- Authority: document-only design exercise; no live access or test was authorized or performed
- Sources examined: fictional service contract and a synthetic policy fixture
- Assumption: the edge gateway is the only public entry point in this example
- Unknown: actual routing, service identity configuration, and deployed enforcement are not assessed

The review treats the service contract as a design claim for this scenario, not as an observed production fact.

## Flow decisions

| ID | Source | Destination | Direction and protocol | Purpose | Illustrative decision |
|---|---|---|---|---|---|
| F-01 | External client | Edge gateway | Ingress, TCP 443 | Receive the fictional public API request | Permit the documented entry path |
| F-02 | Edge gateway | Request service | East-west, TCP 8443 | Forward an accepted request | Permit only the named service path in the fixture |
| F-03 | Request service | Ledger service | East-west, TCP 9443 | Call a ledger API | Permit the named service path, with separate identity and operation authorization |
| D-01 | Edge gateway | Ledger service | Direct east-west path | No direct API or data-store access is needed | Deny or leave intentionally absent and verify the route in an authorized design |

The listed ports are fictional values for the exercise. They do not prescribe ports for another project.

## Segmentation and rule review

The proposed design separates the public edge, request service, and ledger service into logical zones. The reviewer traces both directions and considers DNS or service discovery, health checks, identity, monitoring, management, backup, and recovery paths before deciding which routes are in scope.

The illustrative rule record identifies the source, destination, direction, protocol, port, purpose, owner, enforcement point, and decision. The reviewer checks rule order, stateful return behavior, translation, object scope, logging needs, overlaps, and how changes would be reversed. No broad wildcard exception is accepted merely to hide missing evidence.

The network permit from the request service to the ledger service establishes only that the path can be used. The fictional service contract separately requires the ledger service to validate the request service identity and authorize the requested ledger operation. If identity validation, authorization, or required transport protection is unavailable, the local project must define safe behavior and recovery.

## Illustrative validation expectations

These are expected results for a hypothetical synthetic policy fixture. No fixture was executed and no live connectivity was tested.

- The fixture expects F-02 and F-03 to match their documented narrow paths.
- The fixture expects D-01 to remain denied or absent.
- A separate service-level fixture would check identity and operation authorization. A path match alone would not count as successful authorization.
- A missing owner, unknown port, unexpected route, or failed policy assertion would remain unresolved and require the local change process to stop or escalate.

Before a real deployment, authorized owners would use the consuming project's staged change, review, evidence, failure, and rollback procedures. Those activities are outside this example and are not performed by linking this module.

## Outcome and limitations

The fictional review recommends retaining the three stated paths as design decisions for this exercise and documenting the absent direct edge-to-ledger path. This does not show that a real system has these zones, that a rule exists, or that any test passed. A project-specific review would need authorized evidence for the actual routes, policies, identities, data sensitivity, owners, and recovery behavior.
