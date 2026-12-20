# 05. Security, Drivers, and Connections

## Apply defense in depth

- Enable authentication and authorization for self-managed deployments. Give each application or operator a distinct identity with the minimum database and action privileges it needs. Separate deployment administration from routine application access.
- Protect application and member traffic with TLS according to the deployment's supported settings. Restrict network exposure using the product's network controls, firewall, and private connectivity options.
- Protect data files, logs, backups, and key material. Encryption at rest and client-side field encryption are distinct controls with different threat models and product or version requirements.
- Keep secrets in an approved secret store or protected runtime configuration. Do not put passwords, live connection strings, certificates, or customer data in source, examples, test snapshots, logs, or exception messages.
- Treat query construction as an input boundary. Validate types and values, allowlist fields and operators, and do not interpret raw user-controlled objects as MongoDB operators or server-side code.

Atlas and other managed products expose their own identity, network, encryption, audit, and backup controls. Verify their documented defaults and plan limits rather than applying self-managed configuration steps literally.

## Use the selected driver's lifecycle and compatibility guidance

Choose the driver's supported Server versions and API surface from the project requirements. Drivers have independent releases and feature support. Pin and upgrade the chosen driver deliberately, and test it against the Server version, topology, authentication mode, and product actually used. This module does not choose a driver or ORM.

Most drivers expose a client object and connection pool. Follow the selected driver's lifecycle guidance, commonly creating a reusable client per process or application scope instead of a new client for every request. Size pools against process count, topology members, concurrency, and server connection budgets. An oversized pool can amplify load or create connection storms.

Set a coherent timeout budget across server selection, connection establishment, pool checkout, server execution, and the caller deadline. Use the driver's relevant settings and `maxTimeMS` where appropriate. A socket timeout does not necessarily cancel server work. Close clients and cursors at the lifecycle boundary defined by the driver.

## Protect diagnostics

Query text, namespaces, user names, IP addresses, and profiler data can contain sensitive information. Limit access, sampling, and retention for diagnostics. Redact secrets and personal data before including logs or explain output in an issue or report.

References: [self-managed security checklist](../sources.md), [authentication](../sources.md), [connection pools](../sources.md), [Atlas documentation](../sources.md), and the selected driver's official documentation for its current release.
