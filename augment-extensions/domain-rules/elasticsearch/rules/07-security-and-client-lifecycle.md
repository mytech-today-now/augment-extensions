# Security and client lifecycle

## Protect identities and data access

Enable and configure the security features supported by the target product and deployment. Use separate identities for applications and operators. Grant only the index and cluster privileges each identity needs, scoped to the intended resources. Avoid broad administrative roles for application traffic and review wildcard role patterns as indices and data streams are added.

Use API keys or another supported identity mechanism with limited privileges and an appropriate lifetime. Store credentials in an approved secret manager or runtime secret facility. Do not commit credentials, print them in diagnostics, put them in module examples, or include them in exception messages and request logs.

Require TLS for network connections where supported and verify the certificate chain and expected host. Do not disable certificate verification to suppress a connection error. Restrict network paths and public exposure according to the deployment boundary. Apply encryption and access controls to snapshots and diagnostic artifacts as well as live index data.

Do not rely on an application-supplied tenant filter as the sole isolation boundary. Use authorization and tenant controls supported by the exact license and deployment, such as separate identities or indices when appropriate. Document-level or field-level security can be conditional on product and subscription. Verify that feature availability and query behavior match the intended threat model.

## Choose a compatible client and bounded lifecycle

If a language client is used, verify its server compatibility policy, distribution assumptions, supported API features, and release notes. Elastic's client compatibility guidance describes forward compatibility for newer minor server versions, but an older client does not automatically expose newer server features. Backward compatibility is limited to default distributions and is not guaranteed for every product.

Create clients with the application's lifecycle and reuse them according to that client's guidance. Configure connection pools, keep-alive, node selection, compression, request size, and timeouts for the workload and deployment rather than copying another project's values. Distinguish connection establishment, individual request, server task, and caller deadlines.

Use bounded retries with backoff and jitter only for operations whose semantics permit replay. A client timeout may leave the operation outcome ambiguous. Preserve request identifiers where useful, avoid logging sensitive bodies, and surface enough sanitized context to diagnose failures. Add application-level admission control or circuit breaking when it protects upstream dependencies, while ensuring recovery does not produce a thundering herd.
