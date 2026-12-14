# Tasks

## 1. Packed Minimum-Runtime Smoke

- [x] 1.1 Add a focused packed-consumer mode that runs list, show, non-interactive init, and MCP endpoint validation under Node 16; verify expected output, exit codes, and unchanged fixture configuration after rejected MCP input with `node scripts/verify-gui-package.cjs --minimum-runtime`.
- [x] 1.2 Allow the sync-watch fixture to use an explicit CLI path and run it against the installed package from the minimum-runtime mode; verify its startup, sync, and shutdown checks on Node 16.

## 2. CI Integration and Validation

- [x] 2.1 Extend the existing Node 16 workflow job to build and run the packed-consumer smoke on Ubuntu and Windows while keeping the current watcher check and Node 22, 24, and 26 matrix; verify the workflow structure and changed OpenSpec artifacts.
- [x] 2.2 Run the focused packed-consumer smoke and current sync-watch smoke on available Node 16, then run focused modern-runtime checks and `openspec validate`; report any unavailable OS or full matrix runs.

## Workflow follow-up

- Archive this change after the implementation and verification tasks pass.
