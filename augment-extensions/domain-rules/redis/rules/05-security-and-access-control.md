# Security and access control

Treat Redis as a network service that contains application data. Protect its network path, identity, commands, keys, channels, transport, and operational access independently.

## Close the network boundary

- Keep Redis on a private, restricted network and permit access only from required application and operations identities.
- Do not expose Redis directly to untrusted networks. Do not rely on protected mode, an obscure port, or an IP address as the sole access control.
- Verify bind, firewall, security group, container, service mesh, and managed-service settings for the actual deployment. A local development endpoint in documentation is not a production topology.
- Enable TLS where traffic crosses a boundary that requires confidentiality or peer authentication. Verify TLS support and configuration for the exact server or managed product.

Redis `AUTH` credentials travel as Redis protocol commands. Do not treat authentication alone as encryption, and do not send credentials over an untrusted network without transport protection.

## Use least privilege ACLs

Where ACLs are supported, create a separate named identity for each application or workload. Restrict its command set, key patterns, Pub/Sub channels, and database access to the minimum required operations. Avoid broad categories such as all commands when a smaller set can be enumerated and reviewed.

Keep administrative commands such as `CONFIG`, user-management commands, keyspace-wide deletion, module loading, and replication controls away from application identities unless a documented operational need requires them. Treat ACL edits as privileged configuration changes. Verify the effective rule ordering and key/channel restrictions with the target Redis version.

Rotate credentials through the application's supported secret mechanism. Do not place credentials in module examples, committed configuration, command history, diagnostics, exception text, or telemetry. Redact connection strings and authentication data from logs.

## Protect data throughout its lifecycle

Classify what may be stored in Redis and whether it can be returned in `INFO`, command monitoring, backups, snapshots, replication streams, logs, or support bundles. Apply data minimization, TTLs, encryption at rest where the product offers it, and approved deletion or retention procedures. A TTL alone does not guarantee secure erasure from every backup or replica.

Review the [Redis security guide](https://redis.io/docs/latest/manual/security/) and [ACL guide](https://redis.io/docs/latest/operate/oss_and_stack/management/security/acl/) alongside the deployment's own security documentation. Redis versions, editions, hosting products, and network architectures may expose different controls.

On versions that support ACLs, these inspection commands show the active rules for a fictional identity. Do not expose their output if it contains sensitive configuration.

```text
ACL LIST
ACL GETUSER demo-reader
```
