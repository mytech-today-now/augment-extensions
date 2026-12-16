# Identity, Configuration, and Secrets

## Give workloads only the access they need

- Create a dedicated ServiceAccount for a workload that needs a Kubernetes identity. Set `automountServiceAccountToken: false` when the process does not need to call the Kubernetes API.
- Grant permissions with the narrowest Role and RoleBinding that satisfy the workload. Avoid wildcards, broad ClusterRoles, and cluster-wide bindings for namespaced tasks.
- Review who can create or modify Pods and workload controllers. Permission to create a Pod can indirectly grant access to mounted Secrets, node resources, or privileged settings if admission controls do not constrain it.
- Use short-lived, audience-scoped credentials for API access where supported. Keep external cloud identity integration and token audiences aligned with the consuming cluster and provider.

## Separate configuration from confidential data

- Use ConfigMaps for non-confidential settings and Secrets for values that require confidentiality. Neither object automatically validates application configuration semantics.
- Do not commit populated Secrets or treat base64 as encryption. Kubernetes stores Secret data unencrypted in `etcd` by default unless cluster administrators configure encryption at rest.
- Restrict Secret `get`, `list`, and `watch` permissions. A user able to create a Pod that mounts a Secret may be able to expose its value even without direct Secret read permission.
- Mount a Secret only into containers that need it. Protect the value inside the application too: avoid logging it, writing it to diagnostics, or sending it to an untrusted destination.
- Prefer a managed external secret system only when it is supported, reviewed, and operated by the project. CSI drivers and secret operators are separate components with their own identity and availability requirements.
- Plan config changes explicitly. Environment variables are set for the process when the container starts. Volume-projected ConfigMap or Secret data can update later, but the application must reread it safely. Restart or roll workloads when their update contract requires it.

See [RBAC good practices](https://kubernetes.io/docs/concepts/security/rbac-good-practices/), [ServiceAccounts](https://kubernetes.io/docs/concepts/security/service-accounts/), [ConfigMaps](https://kubernetes.io/docs/concepts/configuration/configmap/), and [Secret good practices](https://kubernetes.io/docs/concepts/security/secrets-good-practices/).
