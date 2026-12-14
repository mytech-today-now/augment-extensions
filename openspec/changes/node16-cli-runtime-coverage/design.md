# Design

## Context

See proposal.md for the motivation and spec delta for the required behavior. The existing sync-watch job installs and builds with Node 24, then switches to Node 16 for one disposable watcher check. The packed-consumer verifier already owns package creation and temporary consumer installation.

## Goals / Non-Goals

**Goals:**

- Use the existing package-verification harness for a focused Node 16 consumer smoke.
- Assert command status and representative output while keeping all writes inside temporary consumer fixtures.
- Keep the existing sync-watch smoke and modern release matrix.

**Non-Goals:**

- Run the full Jest and Vitest inventories on Node 16.
- Change package engines or runtime dependencies without observed incompatibility and an explicit release decision.

## Runtime Inventory

- The production CLI uses filesystem APIs including `fs.watch`, `fs.mkdirSync`, `fs.mkdtempSync`, and `fs.rmSync`, and uses `crypto.randomUUID` for generated identifiers. The Node 16 checks cover the packaged CLI paths and watcher lifecycle on the declared runtime line.
- The locked interactive prompt dependency is Inquirer 9.3.8 and declares Node.js `>=18`. The packaged Node 16.20.2 smoke verifies that the dependency imports and exposes its prompt API, but it does not drive an interactive TTY session. Keep the package engine claim unchanged for this issue; revisit it only through an explicit release-policy decision if interactive runtime checks show incompatibility.

## Decisions

- Add a minimum-runtime mode to scripts/verify-gui-package.cjs. It will pack the just-built package, install it into a temporary consumer under the active Node runtime, and check list, show, isolated init, MCP endpoint rejection with existing-config preservation, and packaged sync watch. This reuses the existing pack/install conventions and avoids adding dependencies.
- Let scripts/test-sync-watch-runtime.cjs accept an optional CLI path. Its default remains cli/dist/cli.js, while the packed-consumer mode supplies the installed package path so the watch check also covers the artifact consumers receive.
- Extend the existing sync-watch-runtime workflow job rather than adding another matrix. Install locked development dependencies with Node 24, switch to Node 16, build there, run the focused packed-consumer mode, and retain the existing direct sync-watch smoke on both OSes. The Node 22, 24, and 26 full checks are untouched.
- Keep the engine claim at >=16.0.0 unless the added runtime evidence demonstrates a specific incompatibility that needs an explicit policy decision.

## Risks / Trade-offs

- [Risk] The packed-consumer check resolves production dependencies from the public registry and may be affected by registry availability. → Mitigation: preserve the existing bounded install timeout and fail the Node 16 job if the consumer cannot be installed; do not report runtime success when it did not run.
- [Risk] Initialization may encounter unrelated optional tools on a runner. → Mitigation: run non-interactively with --yes in a fresh fixture without Beads or OpenSpec artifacts, and assert only the CLI-owned initialization outputs.

## Migration Plan

No user data or package format migration is required. The workflow retains its existing Node 16 watcher check. If the new test detects an incompatibility, keep the job failing and resolve the runtime behavior before updating the support claim. The implementation can be reverted by removing the focused verifier mode and its workflow steps.
