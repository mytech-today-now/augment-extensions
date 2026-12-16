# Validation and Operations

Use checks that match the change and the supported runtime. Separate static configuration checks from image builds, registry access, daemon-backed integration tests, and production evidence.

## Validate the source and configuration

- Review the final Dockerfile and `.dockerignore` together. Confirm that required source, lockfiles, certificates, and runtime assets remain available while secrets, local state, caches, and irrelevant files stay out of the context.
- Run the project's Dockerfile build checks when the configured builder supports them. Docker build checks can resolve base-image metadata, so use the CI network and credential policy deliberately. A clean static check does not prove the build will succeed on every architecture or runtime.
- Run `docker compose config --quiet` with the same files, project directory, and interpolation environment intended for the workflow. Avoid printing resolved configuration to public logs because environment values may be sensitive.
- Validate image policy, dependency locks, vulnerability results, provenance, SBOM, and signature or digest policy in the existing CI system. Tools and gates depend on project requirements; this module adds no mandatory dependency.
- Use the repository's static YAML or module checks where available. They do not require a Docker daemon and should not pull images or start containers.

## Build and release safely

- Build from a clean checkout with the intended target platform, arguments, frontend, and lockfiles. Record the source revision and resulting image digest.
- Use isolated, short-lived CI credentials with least privilege. Do not expose Docker daemon sockets or registry write access to untrusted jobs.
- Publish only from the project's approved release path. Promote the exact artifact that passed validation instead of rebuilding mutable inputs in a privileged deployment job.
- When building multi-platform images, validate each intended architecture and inspect the published manifest list. A successful build for one host platform does not cover the others.
- Keep daemon-backed, registry, provider, and production checks labelled separately from static validation. A documentation or package test is not a Docker integration result.

## Diagnose without leaking data

- Check `docker compose ps` and bounded `docker compose logs --tail <count> <service>` output. Review health-check status, exit code, restart history, mounted paths, and resolved service names.
- Compare effective configuration without sharing secrets. `docker compose config` may interpolate values and print them; redact output before posting logs or reports.
- Inspect the exact image digest, platform, entrypoint, command, user, port bindings, mounts, and resource settings for the deployed container. Compare against the committed configuration and deployment revision.
- Avoid copying unrestricted host files into a container or granting extra capabilities as a troubleshooting shortcut. Make a minimal change, record why it is needed, and remove temporary access after diagnosis.
- Preserve logs and diagnostic artifacts according to the project's data policy. Do not include environment dumps, credentials, private registry paths, or customer data in module examples or issue reports.

For configuration validation use [`docker compose config`](https://docs.docker.com/reference/cli/docker/compose/config/). For Dockerfile checks see [Build checks](https://docs.docker.com/build/checks/).
