# Image Trust and Build Security

An image is a versioned software artifact with inherited files, configuration, and build inputs. Review its publisher, source, update history, supported platforms, licenses, and compatibility with the consuming project. A small image can reduce transfer size and included packages, but size alone is not a trust or security signal.

## Choose and maintain base images

- Prefer an image from a source the project can verify and support. Review the publisher and image documentation rather than relying on a familiar name or tag.
- Use the smallest suitable base that contains the runtime libraries and diagnostics the application needs. Distroless, Alpine, scratch, and slim variants have different libc, certificate, shell, debugging, and compatibility tradeoffs.
- Separate compilers, package managers, test tools, and source files from the runtime stage when the application allows it. Copy only runtime binaries, assets, and required libraries.
- Pin release inputs according to project policy, then schedule updates and rebuilds. A digest makes the selected image content immutable; an update process keeps that selection maintained.
- Scan and review the final image and dependencies in CI. Interpret findings against reachability, exploitability, support status, and the project's risk policy. A scanner result is not a patch or a guarantee.

## Restrict build-time exposure

- Exclude secrets from the context and never bake credentials into `ARG`, `ENV`, `COPY`, shell history, logs, or a generated artifact.
- For a build step that needs credentials, use a supported BuildKit secret or SSH mount with narrowly scoped access. The secret is made available to that build instruction, but the command can still leak it by printing or copying it. Review command output and outputs.
- Do not fetch unreviewed scripts and execute them as root in a build. Pin or verify downloaded inputs and review the install mechanism.
- Treat remote cache writers, build agents, Docker sockets, and registry credentials as privileged infrastructure. Do not expose them to untrusted build jobs.

## Reduce runtime privileges

- Create or select a dedicated non-root runtime identity and set `USER` after any privileged setup that genuinely requires root. Ensure writable directories are owned or permissioned for that identity.
- Prefer `COPY --chown` or a deliberate ownership step over broad recursive permission changes. Keep application code read-only when it does not need modification.
- Grant only capabilities, devices, mounts, namespaces, and host access the workload demonstrates it needs. `--privileged`, host namespace sharing, unrestricted device access, and mounting the Docker socket substantially expand access and require an explicit security review.
- Consider a read-only root filesystem and narrow writable `tmpfs` or named-volume paths for compatible services. Validate temp, cache, upload, and runtime file needs before enabling it.
- Use rootless Docker or user namespace remapping where supported by the host and workload. These options change operational boundaries and do not remove the need to protect the daemon, kernel, mounts, and image inputs.

The Docker documentation covers [build secrets](https://docs.docker.com/build/building/secrets/), [build variables](https://docs.docker.com/build/building/variables/), [Engine security](https://docs.docker.com/engine/security/), and [rootless mode](https://docs.docker.com/engine/security/rootless/).
