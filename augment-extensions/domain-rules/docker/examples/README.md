# Docker guidance examples

These examples are static teaching files. They target a Node service that has `package.json`, `package-lock.json`, an `npm run build` script, a production `dist/server.js`, a development `npm run dev` script, and an HTTP `/health` endpoint. The application must read `DATABASE_PASSWORD_FILE` from the path provided by Compose.

## Files

- `Dockerfile` separates the Node build stage from a non-root runtime stage.
- `dockerignore.example` shows `.dockerignore` patterns that keep local dependencies, build output, environment files, and local secrets out of the image build context. Copy the reviewed patterns to `.dockerignore` beside the selected context.
- `compose.yaml` shows a service network, a persistent PostgreSQL volume, a file-backed secret grant, dependency readiness, and loopback-only host publishing.
- `compose.dev.yaml` overrides the app target and source mount for a local development workflow.

## Adapt before use

The image tags are readable examples, not approved pins. Select a supported project version, review the publisher, and use the project's digest and update policy for releases. The application must implement the environment and health-check contracts shown here. The Compose password source `./secrets/postgres_password` is intentionally not included. Create it securely in the local project or inject a managed secret, exclude it from version control, and verify that the container's non-root process can read it. Local file-backed Compose secrets are bind mounts on Linux, and file ownership behavior varies by platform.

The development override assumes `npm run dev` exists and that mounting the project source is appropriate. It leaves the database volume intact. Do not use development source mounts or the sample database settings as production policy.

The files are not run by module validation. Use the exact Dockerfile frontend, Compose CLI, target architecture, and application versions configured by the consuming project.
