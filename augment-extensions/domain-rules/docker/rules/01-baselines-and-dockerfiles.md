# Baselines and Dockerfiles

Use the project's supported engine, builder, Dockerfile frontend, Compose CLI, operating systems, and deployment target as the compatibility contract. Record them in project documentation or CI configuration. A syntax directive selects a Dockerfile frontend; it does not pin the Engine, base images, application dependencies, or deployment platform.

## Select and organize files

- Name the build file `Dockerfile` unless the project convention says otherwise. `Containerfile` is used by compatible tools, but Docker CLI users should pass `--file Containerfile` when relying on that name.
- Begin Dockerfile instructions with the required `FROM`, allowing comments, parser directives, and globally scoped `ARG` declarations before it. Use uppercase instruction names and descriptive lowercase stage aliases.
- Keep one image purpose per stage. Name stages such as `build`, `test`, and `runtime`, and copy only required outputs between them.
- Set an absolute `WORKDIR` before relative `COPY`, `RUN`, `CMD`, or `ENTRYPOINT` paths. Do not depend on an inherited working directory from a base image.
- Prefer `COPY` for local files. Use `ADD` only when its archive extraction or remote-source behavior is intentional and reviewed.
- Keep each instruction understandable and deterministic. Use comments to explain non-obvious choices, not to repeat the instruction.

## Apply instruction semantics deliberately

- `FROM` selects a stage base. A multi-stage build can use a different runtime base, but ABI, native libraries, architecture, and runtime dependencies must remain compatible.
- A global `ARG` used before the first `FROM` is available for that `FROM`; declare it again in a stage when later instructions need it. Build arguments can appear in image history or build provenance and are not secrets.
- `ENV` persists as image configuration and is inherited by runtime containers. Keep defaults non-sensitive and allow deployment configuration to override them where supported.
- Group related package-manager steps so update and install actions run together. Remove package indexes or temporary build data in the same layer when they would otherwise remain in the final image.
- Use `RUN`, `COPY`, and `WORKDIR` for build-time filesystem changes. Remember that a later layer does not erase bytes already stored in an earlier layer.
- Prefer exec-form arrays for `ENTRYPOINT` and `CMD`. `ENTRYPOINT` selects the executable and `CMD` supplies defaults or a default command. Shell-form entrypoints add a shell process and can interfere with signal delivery.
- `EXPOSE` documents a listening port in the image; it does not publish the port on the host. Runtime port publication belongs in `docker run` or Compose configuration.

## Bound syntax and checks

Use only Dockerfile features supported by the project's selected frontend and builder. BuildKit mounts, parser directives, and build checks have version boundaries. Pin the syntax frontend when the project makes build-check failures part of a stable gate, because new checks can change results. Run `docker build --check` only in an environment that permits the builder to resolve required inputs; it is not a purely offline text parser.

For formal instruction behavior, see the [Dockerfile reference](https://docs.docker.com/reference/dockerfile/) and [build checks](https://docs.docker.com/build/checks/).
