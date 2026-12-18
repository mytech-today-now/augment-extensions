# Docker and Compose Guidance

Project-agnostic guidance for Dockerfiles, image builds, container runtime settings, and Docker Compose. Canonical module ID: `domain-rules/docker`.

## Overview

Use these rules to build, validate, and operate container images with clear boundaries for build inputs, runtime privileges, process behavior, configuration, and persistent state. Docker Engine, Dockerfile frontend, BuildKit, Compose CLI, operating system, and deployment target versions vary. The consuming project's declared versions and support policy are authoritative.

The guidance covers Docker Engine and Docker Compose. It does not prescribe an application language, image publisher, cloud, cluster scheduler, or deployment service. Containerfile is covered as a compatible filename when the selected builder supports it; pass the file path explicitly when automatic discovery is uncertain.

## Key Benefits

- Keep build inputs small, reviewable, and reproducible.
- Separate build tools from the runtime image where the application permits.
- Limit container privileges, writable paths, and secret access to actual needs.
- Make startup, readiness, shutdown, networking, and persistent state explicit.
- Treat Compose development and production configuration as separate concerns.

## Installation and use

```sh
augx search Dockerfile
augx search Containerfile
augx search "Docker Compose"
augx show domain-rules/docker
augx validate domain-rules/docker
augx link domain-rules/docker
augx list --linked
augx unlink domain-rules/docker
augx gui
```

In `augx gui`, search Docker, inspect the README, rules, and static examples, then link or unlink the canonical module. Browsing does not execute examples, build images, start containers, or contact registries. The module is opt-in and is not linked automatically.

## Contents

- [Baselines and Dockerfiles](rules/01-baselines-and-dockerfiles.md): version boundaries, instruction behavior, naming, and file structure.
- [Build context, cache, and reproducibility](rules/02-build-context-cache-and-reproducibility.md): context selection, ignore rules, cache design, and controlled updates.
- [Image trust and build security](rules/03-image-trust-and-build-security.md): base images, patching, provenance, secrets, users, and capabilities.
- [Process, runtime, and health](rules/04-process-runtime-and-health.md): startup, signals, health checks, network exposure, filesystem access, and data.
- [Compose configuration and state](rules/05-compose-configuration-and-state.md): dependencies, profiles, secrets, volumes, environment, and deployment boundaries.
- [Validation and operations](rules/06-validation-and-operations.md): local checks, CI, diagnostics, and safe incident handling.
- [Static examples](examples/README.md): a Node service Dockerfile, `.dockerignore`, and Compose base/development files.

## Example limits

The example Dockerfile targets a Node service with a lockfile, build script, `dist/server.js`, and `/health` endpoint. Its readable base-image tags and the PostgreSQL example tag are illustrative and mutable. Select supported versions and approved image digests for a real project. The Compose sample expects a local secret file that is deliberately absent from this module; never commit a real secret. Adapt app-specific environment names, health checks, paths, ownership, and resource settings to the actual workload.

The examples are static text. The module checks parse its YAML and inspect file contracts only. They do not build images, pull bases, run Compose, contact registries, or prove an application is healthy or production-ready.

## Primary Docker references

References were checked on 2026-12-16. Recheck the documentation for the versions configured by the consuming project.

- [Dockerfile reference](https://docs.docker.com/reference/dockerfile/) for instruction semantics, `ENTRYPOINT`, `CMD`, `USER`, `HEALTHCHECK`, and build mounts.
- [Docker build best practices](https://docs.docker.com/build/building/best-practices/) and [build cache optimization](https://docs.docker.com/build/cache/optimize/) for multi-stage builds, base-image selection, rebuild policy, context size, and cache use.
- [Build secrets](https://docs.docker.com/build/building/secrets/) and [build variables](https://docs.docker.com/build/building/variables/) for secret mounts and `ARG`/`ENV` boundaries.
- [Docker build checks](https://docs.docker.com/build/checks/) for Dockerfile static checks. Availability and image metadata resolution depend on the configured builder and inputs.
- [Docker Engine security](https://docs.docker.com/engine/security/) and [Rootless mode](https://docs.docker.com/engine/security/rootless/) for daemon access, capabilities, and non-root operation.
- [Compose startup order](https://docs.docker.com/compose/how-tos/startup-order/), [profiles](https://docs.docker.com/compose/how-tos/profiles/), [production configuration](https://docs.docker.com/compose/how-tos/production/), and [Compose secrets](https://docs.docker.com/compose/how-tos/use-secrets/) for service lifecycle and configuration.
- [Compose file reference](https://docs.docker.com/reference/compose-file/) and [`docker compose config`](https://docs.docker.com/reference/cli/docker/compose/config/) for supported fields, merge behavior, and configuration validation.

## Character count

The verified recursive character count includes every visible file in this module directory, including both manifests, this README, the changelog, rules, and examples. The matching total is recorded in `module.json` and `metadata.json`.

## Version

Version 1.0.0. See [CHANGELOG.md](CHANGELOG.md).
