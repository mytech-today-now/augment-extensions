# Service-to-Service Controls

## Make independent access decisions

For each important service path, record both the network reachability decision and the service's access decision. Identify the workload or service identity, how the peer is authenticated, which operation is authorized, where each decision is enforced, and how denials are handled.

Do not treat network location, an IP allow rule, a private endpoint, a gateway, or a service mesh as the caller's identity or permission. A valid transport session does not by itself authorize every operation.

For each service path, identify:

- the caller identity and the service that validates it;
- the operation-level authorization decision and enforcing component;
- the transport and endpoint-validation expectations for every relevant hop;
- the behavior when identity, authorization, transport, or discovery fails.

## Protect and identify transport endpoints

Identify the protocol, sensitive data, endpoints, and each termination or intermediary hop. Review encryption requirements, endpoint identity validation, certificate or workload-identity issuance and rotation, trust configuration, revocation or compromise handling, and failure behavior.

Use the current protocol and platform guidance that applies to the consuming project's compatibility and risk requirements. Do not copy an old protocol setting, weaken peer verification, or fall back to an unprotected route just to make a connection succeed. See [Sources](../sources.md) for primary references and their dates.

## Review discovery, egress, and intermediaries

Trace how callers discover destinations through names, service registries, configuration, or gateways. Consider name resolution, redirection, retry, egress, proxy termination, backend identity, and changes to dynamic endpoints. If a gateway or service mesh exists, identify its actual enforcement points and control-plane dependencies; do not assume it is present or complete.

Keep credentials and certificates in approved secret-management processes. Record which component can access them, how rotation and compromise are handled, and whether logs or traces could expose them.

## Define failure and operational behavior

Record what happens when identity, authorization, certificate validation, name resolution, a policy decision point, or a required dependency is unavailable or stale. Choose fail-open or fail-closed behavior according to the operation's risk and availability needs, then document the local decision and recovery implications.

Identify the useful security and reliability signals, their owners, privacy limits, retention, and incident handoff. See [Security Monitoring](../../security-monitoring/README.md) and [Observability](../../observability/README.md) for their separate workflows.
