# Pre-Release Readiness Check

This is a fictional, static example. The project name, version, and script names are illustrative. No command has been run and no successful release evidence is asserted.

## Candidate Summary

| Field | Example value |
|---|---|
| Project | Lantern Notes |
| Proposed version | `2.4.0`, pending the fictional project's SemVer policy |
| Candidate commit | Not selected |
| Version source | The source documented by the fictional project |
| Approval | Pending |
| Release state | Preparation only |

## Check Map

The following commands are fictional script names that the example repository has declared in its package scripts and CI workflow. They are not Augx repository commands.

| Gate | Fictional documented check | Status | Evidence |
|---|---|---|---|
| Formatting | `pnpm run format:check` | `NOT RUN` | None |
| Lint | `pnpm run lint` | `NOT RUN` | None |
| Types | `pnpm run typecheck` | `NOT RUN` | None |
| Unit and integration | `pnpm test` | `NOT RUN` | None |
| Build and package contents | `pnpm run build` plus the documented package inspection | `NOT RUN` | None |
| Human review | Project release owner review | `PENDING` | None |

## Export Preview

If the project links Augx modules, the reviewer may preview configured targets with `augx export --target all --dry-run` after confirming the installed CLI and project target policy. This example does not claim that the command ran. That option previews Augx export and does not simulate a provider release, publication, or deployment.

## Decision

The candidate is `NOT READY`. No version file, tag, release, registry, or deployment was changed. Before asking for approval, select the exact candidate, run every required gate, record evidence for that commit, inspect generated artifacts, and resolve any export drift.
