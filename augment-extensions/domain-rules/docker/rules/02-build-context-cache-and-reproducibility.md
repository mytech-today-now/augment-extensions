# Build Context, Cache, and Reproducibility

Treat the build context as an explicit input boundary. Select the smallest directory that contains the intended sources and build files, and inspect it before broadening the context. The path after `docker build` is the context; it is independent of the Dockerfile path.

## Limit context contents

- Add a `.dockerignore` beside the selected context to exclude version-control history, local dependencies, build outputs, temporary files, logs, local environment files, credentials, and private keys that the build does not require.
- Review every exception rule. A later negation can re-include a file, so do not assume a sensitive path stays excluded without checking the effective patterns.
- Do not copy an entire repository before deciding which files the image needs. A context can be transferred to a remote builder and can affect cache invalidation even if files never reach the final stage.
- If build inputs live outside the chosen context, use a supported named context or change the context deliberately. Do not move the context to a parent directory just to make a path resolve without rechecking what becomes available to `COPY` and the builder.
- Keep local secret files out of the context even when Compose separately mounts them as runtime secrets.

## Design cacheable steps

- Order steps so inputs that change less often are copied and processed before volatile source files. For dependency-managed projects, copy the manifest and lockfile first, install using the lockfile, then copy application source.
- Use lockfile-enforcing install commands. A cache hit is a performance result, not proof that dependencies are current, secure, or reproducible.
- Use BuildKit cache mounts only when supported by the selected frontend and when the package manager benefits. A cache mount is an optimization, not a source of build inputs or a substitute for a lockfile.
- Share remote build caches only across trusted workflows. Scope access and prevent untrusted pull-request jobs from writing cache consumed by privileged release jobs.
- Avoid copying temporary build tools or caches into runtime stages. Multi-stage builds reduce what is copied into the final image when the stage and file boundaries are correct.

## Control inputs and update policy

- Mutable image tags can resolve to new contents later. For a repeatable release, pin important base-image inputs to reviewed digests and lock application dependencies. Plan automated updates so pins receive security fixes instead of becoming permanent snapshots.
- Keep the image update process explicit. Refresh base images and dependencies, inspect vulnerability and compatibility results, rebuild, and promote the reviewed result through the project's release process.
- `--pull` refreshes base-image metadata and images according to builder behavior. `--no-cache` reruns build steps. They do different jobs and neither alone guarantees a reproducible build.
- Record the target platform and relevant build arguments when outputs differ by architecture or feature set. Do not place credentials in build arguments to make a private dependency fetch work.
- Where the registry, builder, and deployment pipeline support it, create and verify provenance and SBOM attestations. Their presence does not prove an image is safe; review the trust root, subject digest, materials, and policy that consumes them.

See [build best practices](https://docs.docker.com/build/building/best-practices/), [cache optimization](https://docs.docker.com/build/cache/optimize/), and [reproducible builds](https://docs.docker.com/build/building/reproducible-builds/).
