# Compose Configuration and State

Use Docker Compose for local and single-host application definitions that fit its supported model. Validate the selected Compose plugin version and target before relying on a field. Compose syntax does not mean every deployment target applies every option identically.

## Model services and dependencies

- Give services stable, purpose-based names. Services on a shared Compose network can discover each other by service name; avoid fixed container IPs and unnecessary `container_name` values.
- Keep core dependencies enabled by default. Use profiles for optional tools such as debuggers, dashboards, or local test services, and document which profiles are needed for each workflow.
- Use `depends_on` to express lifecycle order. Short syntax waits for a dependency container to start, not for its application to be ready. Use `condition: service_healthy` with a useful health check when startup must wait for readiness, and retain application retries.
- Declare only required ports, networks, and service relationships. A service can be private to the Compose network without a host-published port.
- Choose restart behavior based on the service and deployment policy. A restart policy is not a substitute for health monitoring, data recovery, or application retry behavior.

## Manage configuration and secrets

- Keep non-sensitive defaults separate from deployment-specific values. Compose `.env` files supply interpolation values; they do not automatically inject every value into the container. Use explicit `environment` or `env_file` entries for the application contract.
- Do not commit populated environment files. Keep a redacted example with variable names and placeholder values when it helps developers configure a local service.
- Grant each service only the secrets it needs. Compose secrets are mounted as files under `/run/secrets/<name>` for services that declare them. The application or image must know how to read that file.
- Current Docker guidance states that file-backed Compose secrets use bind mounts for Linux containers; Windows container behavior differs. Check the current Compose implementation and platform. For file sources, set host permissions so the intended non-root identity can read the mount. Do not assume the source file is encrypted at rest or that file ownership remapping works on every implementation.
- Build secrets and runtime Compose secrets solve different problems. Use build secret mounts for build-time credentials and runtime secret delivery for values needed by a running service.

## Separate development and production

- Keep development bind mounts, hot reload, debug ports, and test profiles in an explicit override file or profile. Mounting source over the image can hide files that were built into the image; keep generated dependencies and data in intentional paths.
- Use ordered Compose files for production differences when that matches the deployment model. Review the fully merged configuration, including interpolated values, paths, image references, published ports, and mounts.
- Production configuration should use reviewed image references, avoid writable source-code mounts, restrict secret grants and host exposure, configure logs and restart behavior, and define resource bounds supported by the target runtime.
- Verify resource and `deploy` settings against the exact Compose version and deployment platform. Compose, Swarm, and Kubernetes have distinct scheduling and secret models. Use the dedicated platform guidance for cluster deployment and policy.
- Remember that paths in a multi-file Compose invocation are resolved according to the Compose CLI rules for the selected base file. Validate overrides from the same working directory and command used in deployment.

See the official guides for [Compose secrets](https://docs.docker.com/compose/how-tos/use-secrets/), [profiles](https://docs.docker.com/compose/how-tos/profiles/), [production configuration](https://docs.docker.com/compose/how-tos/production/), and the [Compose file reference](https://docs.docker.com/reference/compose-file/).
